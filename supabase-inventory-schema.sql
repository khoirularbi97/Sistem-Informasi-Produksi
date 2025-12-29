-- =====================================================
-- INVENTORY MANAGEMENT SCHEMA
-- Tables: materials, finished_products
-- =====================================================

-- Drop existing tables if any
DROP TABLE IF EXISTS finished_products CASCADE;
DROP TABLE IF EXISTS materials CASCADE;

-- =====================================================
-- TABLE: materials
-- Description: Material/bahan baku untuk produksi
-- =====================================================
CREATE TABLE materials (
    id_material SERIAL PRIMARY KEY,
    nama_material VARCHAR(100) NOT NULL,
    kategori VARCHAR(50) NOT NULL CHECK (kategori IN ('Cat', 'Thinner', 'Material Dasar')),
    stok DECIMAL(10, 2) NOT NULL DEFAULT 0,
    satuan VARCHAR(20) NOT NULL,
    min_stok DECIMAL(10, 2) NOT NULL,
    max_stok DECIMAL(10, 2) NOT NULL,
    last_restock DATE,
    supplier VARCHAR(100),
    harga_per_unit DECIMAL(15, 2),
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_stok_positive CHECK (stok >= 0),
    CONSTRAINT check_min_max CHECK (max_stok >= min_stok)
);

-- =====================================================
-- TABLE: finished_products
-- Description: Produk jadi hasil produksi
-- =====================================================
CREATE TABLE finished_products (
    id_product SERIAL PRIMARY KEY,
    nama_produk VARCHAR(100) NOT NULL,
    id_warna INTEGER REFERENCES warna(id_warna) ON DELETE SET NULL,
    stok INTEGER NOT NULL DEFAULT 0,
    satuan VARCHAR(20) NOT NULL DEFAULT 'pcs',
    lokasi_gudang VARCHAR(100),
    last_produced DATE,
    harga_jual DECIMAL(15, 2),
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT check_stok_positive_product CHECK (stok >= 0)
);

-- =====================================================
-- INDEXES
-- =====================================================
CREATE INDEX idx_materials_kategori ON materials(kategori);
CREATE INDEX idx_materials_stok_level ON materials(stok, min_stok);
CREATE INDEX idx_materials_supplier ON materials(supplier);
CREATE INDEX idx_finished_products_warna ON finished_products(id_warna);
CREATE INDEX idx_finished_products_lokasi ON finished_products(lokasi_gudang);
CREATE INDEX idx_finished_products_last_produced ON finished_products(last_produced);

-- =====================================================
-- TRIGGERS FOR AUTO-UPDATE TIMESTAMP
-- =====================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_materials_updated_at BEFORE UPDATE ON materials
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_finished_products_updated_at BEFORE UPDATE ON finished_products
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- Enable for production, currently allowing all
-- =====================================================
ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE finished_products ENABLE ROW LEVEL SECURITY;

-- Development: Allow all operations
CREATE POLICY "Allow all operations on materials" ON materials FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on finished_products" ON finished_products FOR ALL USING (true) WITH CHECK (true);

-- =====================================================
-- SAMPLE DATA
-- =====================================================

-- Insert sample materials
INSERT INTO materials (nama_material, kategori, stok, satuan, min_stok, max_stok, last_restock, supplier, harga_per_unit) VALUES
('Cat Merah Metalik', 'Cat', 450.00, 'Liter', 300.00, 1000.00, '2024-12-20', 'PT Cat Indonesia', 125000),
('Cat Biru Navy', 'Cat', 380.00, 'Liter', 300.00, 1000.00, '2024-12-18', 'PT Cat Indonesia', 120000),
('Cat Hitam Glossy', 'Cat', 280.00, 'Liter', 300.00, 1000.00, '2024-12-15', 'PT Cat Indonesia', 115000),
('Cat Putih Pearl', 'Cat', 520.00, 'Liter', 300.00, 1000.00, '2024-12-22', 'PT Cat Indonesia', 135000),
('Thinner A', 'Thinner', 550.00, 'Liter', 400.00, 1500.00, '2024-12-22', 'CV Kimia Jaya', 45000),
('Thinner B Premium', 'Thinner', 420.00, 'Liter', 400.00, 1500.00, '2024-12-19', 'CV Kimia Jaya', 52000),
('Plastik ABS', 'Material Dasar', 2400.00, 'Kg', 2000.00, 5000.00, '2024-12-19', 'PT Plastik Nusantara', 35000),
('Plastik PP', 'Material Dasar', 1800.00, 'Kg', 2000.00, 5000.00, '2024-12-17', 'PT Plastik Nusantara', 28000),
('Plastik PVC', 'Material Dasar', 3200.00, 'Kg', 2000.00, 5000.00, '2024-12-21', 'PT Plastik Nusantara', 32000);

-- Insert sample finished products (using warna ids from existing data)
INSERT INTO finished_products (nama_produk, id_warna, stok, lokasi_gudang, last_produced, harga_jual) VALUES
('Spakbor Depan Beat', 1, 3250, 'Gudang A - Rak 1', '2024-12-28', 85000),
('Cover Body Samping NMAX', 2, 2700, 'Gudang A - Rak 2', '2024-12-27', 125000),
('Cover Tangki Satria', 3, 1500, 'Gudang B - Rak 1', '2024-12-26', 95000),
('Undertail Ninja 250', 4, 890, 'Gudang B - Rak 3', '2024-12-28', 145000),
('Panel Depan Vario', 5, 4120, 'Gudang A - Rak 3', '2024-12-29', 78000);

-- =====================================================
-- VIEWS FOR REPORTING
-- =====================================================

-- View: Materials dengan status stok
CREATE OR REPLACE VIEW v_materials_stock_status AS
SELECT 
    m.*,
    CASE 
        WHEN m.stok <= m.min_stok THEN 'Kritis'
        WHEN m.stok <= (m.min_stok * 1.5) THEN 'Rendah'
        ELSE 'Normal'
    END as status_stok,
    ROUND((m.stok / m.max_stok) * 100, 2) as persentase_stok
FROM materials m;

-- View: Finished products dengan informasi warna
CREATE OR REPLACE VIEW v_finished_products_detail AS
SELECT 
    fp.*,
    w.nama_warna,
    w.kode_warna
FROM finished_products fp
LEFT JOIN warna w ON fp.id_warna = w.id_warna;

-- =====================================================
-- FUNCTIONS
-- =====================================================

-- Function: Update stok material (untuk transaksi keluar/masuk)
CREATE OR REPLACE FUNCTION update_material_stock(
    p_id_material INTEGER,
    p_jumlah DECIMAL,
    p_tipe VARCHAR -- 'in' untuk masuk, 'out' untuk keluar
)
RETURNS BOOLEAN AS $$
DECLARE
    v_current_stock DECIMAL;
BEGIN
    -- Get current stock
    SELECT stok INTO v_current_stock FROM materials WHERE id_material = p_id_material;
    
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Material dengan ID % tidak ditemukan', p_id_material;
    END IF;
    
    -- Update stock based on type
    IF p_tipe = 'in' THEN
        UPDATE materials SET stok = stok + p_jumlah WHERE id_material = p_id_material;
    ELSIF p_tipe = 'out' THEN
        IF v_current_stock < p_jumlah THEN
            RAISE EXCEPTION 'Stok tidak mencukupi. Stok tersedia: %, diminta: %', v_current_stock, p_jumlah;
        END IF;
        UPDATE materials SET stok = stok - p_jumlah WHERE id_material = p_id_material;
    ELSE
        RAISE EXCEPTION 'Tipe transaksi tidak valid. Gunakan "in" atau "out"';
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- Function: Update stok produk jadi
CREATE OR REPLACE FUNCTION update_product_stock(
    p_id_product INTEGER,
    p_jumlah INTEGER,
    p_tipe VARCHAR -- 'in' untuk produksi, 'out' untuk pengiriman
)
RETURNS BOOLEAN AS $$
DECLARE
    v_current_stock INTEGER;
BEGIN
    SELECT stok INTO v_current_stock FROM finished_products WHERE id_product = p_id_product;
    
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Produk dengan ID % tidak ditemukan', p_id_product;
    END IF;
    
    IF p_tipe = 'in' THEN
        UPDATE finished_products 
        SET stok = stok + p_jumlah,
            last_produced = CURRENT_DATE
        WHERE id_product = p_id_product;
    ELSIF p_tipe = 'out' THEN
        IF v_current_stock < p_jumlah THEN
            RAISE EXCEPTION 'Stok tidak mencukupi. Stok tersedia: %, diminta: %', v_current_stock, p_jumlah;
        END IF;
        UPDATE finished_products SET stok = stok - p_jumlah WHERE id_product = p_id_product;
    ELSE
        RAISE EXCEPTION 'Tipe transaksi tidak valid. Gunakan "in" atau "out"';
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

COMMENT ON TABLE materials IS 'Tabel untuk menyimpan data material/bahan baku';
COMMENT ON TABLE finished_products IS 'Tabel untuk menyimpan data produk jadi';
COMMENT ON FUNCTION update_material_stock IS 'Update stok material dengan validasi';
COMMENT ON FUNCTION update_product_stock IS 'Update stok produk jadi dengan validasi';

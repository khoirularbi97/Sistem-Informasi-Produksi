-- Create Tables for Sistem Informasi Produksi

-- Table: rencana_painting
CREATE TABLE rencana_painting (
    id BIGSERIAL PRIMARY KEY,
    tanggal DATE NOT NULL,
    shift VARCHAR(20) NOT NULL,
    part VARCHAR(200) NOT NULL,
    customer VARCHAR(200) NOT NULL,
    target_qty INTEGER NOT NULL,
    warna VARCHAR(100) NOT NULL,
    pic VARCHAR(100) NOT NULL,
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: mixing_painting
CREATE TABLE mixing_painting (
    id BIGSERIAL PRIMARY KEY,
    tanggal DATE NOT NULL,
    shift VARCHAR(20) NOT NULL,
    warna VARCHAR(100) NOT NULL,
    kode_warna VARCHAR(50) NOT NULL,
    cat_a DECIMAL(10,2) NOT NULL,
    cat_b DECIMAL(10,2) NOT NULL,
    thinner DECIMAL(10,2) NOT NULL,
    visco DECIMAL(10,2) NOT NULL,
    mixer VARCHAR(100) NOT NULL,
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: production_orders
CREATE TABLE production_orders (
    id BIGSERIAL PRIMARY KEY,
    order_no VARCHAR(50) UNIQUE NOT NULL,
    tanggal DATE NOT NULL,
    customer VARCHAR(200) NOT NULL,
    produk VARCHAR(200) NOT NULL,
    qty INTEGER NOT NULL,
    progress INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'Menunggu',
    estimasi_selesai DATE NOT NULL,
    keterangan TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: materials
CREATE TABLE materials (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    category VARCHAR(50) NOT NULL,
    stock DECIMAL(10,2) NOT NULL DEFAULT 0,
    unit VARCHAR(20) NOT NULL,
    min_stock DECIMAL(10,2) NOT NULL,
    max_stock DECIMAL(10,2) NOT NULL,
    supplier VARCHAR(200) NOT NULL,
    last_restock DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: finished_products
CREATE TABLE finished_products (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    color VARCHAR(100) NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    unit VARCHAR(20) NOT NULL,
    location VARCHAR(200) NOT NULL,
    last_produced DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: qc_inspections
CREATE TABLE qc_inspections (
    id BIGSERIAL PRIMARY KEY,
    date DATE NOT NULL,
    order_no VARCHAR(50) NOT NULL,
    product VARCHAR(200) NOT NULL,
    batch_no VARCHAR(50) NOT NULL,
    inspector VARCHAR(100) NOT NULL,
    samples_checked INTEGER NOT NULL,
    passed INTEGER NOT NULL,
    rejected INTEGER NOT NULL,
    defect_type TEXT,
    notes TEXT,
    status VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX idx_rencana_painting_tanggal ON rencana_painting(tanggal DESC);
CREATE INDEX idx_rencana_painting_shift ON rencana_painting(shift);
CREATE INDEX idx_mixing_painting_tanggal ON mixing_painting(tanggal DESC);
CREATE INDEX idx_mixing_painting_warna ON mixing_painting(warna);
CREATE INDEX idx_production_orders_status ON production_orders(status);
CREATE INDEX idx_production_orders_customer ON production_orders(customer);
CREATE INDEX idx_materials_category ON materials(category);
CREATE INDEX idx_qc_inspections_date ON qc_inspections(date DESC);
CREATE INDEX idx_qc_inspections_status ON qc_inspections(status);

-- Create function to auto-update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for all tables
CREATE TRIGGER update_rencana_painting_updated_at BEFORE UPDATE ON rencana_painting FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_mixing_painting_updated_at BEFORE UPDATE ON mixing_painting FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_production_orders_updated_at BEFORE UPDATE ON production_orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_materials_updated_at BEFORE UPDATE ON materials FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_finished_products_updated_at BEFORE UPDATE ON finished_products FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_qc_inspections_updated_at BEFORE UPDATE ON qc_inspections FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE rencana_painting ENABLE ROW LEVEL SECURITY;
ALTER TABLE mixing_painting ENABLE ROW LEVEL SECURITY;
ALTER TABLE production_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE finished_products ENABLE ROW LEVEL SECURITY;
ALTER TABLE qc_inspections ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust based on your auth requirements)
-- For now, allow all operations for authenticated users
CREATE POLICY "Enable all operations for authenticated users" ON rencana_painting FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Enable all operations for authenticated users" ON mixing_painting FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Enable all operations for authenticated users" ON production_orders FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Enable all operations for authenticated users" ON materials FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Enable all operations for authenticated users" ON finished_products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Enable all operations for authenticated users" ON qc_inspections FOR ALL USING (auth.role() = 'authenticated');

-- Or for development, allow public access (REMOVE IN PRODUCTION!)
-- CREATE POLICY "Enable all operations for all users" ON rencana_painting FOR ALL USING (true);
-- CREATE POLICY "Enable all operations for all users" ON mixing_painting FOR ALL USING (true);
-- CREATE POLICY "Enable all operations for all users" ON production_orders FOR ALL USING (true);
-- CREATE POLICY "Enable all operations for all users" ON materials FOR ALL USING (true);
-- CREATE POLICY "Enable all operations for all users" ON finished_products FOR ALL USING (true);
-- CREATE POLICY "Enable all operations for all users" ON qc_inspections FOR ALL USING (true);

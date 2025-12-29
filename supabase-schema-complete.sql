-- ============================================
-- SISTEM INFORMASI PRODUKSI PAINTING
-- Complete Database Schema Based on ERD
-- ============================================

-- IMPORTANT: Drop existing tables to recreate with new structure
-- This will DELETE ALL EXISTING DATA!
-- Comment out if you want to keep data and do manual migration instead

DROP TABLE IF EXISTS qc_painting CASCADE;
DROP TABLE IF EXISTS laporan_painting CASCADE;
DROP TABLE IF EXISTS qc_inspections CASCADE;
DROP TABLE IF EXISTS finished_products CASCADE;
DROP TABLE IF EXISTS materials CASCADE;
DROP TABLE IF EXISTS production_orders CASCADE;
DROP TABLE IF EXISTS mixing_painting CASCADE;
DROP TABLE IF EXISTS rencana_painting CASCADE;
DROP TABLE IF EXISTS karyawan CASCADE;
DROP TABLE IF EXISTS parts CASCADE;
DROP TABLE IF EXISTS warna CASCADE;
DROP TABLE IF EXISTS jabatan CASCADE;
DROP TABLE IF EXISTS departemen CASCADE;

-- ============================================
-- 1. MASTER TABLES
-- ============================================

-- Table: departemen
CREATE TABLE IF NOT EXISTS departemen (
  id_departemen SERIAL PRIMARY KEY,
  nama_departemen VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: jabatan
CREATE TABLE IF NOT EXISTS jabatan (
  id_jabatan SERIAL PRIMARY KEY,
  nama_jabatan VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: warna
CREATE TABLE IF NOT EXISTS warna (
  id_warna SERIAL PRIMARY KEY,
  nama_warna VARCHAR(100) NOT NULL,
  kode_warna VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: parts
CREATE TABLE IF NOT EXISTS parts (
  id_part SERIAL PRIMARY KEY,
  no_part VARCHAR(100) NOT NULL,
  nama_part VARCHAR(200) NOT NULL,
  spesif TEXT,
  isi_hanger INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: karyawan
CREATE TABLE IF NOT EXISTS karyawan (
  id_karyawan SERIAL PRIMARY KEY,
  nama_karyawan VARCHAR(200) NOT NULL,
  id_jabatan INTEGER REFERENCES jabatan(id_jabatan) ON DELETE SET NULL,
  id_departemen INTEGER REFERENCES departemen(id_departemen) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- 2. TRANSACTION TABLES
-- ============================================

-- Table: rencana_painting
CREATE TABLE IF NOT EXISTS rencana_painting (
  id_rencana SERIAL PRIMARY KEY,
  tanggal DATE NOT NULL,
  shift VARCHAR(50) NOT NULL,
  id_part INTEGER REFERENCES parts(id_part) ON DELETE CASCADE,
  id_warna INTEGER REFERENCES warna(id_warna) ON DELETE CASCADE,
  plan_qty INTEGER DEFAULT 0,
  lot VARCHAR(100),
  remarks TEXT,
  id_karyawan INTEGER REFERENCES karyawan(id_karyawan) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: mixing_painting
CREATE TABLE IF NOT EXISTS mixing_painting (
  id_mixing SERIAL PRIMARY KEY,
  tanggal DATE NOT NULL,
  shift VARCHAR(50) NOT NULL,
  nama_cat VARCHAR(200) NOT NULL,
  nama_thinner VARCHAR(200),
  mixing_visco DECIMAL(10, 2),
  tgl_lot_prodcat DATE,
  jumlah_pakai DECIMAL(10, 2),
  keterangan TEXT,
  id_karyawan INTEGER REFERENCES karyawan(id_karyawan) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: laporan_painting
CREATE TABLE IF NOT EXISTS laporan_painting (
  id_laporan SERIAL PRIMARY KEY,
  id_rencana INTEGER REFERENCES rencana_painting(id_rencana) ON DELETE CASCADE,
  tanggal DATE NOT NULL,
  shift VARCHAR(50) NOT NULL,
  jumlah_proses INTEGER DEFAULT 0,
  jumlah_hanger INTEGER DEFAULT 0,
  waktu TIME,
  keterangan TEXT,
  id_karyawan INTEGER REFERENCES karyawan(id_karyawan) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Table: qc_painting
CREATE TABLE IF NOT EXISTS qc_painting (
  id_qc SERIAL PRIMARY KEY,
  id_laporan INTEGER REFERENCES laporan_painting(id_laporan) ON DELETE CASCADE,
  tanggal DATE NOT NULL,
  hasil_ok INTEGER DEFAULT 0,
  hasil_ng INTEGER DEFAULT 0,
  compound VARCHAR(200),
  catatan_qc TEXT,
  id_karyawan INTEGER REFERENCES karyawan(id_karyawan) ON DELETE SET NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================
-- 3. INDEXES FOR PERFORMANCE
-- ============================================

-- Indexes for karyawan
CREATE INDEX IF NOT EXISTS idx_karyawan_jabatan ON karyawan(id_jabatan);
CREATE INDEX IF NOT EXISTS idx_karyawan_departemen ON karyawan(id_departemen);

-- Indexes for rencana_painting
CREATE INDEX IF NOT EXISTS idx_rencana_tanggal ON rencana_painting(tanggal);
CREATE INDEX IF NOT EXISTS idx_rencana_shift ON rencana_painting(shift);
CREATE INDEX IF NOT EXISTS idx_rencana_part ON rencana_painting(id_part);
CREATE INDEX IF NOT EXISTS idx_rencana_warna ON rencana_painting(id_warna);
CREATE INDEX IF NOT EXISTS idx_rencana_karyawan ON rencana_painting(id_karyawan);

-- Indexes for mixing_painting
CREATE INDEX IF NOT EXISTS idx_mixing_tanggal ON mixing_painting(tanggal);
CREATE INDEX IF NOT EXISTS idx_mixing_shift ON mixing_painting(shift);
CREATE INDEX IF NOT EXISTS idx_mixing_karyawan ON mixing_painting(id_karyawan);

-- Indexes for laporan_painting
CREATE INDEX IF NOT EXISTS idx_laporan_rencana ON laporan_painting(id_rencana);
CREATE INDEX IF NOT EXISTS idx_laporan_tanggal ON laporan_painting(tanggal);
CREATE INDEX IF NOT EXISTS idx_laporan_karyawan ON laporan_painting(id_karyawan);

-- Indexes for qc_painting
CREATE INDEX IF NOT EXISTS idx_qc_laporan ON qc_painting(id_laporan);
CREATE INDEX IF NOT EXISTS idx_qc_tanggal ON qc_painting(tanggal);
CREATE INDEX IF NOT EXISTS idx_qc_karyawan ON qc_painting(id_karyawan);

-- ============================================
-- 4. TRIGGERS FOR AUTO-UPDATE TIMESTAMP
-- ============================================

-- Function to update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for all tables
CREATE TRIGGER update_departemen_updated_at BEFORE UPDATE ON departemen FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_jabatan_updated_at BEFORE UPDATE ON jabatan FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_warna_updated_at BEFORE UPDATE ON warna FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_parts_updated_at BEFORE UPDATE ON parts FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_karyawan_updated_at BEFORE UPDATE ON karyawan FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_rencana_painting_updated_at BEFORE UPDATE ON rencana_painting FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_mixing_painting_updated_at BEFORE UPDATE ON mixing_painting FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_laporan_painting_updated_at BEFORE UPDATE ON laporan_painting FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_qc_painting_updated_at BEFORE UPDATE ON qc_painting FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 5. ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE departemen ENABLE ROW LEVEL SECURITY;
ALTER TABLE jabatan ENABLE ROW LEVEL SECURITY;
ALTER TABLE warna ENABLE ROW LEVEL SECURITY;
ALTER TABLE parts ENABLE ROW LEVEL SECURITY;
ALTER TABLE karyawan ENABLE ROW LEVEL SECURITY;
ALTER TABLE rencana_painting ENABLE ROW LEVEL SECURITY;
ALTER TABLE mixing_painting ENABLE ROW LEVEL SECURITY;
ALTER TABLE laporan_painting ENABLE ROW LEVEL SECURITY;
ALTER TABLE qc_painting ENABLE ROW LEVEL SECURITY;

-- Create policies (development mode - allow all)
-- IMPORTANT: Replace these with proper authentication policies in production

CREATE POLICY "Allow all operations on departemen" ON departemen FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on jabatan" ON jabatan FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on warna" ON warna FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on parts" ON parts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on karyawan" ON karyawan FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on rencana_painting" ON rencana_painting FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on mixing_painting" ON mixing_painting FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on laporan_painting" ON laporan_painting FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all operations on qc_painting" ON qc_painting FOR ALL USING (true) WITH CHECK (true);

-- ============================================
-- 6. SAMPLE DATA (Optional)
-- ============================================

-- Insert sample departemen
INSERT INTO departemen (nama_departemen) VALUES 
  ('Produksi'),
  ('Quality Control'),
  ('Warehouse'),
  ('Maintenance')
ON CONFLICT DO NOTHING;

-- Insert sample jabatan
INSERT INTO jabatan (nama_jabatan) VALUES 
  ('Supervisor'),
  ('Operator'),
  ('QC Inspector'),
  ('Warehouse Staff'),
  ('Technician')
ON CONFLICT DO NOTHING;

-- Insert sample warna
INSERT INTO warna (nama_warna, kode_warna) VALUES 
  ('Merah Metalik', 'RM-001'),
  ('Hitam Doff', 'HD-002'),
  ('Biru Metalik', 'BM-003'),
  ('Putih Pearl', 'PP-004'),
  ('Hijau KRT', 'HK-005')
ON CONFLICT DO NOTHING;

-- Insert sample parts
INSERT INTO parts (no_part, nama_part, spesif, isi_hanger) VALUES 
  ('BEAT-001', 'Spakbor Depan Beat', 'Honda Beat FI 2024', 20),
  ('NMAX-002', 'Cover Body Samping NMAX', 'Yamaha NMAX 2024', 15),
  ('SAT-003', 'Cover Tangki Satria', 'Suzuki Satria F150 2024', 18),
  ('NINJA-004', 'Undertail Ninja 250', 'Kawasaki Ninja 250 2024', 12),
  ('VARIO-005', 'Panel Depan Vario', 'Honda Vario 160 2024', 25)
ON CONFLICT DO NOTHING;

-- Insert sample karyawan
INSERT INTO karyawan (nama_karyawan, id_jabatan, id_departemen) VALUES 
  ('Ahmad Supervisor', 1, 1),
  ('Budi Operator', 2, 1),
  ('Citra QC', 3, 2),
  ('Dedi Warehouse', 4, 3),
  ('Eko Technician', 5, 4)
ON CONFLICT DO NOTHING;

-- ============================================
-- NOTES:
-- 1. Run this script in Supabase SQL Editor
-- 2. For production, replace RLS policies with proper authentication
-- 3. Adjust data types and constraints as needed
-- 4. Add more sample data if needed
-- ============================================

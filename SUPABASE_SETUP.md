# Setup Supabase untuk Sistem Informasi Produksi

## 1. Buat Project Supabase

1. Kunjungi [https://supabase.com](https://supabase.com)
2. Sign in atau buat akun baru
3. Klik "New Project"
4. Isi detail project:
   - Name: `sistem-informasi-produksi`
   - Database Password: 'Arb1Kode123!' (atau password kuat lainnya)
   - Region: Pilih yang terdekat
5. Tunggu project dibuat (~2 menit)

## 2. Setup Database

1. Di dashboard Supabase, klik **SQL Editor** di sidebar kiri
2. Klik **New Query**
3. Copy seluruh isi file `supabase-schema.sql` dan paste ke editor
4. Klik **Run** untuk membuat semua tabel
5. Verifikasi tabel sudah dibuat dengan klik **Table Editor**

## 3. Konfigurasi Environment Variables

1. Di dashboard Supabase, klik **Settings** > **API**
2. Copy **Project URL** dan **anon public** key
3. Buat file `.env` di root project (copy dari `.env.example`):

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## 4. Setup Row Level Security (RLS)

### Untuk Development (Testing):

Jika ingin akses tanpa autentikasi untuk testing, jalankan SQL berikut:

```sql
-- Allow public access (DEVELOPMENT ONLY!)
CREATE POLICY "Enable all for public" ON rencana_painting FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON mixing_painting FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON production_orders FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON materials FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON finished_products FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON qc_inspections FOR ALL USING (true);
```

### Untuk Production:

Untuk production, implementasi autentikasi Supabase dan gunakan policy yang sudah ada:

```sql
-- Already created in schema
-- Only authenticated users can access
```

## 5. Test Connection

Jalankan aplikasi React:

```bash
npm run dev
```

Test apakah bisa connect ke Supabase dengan membuka browser console.

## 6. Insert Sample Data (Optional)

Untuk testing, bisa insert data sample melalui SQL Editor:

```sql
-- Sample data untuk materials
INSERT INTO materials (name, category, stock, unit, min_stock, max_stock, supplier, last_restock) VALUES
('Cat Merah Metalik', 'Cat', 450, 'Liter', 300, 1000, 'PT Cat Indonesia', '2024-12-20'),
('Thinner A', 'Thinner', 550, 'Liter', 400, 1500, 'CV Kimia Jaya', '2024-12-22'),
('Plastik ABS', 'Material Dasar', 2400, 'Kg', 2000, 5000, 'PT Plastik Nusantara', '2024-12-19');

-- Sample data untuk finished_products
INSERT INTO finished_products (name, color, stock, unit, location, last_produced) VALUES
('Spakbor Depan Beat', 'Merah Metalik', 3250, 'pcs', 'Gudang A - Rak 1', '2024-12-28'),
('Cover Body Samping NMAX', 'Hitam Doff', 2700, 'pcs', 'Gudang A - Rak 2', '2024-12-27');
```

## 7. Struktur Database

### Tables Created:
- `rencana_painting` - Planning data untuk painting
- `mixing_painting` - Data mixing cat
- `production_orders` - Order produksi
- `materials` - Material/bahan baku
- `finished_products` - Produk jadi
- `qc_inspections` - Inspeksi quality control

### Features:
- Auto-increment ID
- Timestamps (created_at, updated_at)
- Indexes untuk performance
- Row Level Security (RLS)
- Triggers untuk auto-update timestamp

## 8. API Usage Example

```typescript
import { rencanaPaintingService } from './lib/api/rencanaPaintingApi';

// Get all data
const data = await rencanaPaintingService.getAll();

// Create new record
const newRecord = await rencanaPaintingService.create({
  tanggal: '2024-12-30',
  shift: 'Pagi',
  part: 'Spakbor Depan',
  customer: 'PT Honda',
  target_qty: 500,
  warna: 'Merah Metalik',
  pic: 'Ahmad Yani'
});

// Update record
await rencanaPaintingService.update(1, { target_qty: 550 });

// Delete record
await rencanaPaintingService.delete(1);
```

## Troubleshooting

### Error: "Invalid API key"
- Pastikan `.env` file sudah dibuat dan memiliki key yang benar
- Restart dev server setelah menambah `.env`

### Error: "Row Level Security policy"
- Jalankan policy SQL untuk allow public access (development)
- Atau setup Supabase Auth

### Error: "relation does not exist"
- Pastikan schema SQL sudah dijalankan
- Check Table Editor untuk verifikasi tabel sudah ada

## Next Steps

1. Implementasi CRUD di komponen React
2. Setup Supabase Auth (optional)
3. Add real-time subscriptions (optional)
4. Deploy to production

# Implementasi CRUD dengan Supabase

## 📋 Yang Sudah Dibuat

### 1. **Konfigurasi Supabase** (`src/lib/supabase.ts`)
- Setup Supabase client
- Database type definitions untuk semua tabel

### 2. **API Services**
Semua API service sudah dibuat di folder `src/lib/api/`:

- ✅ `rencanaPaintingApi.ts` - CRUD untuk Rencana Painting
- ✅ `mixingPaintingApi.ts` - CRUD untuk Mixing Painting
- ✅ `productionOrderApi.ts` - CRUD untuk Production Orders
- ✅ `inventoryApi.ts` - CRUD untuk Materials & Finished Products
- ✅ `qcInspectionApi.ts` - CRUD untuk QC Inspections

### 3. **Database Schema** (`supabase-schema.sql`)
SQL schema lengkap untuk membuat semua tabel di Supabase

### 4. **Contoh Implementasi** (`RencanaPaintingCRUD.tsx`)
Komponen React lengkap dengan CRUD operations

---

## 🚀 Cara Setup

### Step 1: Install Dependencies

```bash
npm install @supabase/supabase-js
```

### Step 2: Setup Supabase Project

1. Buka [https://supabase.com](https://supabase.com)
2. Buat project baru
3. Copy Project URL dan anon key

### Step 3: Setup Environment Variables

Buat file `.env` di root project:

```bash
VITE_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### Step 4: Create Database Tables

1. Buka Supabase Dashboard > SQL Editor
2. Copy isi file `supabase-schema.sql`
3. Paste dan Run

### Step 5: Setup RLS Policy (Development)

Untuk testing, jalankan query ini di SQL Editor:

```sql
-- Allow public access for development
CREATE POLICY "Enable all for public" ON rencana_painting FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON mixing_painting FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON production_orders FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON materials FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON finished_products FOR ALL USING (true);
CREATE POLICY "Enable all for public" ON qc_inspections FOR ALL USING (true);
```

⚠️ **PENTING**: Policy di atas hanya untuk development! Di production, gunakan authentication.

---

## 💻 Cara Menggunakan API Service

### Import Service

```typescript
import { rencanaPaintingService } from '@/lib/api/rencanaPaintingApi';
import { materialService } from '@/lib/api/inventoryApi';
```

### 1. GET ALL - Ambil Semua Data

```typescript
const data = await rencanaPaintingService.getAll();
console.log(data);
```

### 2. GET BY ID - Ambil Data Berdasarkan ID

```typescript
const item = await rencanaPaintingService.getById(1);
console.log(item);
```

### 3. CREATE - Tambah Data Baru

```typescript
const newData = {
  tanggal: '2024-12-30',
  shift: 'Pagi',
  part: 'Spakbor Depan',
  customer: 'PT Honda',
  target_qty: 500,
  warna: 'Merah Metalik',
  pic: 'Ahmad Yani',
  keterangan: 'Prioritas tinggi'
};

const result = await rencanaPaintingService.create(newData);
console.log('Created:', result);
```

### 4. UPDATE - Update Data

```typescript
const updates = {
  target_qty: 600,
  keterangan: 'Updated priority'
};

const result = await rencanaPaintingService.update(1, updates);
console.log('Updated:', result);
```

### 5. DELETE - Hapus Data

```typescript
await rencanaPaintingService.delete(1);
console.log('Deleted successfully');
```

### 6. CUSTOM QUERIES

```typescript
// Get by date range
const data = await rencanaPaintingService.getByDateRange(
  '2024-12-01', 
  '2024-12-31'
);

// Get by shift
const data = await rencanaPaintingService.getByShift('Pagi');

// Get low stock materials
const lowStock = await materialService.getLowStock();
```

---

## 🔧 Implementasi di Komponen React

### Basic Pattern

```typescript
import { useState, useEffect } from 'react';
import { rencanaPaintingService } from '@/lib/api/rencanaPaintingApi';
import { toast } from 'sonner';

export function MyComponent() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await rencanaPaintingService.getAll();
      setData(result || []);
    } catch (error) {
      console.error(error);
      toast.error('Gagal memuat data');
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (formData) => {
    try {
      await rencanaPaintingService.create(formData);
      toast.success('Data berhasil ditambahkan');
      await loadData(); // Reload data
    } catch (error) {
      console.error(error);
      toast.error('Gagal menyimpan data');
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      await rencanaPaintingService.update(id, updates);
      toast.success('Data berhasil diupdate');
      await loadData();
    } catch (error) {
      console.error(error);
      toast.error('Gagal update data');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Yakin ingin menghapus?')) return;
    
    try {
      await rencanaPaintingService.delete(id);
      toast.success('Data berhasil dihapus');
      await loadData();
    } catch (error) {
      console.error(error);
      toast.error('Gagal menghapus data');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Your UI here */}
    </div>
  );
}
```

---

## 📊 Semua API Services yang Tersedia

### 1. **Rencana Painting API**
```typescript
rencanaPaintingService.getAll()
rencanaPaintingService.getById(id)
rencanaPaintingService.create(data)
rencanaPaintingService.update(id, data)
rencanaPaintingService.delete(id)
rencanaPaintingService.getByDateRange(start, end)
rencanaPaintingService.getByShift(shift)
```

### 2. **Mixing Painting API**
```typescript
mixingPaintingService.getAll()
mixingPaintingService.getById(id)
mixingPaintingService.create(data)
mixingPaintingService.update(id, data)
mixingPaintingService.delete(id)
mixingPaintingService.getByDateRange(start, end)
mixingPaintingService.getByColor(warna)
```

### 3. **Production Order API**
```typescript
productionOrderService.getAll()
productionOrderService.getById(id)
productionOrderService.create(data)
productionOrderService.update(id, data)
productionOrderService.delete(id)
productionOrderService.getByStatus(status)
productionOrderService.getByCustomer(customer)
```

### 4. **Inventory API (Materials)**
```typescript
materialService.getAll()
materialService.getById(id)
materialService.create(data)
materialService.update(id, data)
materialService.delete(id)
materialService.getLowStock()
materialService.getByCategory(category)
```

### 5. **Inventory API (Finished Products)**
```typescript
finishedProductService.getAll()
finishedProductService.getById(id)
finishedProductService.create(data)
finishedProductService.update(id, data)
finishedProductService.delete(id)
```

### 6. **QC Inspection API**
```typescript
qcInspectionService.getAll()
qcInspectionService.getById(id)
qcInspectionService.create(data)
qcInspectionService.update(id, data)
qcInspectionService.delete(id)
qcInspectionService.getByStatus(status)
qcInspectionService.getByDateRange(start, end)
```

---

## 🎯 Next Steps

1. **Test Connection**: Pastikan koneksi ke Supabase berhasil
2. **Implement CRUD**: Gunakan pattern di `RencanaPaintingCRUD.tsx` untuk komponen lain
3. **Add Validation**: Tambah validation untuk form input
4. **Add Loading States**: Implement loading indicators
5. **Error Handling**: Handle error dengan toast notifications
6. **Real-time Updates**: (Optional) Implement Supabase real-time subscriptions

---

## 🛠️ Troubleshooting

### Error: "Invalid API key"
- Pastikan `.env` sudah dibuat dengan benar
- Restart dev server (`npm run dev`)

### Error: "Failed to fetch"
- Check koneksi internet
- Verify Supabase project URL

### Error: "new row violates row-level security policy"
- Jalankan RLS policy untuk allow public access (development)

### Data tidak muncul
- Check browser console untuk error
- Verify tabel sudah dibuat di Supabase
- Check RLS policies

---

## 📝 Tips

1. **Development**: Gunakan public access policy
2. **Production**: Implementasi Supabase Auth
3. **Performance**: Add pagination untuk data banyak
4. **Caching**: Consider menggunakan React Query atau SWR
5. **Validation**: Tambah zod atau yup untuk form validation

---

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JS Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

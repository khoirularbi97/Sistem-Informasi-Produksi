# Database Structure Implementation Guide

## 📋 Struktur Database Telah Dibuat

Berdasarkan ERD yang Anda berikan, struktur database lengkap telah dibuat dengan:

### 🗂️ Master Tables (5 tables)
1. **departemen** - Departemen/divisi perusahaan
2. **jabatan** - Posisi/jabatan karyawan
3. **warna** - Master warna cat
4. **parts** - Master part/komponen
5. **karyawan** - Data karyawan (linked to departemen & jabatan)

### 📊 Transaction Tables (4 tables)
6. **rencana_painting** - Rencana produksi painting
7. **mixing_painting** - Pencampuran cat
8. **laporan_painting** - Laporan hasil produksi
9. **qc_painting** - Quality Control inspection

---

## 📁 File yang Telah Dibuat

### 1. SQL Schema
**File:** `supabase-schema-complete.sql`
- Complete database schema dengan semua tabel
- Foreign key relationships sesuai ERD
- Indexes untuk performa optimal
- Triggers untuk auto-update timestamp
- Row Level Security (RLS) enabled
- Sample data untuk testing

### 2. TypeScript Interfaces
**File:** `src/lib/supabase.ts` (updated)
- Interface untuk semua 9 tabel
- Type-safe database operations
- Backward compatibility dengan structure lama

### 3. API Services (9 files)
**Directory:** `src/lib/api/`

1. `departemenApi.ts` - CRUD departemen
2. `jabatanApi.ts` - CRUD jabatan
3. `warnaApi.ts` - CRUD warna
4. `partsApi.ts` - CRUD parts dengan search
5. `karyawanApi.ts` - CRUD karyawan dengan relations
6. `laporanPaintingApi.ts` - CRUD laporan dengan relations
7. `qcPaintingApi.ts` - CRUD QC dengan statistics

Existing:
- `rencanaPaintingApi.ts` - Perlu update untuk gunakan id_part & id_warna
- `mixingPaintingApi.ts` - Already compatible

---

## 🚀 Langkah Implementasi

### Step 1: Setup Database
```sql
-- Run di Supabase SQL Editor:
1. Buka file: supabase-schema-complete.sql
2. Copy seluruh content
3. Paste di Supabase SQL Editor
4. Execute
```

### Step 2: Verifikasi Tables
Pastikan semua table berhasil dibuat:
- ✅ 9 tables created
- ✅ Foreign keys established
- ✅ Indexes created
- ✅ Triggers active
- ✅ RLS policies applied
- ✅ Sample data inserted

### Step 3: Test API Services
```typescript
// Example: Test karyawan service
import { karyawanService } from './lib/api/karyawanApi';

const karyawan = await karyawanService.getAll();
// Returns karyawan with jabatan & departemen names
```

### Step 4: Update Existing Components
Components yang perlu diupdate untuk gunakan struktur baru:

#### A. RencanaPainting Component
**Current:** Menggunakan field langsung (part, warna sebagai string)
**New:** Harus gunakan id_part, id_warna (foreign keys)

**Perubahan:**
```typescript
// OLD FormData:
interface FormData {
  part: string;
  warna: string;
  // ...
}

// NEW FormData:
interface FormData {
  id_part: number;
  id_warna: number;
  plan_qty: number;
  id_karyawan?: number;
  // ...
}
```

**Form Update:**
- Tambah dropdown untuk pilih Part (dari partsApi.getAll())
- Tambah dropdown untuk pilih Warna (dari warnaApi.getAll())
- Tambah dropdown untuk pilih PIC/Karyawan (dari karyawanApi.getAll())

#### B. MixingPainting Component
**Current:** Compatible, tapi bisa tambah relasi karyawan
**Enhancement:**
- Tambah dropdown pilih karyawan (mixer)
- Gunakan id_karyawan instead of nama string

---

## 🔗 Relasi Antar Tabel

### Master Data Flow:
```
departemen ──┐
             ├──> karyawan
jabatan ─────┘

parts ───────┐
             ├──> rencana_painting ──> laporan_painting ──> qc_painting
warna ───────┤
             │
karyawan ────┴──> mixing_painting
```

### Query dengan Relations:
```typescript
// Get rencana with all relations:
const rencana = await supabase
  .from('rencana_painting')
  .select(`
    *,
    parts:id_part(no_part, nama_part),
    warna:id_warna(nama_warna, kode_warna),
    karyawan:id_karyawan(nama_karyawan)
  `);

// Returns:
{
  id_rencana: 1,
  tanggal: "2025-01-05",
  shift: "Pagi",
  plan_qty: 1000,
  parts: { no_part: "BEAT-001", nama_part: "Spakbor Depan Beat" },
  warna: { nama_warna: "Merah Metalik", kode_warna: "RM-001" },
  karyawan: { nama_karyawan: "Ahmad Supervisor" }
}
```

---

## 📊 Advantages Struktur Baru

### 1. **Normalisasi Data**
- ✅ No data redundancy
- ✅ Consistent warna & part data
- ✅ Easy to update master data

### 2. **Relational Integrity**
- ✅ Foreign key constraints
- ✅ Cascade delete protection
- ✅ Data consistency guaranteed

### 3. **Scalability**
- ✅ Easy to add new colors
- ✅ Easy to add new parts
- ✅ Easy to add new employees

### 4. **Reporting**
- ✅ Join queries untuk comprehensive reports
- ✅ Filter by departemen, jabatan, shift
- ✅ Track karyawan performance

### 5. **Traceability**
- ✅ Who created what (id_karyawan)
- ✅ Complete production flow tracking
- ✅ QC linked to production reports

---

## 🎯 Next Steps

### Immediate:
1. ✅ Run SQL schema di Supabase
2. ⏳ Update RencanaPainting component to use dropdowns
3. ⏳ Update MixingPainting component to use karyawan dropdown
4. ⏳ Create master data management pages:
   - Departemen CRUD
   - Jabatan CRUD
   - Warna CRUD
   - Parts CRUD
   - Karyawan CRUD

### Future Enhancements:
- 🔄 Create Laporan Painting page
- 🔄 Enhance QC page dengan link to laporan
- 🔄 Dashboard dengan comprehensive reports
- 🔄 Export to Excel functionality
- 🔄 Print labels untuk parts

---

## 📞 Support

Jika ada error saat implementasi:
1. Check Supabase logs
2. Verify RLS policies
3. Check foreign key constraints
4. Ensure sample data exists

**Status:** ✅ Ready to implement!

import { createClient } from '@supabase/supabase-js';

// Ganti dengan URL dan Key Supabase Anda
const supabaseUrl = (import.meta as any).env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL';
const supabaseAnonKey = (import.meta as any).env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ============================================
// MASTER DATA TYPES
// ============================================

export interface DepartemenDB {
  id_departemen?: number;
  nama_departemen: string;
  created_at?: string;
  updated_at?: string;
}

export interface JabatanDB {
  id_jabatan?: number;
  nama_jabatan: string;
  created_at?: string;
  updated_at?: string;
}

export interface WarnaDB {
  id_warna?: number;
  nama_warna: string;
  kode_warna: string;
  created_at?: string;
  updated_at?: string;
}

export interface PartsDB {
  id_part?: number;
  no_part: string;
  nama_part: string;
  spesif?: string;
  isi_hanger?: number;
  created_at?: string;
  updated_at?: string;
}

export interface KaryawanDB {
  id_karyawan?: number;
  nama_karyawan: string;
  id_jabatan?: number;
  id_departemen?: number;
  created_at?: string;
  updated_at?: string;
}

// ============================================
// INVENTORY TYPES
// ============================================

export interface MaterialDB {
  id_material?: number;
  nama_material: string;
  kategori: 'Cat' | 'Thinner' | 'Material Dasar';
  stok: number;
  satuan: string;
  min_stok: number;
  max_stok: number;
  last_restock?: string;
  supplier?: string;
  harga_per_unit?: number;
  keterangan?: string;
  created_at?: string;
  updated_at?: string;
}

export interface FinishedProductDB {
  id_product?: number;
  nama_produk: string;
  id_warna?: number;
  stok: number;
  satuan: string;
  lokasi_gudang?: string;
  last_produced?: string;
  harga_jual?: number;
  keterangan?: string;
  created_at?: string;
  updated_at?: string;
  // Relational data (populated by joins)
  warna?: WarnaDB;
}

// ============================================
// TRANSACTION TYPES
// ============================================

export interface RencanaPaintingDB {
  id_rencana?: number;
  tanggal: string;
  shift: string;
  id_part?: number;
  id_warna?: number;
  plan_qty: number;
  lot?: string;
  remarks?: string;
  id_karyawan?: number;
  created_at?: string;
  updated_at?: string;
}

export interface MixingPaintingDB {
  id_mixing?: number;
  tanggal: string;
  shift: string;
  nama_cat: string;
  nama_thinner?: string;
  mixing_visco?: number;
  tgl_lot_prodcat?: string;
  jumlah_pakai?: number;
  keterangan?: string;
  id_karyawan?: number;
  created_at?: string;
  updated_at?: string;
}

export interface LaporanPaintingDB {
  id_laporan?: number;
  id_rencana?: number;
  tanggal: string;
  shift: string;
  jumlah_proses: number;
  jumlah_hanger: number;
  waktu?: string;
  keterangan?: string;
  id_karyawan?: number;
  created_at?: string;
  updated_at?: string;
}

export interface QCPaintingDB {
  id_qc?: number;
  id_laporan?: number;
  tanggal: string;
  hasil_ok: number;
  hasil_ng: number;
  compound?: string;
  catatan_qc?: string;
  id_karyawan?: number;
  created_at?: string;
  updated_at?: string;
}

// ============================================
// LEGACY TYPES (for backward compatibility)
// ============================================

export interface ProductionOrderDB {
  id?: number;
  order_no: string;
  tanggal: string;
  customer: string;
  produk: string;
  qty: number;
  progress: number;
  status: 'Menunggu' | 'Proses' | 'QC' | 'Selesai';
  estimasi_selesai: string;
  keterangan?: string;
  created_at?: string;
  updated_at?: string;
}
  id?: number;
  date: string;
  order_no: string;
  product: string;
  batch_no: string;
  inspector: string;
  samples_checked: number;
  passed: number;
  rejected: number;
  defect_type?: string;
  notes?: string;
  status: 'Pass' | 'Reject' | 'Conditional';
  created_at?: string;
  updated_at?: string;
}

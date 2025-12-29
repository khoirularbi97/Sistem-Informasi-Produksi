import { supabase, KaryawanDB } from '../supabase';

export const karyawanService = {
  // Get all karyawan with relations
  async getAll(): Promise<any[]> {
    const { data, error } = await supabase
      .from('karyawan')
      .select(`
        *,
        jabatan:id_jabatan(id_jabatan, nama_jabatan),
        departemen:id_departemen(id_departemen, nama_departemen)
      `)
      .order('nama_karyawan', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get karyawan by ID with relations
  async getById(id: number): Promise<any | null> {
    const { data, error } = await supabase
      .from('karyawan')
      .select(`
        *,
        jabatan:id_jabatan(id_jabatan, nama_jabatan),
        departemen:id_departemen(id_departemen, nama_departemen)
      `)
      .eq('id_karyawan', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get karyawan by departemen
  async getByDepartemen(idDepartemen: number): Promise<any[]> {
    const { data, error } = await supabase
      .from('karyawan')
      .select(`
        *,
        jabatan:id_jabatan(id_jabatan, nama_jabatan),
        departemen:id_departemen(id_departemen, nama_departemen)
      `)
      .eq('id_departemen', idDepartemen)
      .order('nama_karyawan', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get karyawan by jabatan
  async getByJabatan(idJabatan: number): Promise<any[]> {
    const { data, error } = await supabase
      .from('karyawan')
      .select(`
        *,
        jabatan:id_jabatan(id_jabatan, nama_jabatan),
        departemen:id_departemen(id_departemen, nama_departemen)
      `)
      .eq('id_jabatan', idJabatan)
      .order('nama_karyawan', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Search karyawan by name
  async searchByName(name: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('karyawan')
      .select(`
        *,
        jabatan:id_jabatan(id_jabatan, nama_jabatan),
        departemen:id_departemen(id_departemen, nama_departemen)
      `)
      .ilike('nama_karyawan', `%${name}%`)
      .order('nama_karyawan', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Create new karyawan
  async create(karyawan: Omit<KaryawanDB, 'id_karyawan' | 'created_at' | 'updated_at'>): Promise<KaryawanDB> {
    const { data, error } = await supabase
      .from('karyawan')
      .insert([karyawan])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update karyawan
  async update(id: number, karyawan: Partial<KaryawanDB>): Promise<KaryawanDB> {
    const { data, error } = await supabase
      .from('karyawan')
      .update(karyawan)
      .eq('id_karyawan', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete karyawan
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('karyawan')
      .delete()
      .eq('id_karyawan', id);
    
    if (error) throw error;
  }
};

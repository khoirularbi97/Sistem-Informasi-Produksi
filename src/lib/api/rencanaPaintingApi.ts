import { supabase, RencanaPaintingDB } from '../supabase';

export const rencanaPaintingService = {
  // Get all records with relations
  async getAll() {
    const { data, error } = await supabase
      .from('rencana_painting')
      .select(`
        *,
        parts:id_part(id_part, no_part, nama_part, isi_hanger),
        warna:id_warna(id_warna, nama_warna, kode_warna),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  // Get by ID with relations
  async getById(id: number) {
    const { data, error } = await supabase
      .from('rencana_painting')
      .select(`
        *,
        parts:id_part(id_part, no_part, nama_part, isi_hanger),
        warna:id_warna(id_warna, nama_warna, kode_warna),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('id_rencana', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Create new record
  async create(record: Omit<RencanaPaintingDB, 'id_rencana' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('rencana_painting')
      .insert([record])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update record
  async update(id: number, record: Partial<RencanaPaintingDB>) {
    const { data, error } = await supabase
      .from('rencana_painting')
      .update(record)
      .eq('id_rencana', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete record
  async delete(id: number) {
    const { error } = await supabase
      .from('rencana_painting')
      .delete()
      .eq('id_rencana', id);
    
    if (error) throw error;
    return true;
  },

  // Get by date range
  async getByDateRange(startDate: string, endDate: string) {
    const { data, error } = await supabase
      .from('rencana_painting')
      .select(`
        *,
        parts:id_part(id_part, no_part, nama_part),
        warna:id_warna(id_warna, nama_warna, kode_warna),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .gte('tanggal', startDate)
      .lte('tanggal', endDate)
      .order('tanggal', { ascending: false});
    
    if (error) throw error;
    return data;
  },

  // Get by shift
  async getByShift(shift: string) {
    const { data, error} = await supabase
      .from('rencana_painting')
      .select(`
        *,
        parts:id_part(id_part, no_part, nama_part),
        warna:id_warna(id_warna, nama_warna, kode_warna),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('shift', shift)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

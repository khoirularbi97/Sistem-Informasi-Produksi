import { supabase, LaporanPaintingDB } from '../supabase';

export const laporanPaintingService = {
  // Get all laporan with relations
  async getAll(): Promise<any[]> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .select(`
        *,
        rencana:id_rencana(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .order('tanggal', { ascending: false })
      .order('shift', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get laporan by ID with relations
  async getById(id: number): Promise<any | null> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .select(`
        *,
        rencana:id_rencana(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('id_laporan', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get laporan by rencana
  async getByRencana(idRencana: number): Promise<any[]> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .select(`
        *,
        rencana:id_rencana(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('id_rencana', idRencana)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Get laporan by date range
  async getByDateRange(startDate: string, endDate: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .select(`
        *,
        rencana:id_rencana(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .gte('tanggal', startDate)
      .lte('tanggal', endDate)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Get laporan by shift
  async getByShift(shift: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .select(`
        *,
        rencana:id_rencana(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('shift', shift)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Create new laporan
  async create(laporan: Omit<LaporanPaintingDB, 'id_laporan' | 'created_at' | 'updated_at'>): Promise<LaporanPaintingDB> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .insert([laporan])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update laporan
  async update(id: number, laporan: Partial<LaporanPaintingDB>): Promise<LaporanPaintingDB> {
    const { data, error } = await supabase
      .from('laporan_painting')
      .update(laporan)
      .eq('id_laporan', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete laporan
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('laporan_painting')
      .delete()
      .eq('id_laporan', id);
    
    if (error) throw error;
  }
};

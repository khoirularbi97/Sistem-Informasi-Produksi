import { supabase, QCPaintingDB } from '../supabase';

export const qcPaintingService = {
  // Get all QC with relations
  async getAll(): Promise<any[]> {
    const { data, error } = await supabase
      .from('qc_painting')
      .select(`
        *,
        laporan:id_laporan(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Get QC by ID with relations
  async getById(id: number): Promise<any | null> {
    const { data, error } = await supabase
      .from('qc_painting')
      .select(`
        *,
        laporan:id_laporan(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('id_qc', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get QC by laporan
  async getByLaporan(idLaporan: number): Promise<any[]> {
    const { data, error } = await supabase
      .from('qc_painting')
      .select(`
        *,
        laporan:id_laporan(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .eq('id_laporan', idLaporan)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Get QC by date range
  async getByDateRange(startDate: string, endDate: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('qc_painting')
      .select(`
        *,
        laporan:id_laporan(*),
        karyawan:id_karyawan(id_karyawan, nama_karyawan)
      `)
      .gte('tanggal', startDate)
      .lte('tanggal', endDate)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data || [];
  },

  // Get QC statistics (OK vs NG)
  async getStatistics(startDate?: string, endDate?: string): Promise<any> {
    let query = supabase
      .from('qc_painting')
      .select('hasil_ok, hasil_ng, tanggal');
    
    if (startDate) query = query.gte('tanggal', startDate);
    if (endDate) query = query.lte('tanggal', endDate);
    
    const { data, error } = await query;
    
    if (error) throw error;
    
    const totalOk = data?.reduce((sum, item) => sum + item.hasil_ok, 0) || 0;
    const totalNg = data?.reduce((sum, item) => sum + item.hasil_ng, 0) || 0;
    const total = totalOk + totalNg;
    const percentage = total > 0 ? (totalOk / total) * 100 : 0;
    
    return {
      total_ok: totalOk,
      total_ng: totalNg,
      total: total,
      ok_percentage: percentage,
      ng_percentage: 100 - percentage
    };
  },

  // Create new QC
  async create(qc: Omit<QCPaintingDB, 'id_qc' | 'created_at' | 'updated_at'>): Promise<QCPaintingDB> {
    const { data, error } = await supabase
      .from('qc_painting')
      .insert([qc])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update QC
  async update(id: number, qc: Partial<QCPaintingDB>): Promise<QCPaintingDB> {
    const { data, error } = await supabase
      .from('qc_painting')
      .update(qc)
      .eq('id_qc', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete QC
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('qc_painting')
      .delete()
      .eq('id_qc', id);
    
    if (error) throw error;
  }
};

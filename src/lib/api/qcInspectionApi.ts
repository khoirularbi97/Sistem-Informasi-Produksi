import { supabase, QCInspectionDB } from '../supabase';

export const qcInspectionService = {
  async getAll() {
    const { data, error } = await supabase
      .from('qc_inspections')
      .select('*')
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number) {
    const { data, error } = await supabase
      .from('qc_inspections')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(record: Omit<QCInspectionDB, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('qc_inspections')
      .insert([record])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: number, record: Partial<QCInspectionDB>) {
    const { data, error } = await supabase
      .from('qc_inspections')
      .update(record)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number) {
    const { error } = await supabase
      .from('qc_inspections')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  },

  async getByStatus(status: string) {
    const { data, error } = await supabase
      .from('qc_inspections')
      .select('*')
      .eq('status', status)
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getByDateRange(startDate: string, endDate: string) {
    const { data, error } = await supabase
      .from('qc_inspections')
      .select('*')
      .gte('date', startDate)
      .lte('date', endDate)
      .order('date', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

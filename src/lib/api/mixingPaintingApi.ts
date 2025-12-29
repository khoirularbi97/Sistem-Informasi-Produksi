import { supabase, MixingPaintingDB } from '../supabase';

export const mixingPaintingService = {
  async getAll() {
    const { data, error } = await supabase
      .from('mixing_painting')
      .select('*')
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number) {
    const { data, error } = await supabase
      .from('mixing_painting')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(record: Omit<MixingPaintingDB, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('mixing_painting')
      .insert([record])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: number, record: Partial<MixingPaintingDB>) {
    const { data, error } = await supabase
      .from('mixing_painting')
      .update(record)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number) {
    const { error } = await supabase
      .from('mixing_painting')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  },

  async getByDateRange(startDate: string, endDate: string) {
    const { data, error } = await supabase
      .from('mixing_painting')
      .select('*')
      .gte('tanggal', startDate)
      .lte('tanggal', endDate)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getByColor(warna: string) {
    const { data, error } = await supabase
      .from('mixing_painting')
      .select('*')
      .eq('warna', warna)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

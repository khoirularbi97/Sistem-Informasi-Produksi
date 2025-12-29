import { supabase, DepartemenDB } from '../supabase';

export const departemenService = {
  // Get all departemen
  async getAll(): Promise<DepartemenDB[]> {
    const { data, error } = await supabase
      .from('departemen')
      .select('*')
      .order('nama_departemen', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get departemen by ID
  async getById(id: number): Promise<DepartemenDB | null> {
    const { data, error } = await supabase
      .from('departemen')
      .select('*')
      .eq('id_departemen', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Create new departemen
  async create(departemen: Omit<DepartemenDB, 'id_departemen' | 'created_at' | 'updated_at'>): Promise<DepartemenDB> {
    const { data, error } = await supabase
      .from('departemen')
      .insert([departemen])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update departemen
  async update(id: number, departemen: Partial<DepartemenDB>): Promise<DepartemenDB> {
    const { data, error } = await supabase
      .from('departemen')
      .update(departemen)
      .eq('id_departemen', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete departemen
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('departemen')
      .delete()
      .eq('id_departemen', id);
    
    if (error) throw error;
  }
};

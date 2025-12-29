import { supabase, JabatanDB } from '../supabase';

export const jabatanService = {
  // Get all jabatan
  async getAll(): Promise<JabatanDB[]> {
    const { data, error } = await supabase
      .from('jabatan')
      .select('*')
      .order('nama_jabatan', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get jabatan by ID
  async getById(id: number): Promise<JabatanDB | null> {
    const { data, error } = await supabase
      .from('jabatan')
      .select('*')
      .eq('id_jabatan', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Create new jabatan
  async create(jabatan: Omit<JabatanDB, 'id_jabatan' | 'created_at' | 'updated_at'>): Promise<JabatanDB> {
    const { data, error } = await supabase
      .from('jabatan')
      .insert([jabatan])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update jabatan
  async update(id: number, jabatan: Partial<JabatanDB>): Promise<JabatanDB> {
    const { data, error } = await supabase
      .from('jabatan')
      .update(jabatan)
      .eq('id_jabatan', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete jabatan
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('jabatan')
      .delete()
      .eq('id_jabatan', id);
    
    if (error) throw error;
  }
};

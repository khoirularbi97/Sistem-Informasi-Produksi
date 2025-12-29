import { supabase, PartsDB } from '../supabase';

export const partsService = {
  // Get all parts
  async getAll(): Promise<PartsDB[]> {
    const { data, error } = await supabase
      .from('parts')
      .select('*')
      .order('nama_part', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get part by ID
  async getById(id: number): Promise<PartsDB | null> {
    const { data, error } = await supabase
      .from('parts')
      .select('*')
      .eq('id_part', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get part by no_part
  async getByNoPart(noPart: string): Promise<PartsDB[]> {
    const { data, error } = await supabase
      .from('parts')
      .select('*')
      .eq('no_part', noPart);
    
    if (error) throw error;
    return data || [];
  },

  // Search parts by name
  async searchByName(name: string): Promise<PartsDB[]> {
    const { data, error } = await supabase
      .from('parts')
      .select('*')
      .ilike('nama_part', `%${name}%`)
      .order('nama_part', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Create new part
  async create(part: Omit<PartsDB, 'id_part' | 'created_at' | 'updated_at'>): Promise<PartsDB> {
    const { data, error } = await supabase
      .from('parts')
      .insert([part])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update part
  async update(id: number, part: Partial<PartsDB>): Promise<PartsDB> {
    const { data, error } = await supabase
      .from('parts')
      .update(part)
      .eq('id_part', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete part
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('parts')
      .delete()
      .eq('id_part', id);
    
    if (error) throw error;
  }
};

import { supabase, WarnaDB } from '../supabase';

export const warnaService = {
  // Get all warna
  async getAll(): Promise<WarnaDB[]> {
    const { data, error } = await supabase
      .from('warna')
      .select('*')
      .order('nama_warna', { ascending: true });
    
    if (error) throw error;
    return data || [];
  },

  // Get warna by ID
  async getById(id: number): Promise<WarnaDB | null> {
    const { data, error } = await supabase
      .from('warna')
      .select('*')
      .eq('id_warna', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  // Get warna by kode
  async getByKode(kode: string): Promise<WarnaDB[]> {
    const { data, error } = await supabase
      .from('warna')
      .select('*')
      .eq('kode_warna', kode);
    
    if (error) throw error;
    return data || [];
  },

  // Create new warna
  async create(warna: Omit<WarnaDB, 'id_warna' | 'created_at' | 'updated_at'>): Promise<WarnaDB> {
    const { data, error } = await supabase
      .from('warna')
      .insert([warna])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Update warna
  async update(id: number, warna: Partial<WarnaDB>): Promise<WarnaDB> {
    const { data, error } = await supabase
      .from('warna')
      .update(warna)
      .eq('id_warna', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  // Delete warna
  async delete(id: number): Promise<void> {
    const { error } = await supabase
      .from('warna')
      .delete()
      .eq('id_warna', id);
    
    if (error) throw error;
  }
};

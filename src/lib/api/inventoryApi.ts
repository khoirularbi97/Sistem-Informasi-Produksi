import { supabase, MaterialDB, FinishedProductDB } from '../supabase';

export const materialService = {
  async getAll() {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number) {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(record: Omit<MaterialDB, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('materials')
      .insert([record])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: number, record: Partial<MaterialDB>) {
    const { data, error } = await supabase
      .from('materials')
      .update(record)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number) {
    const { error } = await supabase
      .from('materials')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  },

  async getLowStock() {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .filter('stock', 'lt', 'min_stock');
    
    if (error) throw error;
    return data;
  },

  async getByCategory(category: string) {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('category', category)
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  }
};

export const finishedProductService = {
  async getAll() {
    const { data, error } = await supabase
      .from('finished_products')
      .select('*')
      .order('name', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number) {
    const { data, error } = await supabase
      .from('finished_products')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(record: Omit<FinishedProductDB, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('finished_products')
      .insert([record])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: number, record: Partial<FinishedProductDB>) {
    const { data, error } = await supabase
      .from('finished_products')
      .update(record)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number) {
    const { error } = await supabase
      .from('finished_products')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  }
};

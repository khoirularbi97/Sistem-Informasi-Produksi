import { supabase, ProductionOrderDB } from '../supabase';

export const productionOrderService = {
  async getAll() {
    const { data, error } = await supabase
      .from('production_orders')
      .select('*')
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number) {
    const { data, error } = await supabase
      .from('production_orders')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(record: Omit<ProductionOrderDB, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('production_orders')
      .insert([record])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: number, record: Partial<ProductionOrderDB>) {
    const { data, error } = await supabase
      .from('production_orders')
      .update(record)
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number) {
    const { error } = await supabase
      .from('production_orders')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return true;
  },

  async getByStatus(status: string) {
    const { data, error } = await supabase
      .from('production_orders')
      .select('*')
      .eq('status', status)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getByCustomer(customer: string) {
    const { data, error } = await supabase
      .from('production_orders')
      .select('*')
      .eq('customer', customer)
      .order('tanggal', { ascending: false });
    
    if (error) throw error;
    return data;
  }
};

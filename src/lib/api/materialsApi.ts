import { supabase, MaterialDB } from '../supabase';

export const materialsService = {
  // Get all materials
  async getAll() {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .order('nama_material', { ascending: true });

    if (error) throw error;
    return data as MaterialDB[];
  },

  // Get material by ID
  async getById(id: number) {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('id_material', id)
      .single();

    if (error) throw error;
    return data as MaterialDB;
  },

  // Get materials by category
  async getByCategory(kategori: 'Cat' | 'Thinner' | 'Material Dasar') {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .eq('kategori', kategori)
      .order('nama_material', { ascending: true });

    if (error) throw error;
    return data as MaterialDB[];
  },

  // Get materials with low stock (below minimum)
  async getLowStock() {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .filter('stok', 'lt', 'min_stok')
      .order('stok', { ascending: true });

    if (error) throw error;
    return data as MaterialDB[];
  },

  // Get materials by supplier
  async getBySupplier(supplier: string) {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .ilike('supplier', `%${supplier}%`)
      .order('nama_material', { ascending: true });

    if (error) throw error;
    return data as MaterialDB[];
  },

  // Search materials by name
  async searchByName(searchTerm: string) {
    const { data, error } = await supabase
      .from('materials')
      .select('*')
      .ilike('nama_material', `%${searchTerm}%`)
      .order('nama_material', { ascending: true });

    if (error) throw error;
    return data as MaterialDB[];
  },

  // Create new material
  async create(material: Omit<MaterialDB, 'id_material' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('materials')
      .insert([material])
      .select()
      .single();

    if (error) throw error;
    return data as MaterialDB;
  },

  // Update material
  async update(id: number, material: Partial<MaterialDB>) {
    const { data, error } = await supabase
      .from('materials')
      .update(material)
      .eq('id_material', id)
      .select()
      .single();

    if (error) throw error;
    return data as MaterialDB;
  },

  // Delete material
  async delete(id: number) {
    const { error } = await supabase
      .from('materials')
      .delete()
      .eq('id_material', id);

    if (error) throw error;
  },

  // Update stock (using database function for validation)
  async updateStock(id: number, jumlah: number, tipe: 'in' | 'out') {
    const { data, error } = await supabase
      .rpc('update_material_stock', {
        p_id_material: id,
        p_jumlah: jumlah,
        p_tipe: tipe
      });

    if (error) throw error;
    return data;
  },

  // Restock material (convenience method)
  async restock(id: number, jumlah: number) {
    // Update stock
    await this.updateStock(id, jumlah, 'in');
    
    // Update last_restock date
    const { data, error } = await supabase
      .from('materials')
      .update({ last_restock: new Date().toISOString().split('T')[0] })
      .eq('id_material', id)
      .select()
      .single();

    if (error) throw error;
    return data as MaterialDB;
  },

  // Get stock statistics
  async getStockStats() {
    const { data, error } = await supabase
      .from('v_materials_stock_status')
      .select('*');

    if (error) throw error;
    return data;
  },

  // Get total value of inventory
  async getTotalInventoryValue() {
    const { data, error } = await supabase
      .from('materials')
      .select('stok, harga_per_unit');

    if (error) throw error;
    
    const total = data.reduce((sum, item) => {
      return sum + (item.stok * (item.harga_per_unit || 0));
    }, 0);

    return total;
  },

  // Get category summary
  async getCategorySummary() {
    const { data, error } = await supabase
      .from('materials')
      .select('kategori, stok, harga_per_unit');

    if (error) throw error;

    const summary = data.reduce((acc: any, item) => {
      const kategori = item.kategori;
      if (!acc[kategori]) {
        acc[kategori] = { count: 0, totalStok: 0, totalValue: 0 };
      }
      acc[kategori].count++;
      acc[kategori].totalStok += item.stok;
      acc[kategori].totalValue += item.stok * (item.harga_per_unit || 0);
      return acc;
    }, {});

    return summary;
  }
};

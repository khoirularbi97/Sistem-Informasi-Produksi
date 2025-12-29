import { supabase, FinishedProductDB } from '../supabase';

export const finishedProductsService = {
  // Get all finished products with color relation
  async getAll() {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .order('nama_produk', { ascending: true });

    if (error) throw error;
    return data as FinishedProductDB[];
  },

  // Get finished product by ID
  async getById(id: number) {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .eq('id_product', id)
      .single();

    if (error) throw error;
    return data as FinishedProductDB;
  },

  // Get products by color
  async getByColor(idWarna: number) {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .eq('id_warna', idWarna)
      .order('nama_produk', { ascending: true });

    if (error) throw error;
    return data as FinishedProductDB[];
  },

  // Get products by location
  async getByLocation(lokasi: string) {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .ilike('lokasi_gudang', `%${lokasi}%`)
      .order('nama_produk', { ascending: true });

    if (error) throw error;
    return data as FinishedProductDB[];
  },

  // Search products by name
  async searchByName(searchTerm: string) {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .ilike('nama_produk', `%${searchTerm}%`)
      .order('nama_produk', { ascending: true });

    if (error) throw error;
    return data as FinishedProductDB[];
  },

  // Get products with low stock (below threshold)
  async getLowStock(threshold: number = 1000) {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .lt('stok', threshold)
      .order('stok', { ascending: true });

    if (error) throw error;
    return data as FinishedProductDB[];
  },

  // Get recently produced products
  async getRecentlyProduced(days: number = 7) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    const dateStr = date.toISOString().split('T')[0];

    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .gte('last_produced', dateStr)
      .order('last_produced', { ascending: false });

    if (error) throw error;
    return data as FinishedProductDB[];
  },

  // Create new finished product
  async create(product: Omit<FinishedProductDB, 'id_product' | 'created_at' | 'updated_at' | 'warna'>) {
    const { data, error } = await supabase
      .from('finished_products')
      .insert([product])
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .single();

    if (error) throw error;
    return data as FinishedProductDB;
  },

  // Update finished product
  async update(id: number, product: Partial<Omit<FinishedProductDB, 'warna'>>) {
    const { data, error } = await supabase
      .from('finished_products')
      .update(product)
      .eq('id_product', id)
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .single();

    if (error) throw error;
    return data as FinishedProductDB;
  },

  // Delete finished product
  async delete(id: number) {
    const { error } = await supabase
      .from('finished_products')
      .delete()
      .eq('id_product', id);

    if (error) throw error;
  },

  // Update stock (using database function for validation)
  async updateStock(id: number, jumlah: number, tipe: 'in' | 'out') {
    const { data, error } = await supabase
      .rpc('update_product_stock', {
        p_id_product: id,
        p_jumlah: jumlah,
        p_tipe: tipe
      });

    if (error) throw error;
    return data;
  },

  // Add production (convenience method)
  async addProduction(id: number, jumlah: number) {
    await this.updateStock(id, jumlah, 'in');
    
    // The database function already updates last_produced
    const updated = await this.getById(id);
    return updated;
  },

  // Ship products (convenience method)
  async shipProducts(id: number, jumlah: number) {
    await this.updateStock(id, jumlah, 'out');
    const updated = await this.getById(id);
    return updated;
  },

  // Get total stock count
  async getTotalStock() {
    const { data, error } = await supabase
      .from('finished_products')
      .select('stok');

    if (error) throw error;
    
    const total = data.reduce((sum, item) => sum + item.stok, 0);
    return total;
  },

  // Get total inventory value
  async getTotalInventoryValue() {
    const { data, error } = await supabase
      .from('finished_products')
      .select('stok, harga_jual');

    if (error) throw error;
    
    const total = data.reduce((sum, item) => {
      return sum + (item.stok * (item.harga_jual || 0));
    }, 0);

    return total;
  },

  // Get stock by location summary
  async getLocationSummary() {
    const { data, error } = await supabase
      .from('finished_products')
      .select('lokasi_gudang, stok, harga_jual');

    if (error) throw error;

    const summary = data.reduce((acc: any, item) => {
      const lokasi = item.lokasi_gudang || 'Unknown';
      if (!acc[lokasi]) {
        acc[lokasi] = { count: 0, totalStok: 0, totalValue: 0 };
      }
      acc[lokasi].count++;
      acc[lokasi].totalStok += item.stok;
      acc[lokasi].totalValue += item.stok * (item.harga_jual || 0);
      return acc;
    }, {});

    return summary;
  },

  // Get top products by stock
  async getTopProducts(limit: number = 10) {
    const { data, error } = await supabase
      .from('finished_products')
      .select(`
        *,
        warna:id_warna (
          id_warna,
          nama_warna,
          kode_warna
        )
      `)
      .order('stok', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data as FinishedProductDB[];
  }
};

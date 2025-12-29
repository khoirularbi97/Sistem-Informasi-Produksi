import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Plus, Package, AlertCircle, TrendingDown, TrendingUp, Box, Warehouse, Layers, BarChart3, Pencil, Trash2 } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MaterialDB, FinishedProductDB, WarnaDB } from '../../lib/supabase';
import { materialsService } from '../../lib/api/materialsApi';
import { finishedProductsService } from '../../lib/api/finishedProductsApi';
import { warnaService } from '../../lib/api/warnaApi';
import { toast } from 'sonner';

interface MaterialFormData {
  nama_material: string;
  kategori: 'Cat' | 'Thinner' | 'Material Dasar';
  stok: number;
  satuan: string;
  min_stok: number;
  max_stok: number;
  supplier?: string;
  harga_per_unit?: number;
}

interface ProductFormData {
  nama_produk: string;
  id_warna?: number;
  stok: number;
  satuan: string;
  lokasi_gudang?: string;
}

export function Inventory() {
  const [materials, setMaterials] = useState<MaterialDB[]>([]);
  const [finishedProducts, setFinishedProducts] = useState<FinishedProductDB[]>([]);
  const [warnaList, setWarnaList] = useState<WarnaDB[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogType, setDialogType] = useState<'material' | 'product'>('material');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [materialFormData, setMaterialFormData] = useState<MaterialFormData>({
    nama_material: '',
    kategori: 'Cat',
    stok: 0,
    satuan: 'Liter',
    min_stok: 0,
    max_stok: 0,
    supplier: '',
    harga_per_unit: 0,
  });
  const [productFormData, setProductFormData] = useState<ProductFormData>({
    nama_produk: '',
    id_warna: undefined,
    stok: 0,
    satuan: 'pcs',
    lokasi_gudang: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [materialsData, productsData, warnaData] = await Promise.all([
        materialsService.getAll(),
        finishedProductsService.getAll(),
        warnaService.getAll(),
      ]);
      setMaterials(materialsData);
      setFinishedProducts(productsData);
      setWarnaList(warnaData);
    } catch (error: any) {
      console.error('Error loading data:', error);
      toast.error('Gagal memuat data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveMaterial = async () => {
    try {
      if (editingId) {
        await materialsService.update(editingId, materialFormData);
        toast.success('Material berhasil diupdate');
      } else {
        await materialsService.create(materialFormData);
        toast.success('Material berhasil ditambahkan');
      }
      await loadData();
      handleCloseDialog();
    } catch (error: any) {
      console.error('Error saving material:', error);
      toast.error('Gagal menyimpan material: ' + error.message);
    }
  };

  const handleSaveProduct = async () => {
    try {
      if (editingId) {
        await finishedProductsService.update(editingId, productFormData);
        toast.success('Produk berhasil diupdate');
      } else {
        await finishedProductsService.create(productFormData);
        toast.success('Produk berhasil ditambahkan');
      }
      await loadData();
      handleCloseDialog();
    } catch (error: any) {
      console.error('Error saving product:', error);
      toast.error('Gagal menyimpan produk: ' + error.message);
    }
  };

  const handleDeleteMaterial = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus material ini?')) return;
    try {
      await materialsService.delete(id);
      toast.success('Material berhasil dihapus');
      await loadData();
    } catch (error: any) {
      console.error('Error deleting material:', error);
      toast.error('Gagal menghapus material: ' + error.message);
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;
    try {
      await finishedProductsService.delete(id);
      toast.success('Produk berhasil dihapus');
      await loadData();
    } catch (error: any) {
      console.error('Error deleting product:', error);
      toast.error('Gagal menghapus produk: ' + error.message);
    }
  };

  const handleEditMaterial = (material: MaterialDB) => {
    setEditingId(material.id_material!);
    setMaterialFormData({
      nama_material: material.nama_material,
      kategori: material.kategori,
      stok: material.stok,
      satuan: material.satuan,
      min_stok: material.min_stok,
      max_stok: material.max_stok,
      supplier: material.supplier,
      harga_per_unit: material.harga_per_unit,
    });
    setDialogType('material');
    setIsDialogOpen(true);
  };

  const handleEditProduct = (product: FinishedProductDB) => {
    setEditingId(product.id_product!);
    setProductFormData({
      nama_produk: product.nama_produk,
      id_warna: product.id_warna,
      stok: product.stok,
      satuan: product.satuan,
      lokasi_gudang: product.lokasi_gudang,
    });
    setDialogType('product');
    setIsDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingId(null);
    setMaterialFormData({
      nama_material: '',
      kategori: 'Cat',
      stok: 0,
      satuan: 'Liter',
      min_stok: 0,
      max_stok: 0,
      supplier: '',
      harga_per_unit: 0,
    });
    setProductFormData({
      nama_produk: '',
      id_warna: undefined,
      stok: 0,
      satuan: 'pcs',
      lokasi_gudang: '',
    });
  };

  const openDialog = (type: 'material' | 'product') => {
    setDialogType(type);
    setEditingId(null);
    setIsDialogOpen(true);
  };

  const getStockStatus = (current: number, min: number) => {
    const percentage = (current / min) * 100;
    if (percentage <= 100) return { status: 'Kritis', color: 'bg-red-500' };
    if (percentage <= 150) return { status: 'Rendah', color: 'bg-yellow-500' };
    return { status: 'Normal', color: 'bg-green-500' };
  };

  // Chart data calculations
  const categoryData = [
    { name: 'Cat', value: materials.filter(m => m.kategori === 'Cat').length, color: '#3b82f6' },
    { name: 'Thinner', value: materials.filter(m => m.kategori === 'Thinner').length, color: '#8b5cf6' },
    { name: 'Material Dasar', value: materials.filter(m => m.kategori === 'Material Dasar').length, color: '#10b981' },
  ];

  const stockLevelData = materials.map(m => ({
    name: m.nama_material.length > 15 ? m.nama_material.substring(0, 15) + '...' : m.nama_material,
    current: m.stok,
    minimum: m.min_stok,
    percentage: Math.round((m.stok / m.min_stok) * 100),
  }));

  const supplierData = materials.reduce((acc, m) => {
    const supplier = m.supplier || 'Unknown';
    const existing = acc.find(item => item.name === supplier);
    if (existing) {
      existing.items++;
    } else {
      acc.push({ name: supplier, items: 1 });
    }
    return acc;
  }, [] as { name: string; items: number }[]);

  const productStockData = finishedProducts.map(p => ({
    name: p.nama_produk.length > 15 ? p.nama_produk.substring(0, 15) + '...' : p.nama_produk,
    stock: p.stok,
  })).sort((a, b) => b.stock - a.stock);

  const restockTimelineData = materials
    .filter(m => m.last_restock)
    .map(m => ({
      date: new Date(m.last_restock!).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
      items: 1,
    })).reduce((acc, item) => {
      const existing = acc.find(d => d.date === item.date);
      if (existing) {
        existing.items++;
      } else {
        acc.push(item);
      }
      return acc;
    }, [] as { date: string; items: number }[]).sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateA.getTime() - dateB.getTime();
    });

  const totalMaterialValue = materials.reduce((sum, m) => sum + m.stok, 0);
  const totalProducts = finishedProducts.reduce((sum, p) => sum + p.stok, 0);
  const alertCount = materials.filter(m => m.stok < m.min_stok).length;
  const alertPercentage = Math.round((alertCount / (materials.length || 1)) * 100);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-muted-foreground">Memuat data inventory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Inventory Management</h1>
          <p className="text-muted-foreground">
            Kelola stok material dan produk jadi
          </p>
        </div>
        <Warehouse className="h-10 w-10 text-blue-600 opacity-20" />
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Material</CardTitle>
            <Box className="h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{materials.length} Items</div>
            <p className="text-xs text-muted-foreground mt-1">
              {totalMaterialValue.toLocaleString()} unit total
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" style={{ width: '85%' }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Produk Jadi</CardTitle>
            <Package className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {totalProducts.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {finishedProducts.length} jenis produk
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full animate-pulse" style={{ width: '92%' }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Alert</CardTitle>
            <AlertCircle className="h-5 w-5 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {alertCount}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {alertPercentage}% material kritis
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full" style={{ width: `${alertPercentage}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Kategori</CardTitle>
            <Layers className="h-5 w-5 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {categoryData.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Kategori material
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-purple-500 to-purple-600 rounded-full" style={{ width: '100%' }}></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chart Visualizations */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              Level Stok Material
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stockLevelData}>
                <defs>
                  <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.4}/>
                  </linearGradient>
                  <linearGradient id="colorMinimum" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="current" fill="url(#colorCurrent)" name="Stok Saat Ini" radius={[8, 8, 0, 0]} />
                <Bar dataKey="minimum" fill="url(#colorMinimum)" name="Min Stock" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-purple-600" />
              Distribusi Kategori
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={(entry) => `${entry.name}: ${entry.value}`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-green-600" />
              Stok Produk Jadi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productStockData} layout="vertical">
                <defs>
                  <linearGradient id="colorProduct" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" />
                <YAxis dataKey="name" type="category" width={120} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Bar dataKey="stock" fill="url(#colorProduct)" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              Timeline Restock
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={restockTimelineData}>
                <defs>
                  <linearGradient id="colorRestock" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="items" stroke="#f59e0b" fillOpacity={1} fill="url(#colorRestock)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Supplier Distribution */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Warehouse className="h-5 w-5 text-cyan-600" />
            Distribusi Supplier
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {supplierData.map((supplier, index) => {
              const percentage = Math.round((supplier.items / materials.length) * 100);
              const colors = ['from-cyan-500 to-blue-500', 'from-purple-500 to-pink-500', 'from-green-500 to-emerald-500'];
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{supplier.name}</span>
                    <span className="text-sm text-muted-foreground">{supplier.items} items ({percentage}%)</span>
                  </div>
                  <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-gradient-to-r ${colors[index % colors.length]} rounded-full transition-all duration-500`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="materials" className="space-y-4">
        <TabsList>
          <TabsTrigger value="materials">Material / Bahan Baku</TabsTrigger>
          <TabsTrigger value="products">Produk Jadi</TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => openDialog('material')}>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Material
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Daftar Material</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Material</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Stok Tersedia</TableHead>
                    <TableHead>Min/Max Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Supplier</TableHead>
                    <TableHead>Last Restock</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {materials.map((material, idx) => {
                    const stockStatus = getStockStatus(material.stok, material.min_stok);
                    const stockPercentage = Math.round((material.stok / material.max_stok) * 100);
                    return (
                      <TableRow key={material.id_material} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs font-bold">
                              {(idx + 1)}
                            </div>
                            {material.nama_material}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="font-normal">
                            {material.kategori}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {material.stok < material.min_stok ? (
                              <TrendingDown className="h-4 w-4 text-red-500" />
                            ) : (
                              <TrendingUp className="h-4 w-4 text-green-500" />
                            )}
                            <span className="font-semibold">{material.stok.toLocaleString()}</span> {material.satuan}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="text-xs text-muted-foreground">
                              {material.min_stok} / {material.max_stok} {material.satuan}
                            </div>
                            <div className="h-1.5 w-24 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full transition-all ${stockPercentage < 30 ? 'bg-red-500' : stockPercentage < 60 ? 'bg-yellow-500' : 'bg-green-500'}`}
                                style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                              ></div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={stockStatus.color}>
                            {stockStatus.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{material.supplier || '-'}</TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {material.last_restock ? new Date(material.last_restock).toLocaleDateString('id-ID') : '-'}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditMaterial(material)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteMaterial(material.id_material!)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => openDialog('product')}>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Produk
            </Button>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Daftar Produk Jadi</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama Produk</TableHead>
                    <TableHead>Warna</TableHead>
                    <TableHead>Stok</TableHead>
                    <TableHead>Lokasi</TableHead>
                    <TableHead>Terakhir Produksi</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {finishedProducts.map((product, idx) => {
                    const colors = ['from-red-500 to-pink-500', 'from-blue-500 to-cyan-500', 'from-green-500 to-emerald-500', 'from-purple-500 to-pink-500', 'from-orange-500 to-yellow-500'];
                    return (
                      <TableRow key={product.id_product} className="hover:bg-muted/50 transition-colors">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${colors[idx % colors.length]} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                              {product.nama_produk.charAt(0)}
                            </div>
                            {product.nama_produk}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-3 w-3 rounded-full border-2 border-white shadow-sm bg-gray-400"></div>
                            <span>{product.warna?.nama_warna || '-'}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold text-green-600">{product.stok.toLocaleString()}</span> {product.satuan}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="gap-1">
                            <Warehouse className="h-3 w-3" />
                            {product.lokasi_gudang || '-'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            {product.last_produced ? new Date(product.last_produced).toLocaleDateString('id-ID') : '-'}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex gap-2 justify-end">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditProduct(product)}
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDeleteProduct(product.id_product!)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={handleCloseDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editingId 
                ? (dialogType === 'material' ? 'Edit Material' : 'Edit Produk Jadi')
                : (dialogType === 'material' ? 'Tambah Material Baru' : 'Tambah Produk Jadi')
              }
            </DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            {dialogType === 'material' ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="materialName">Nama Material</Label>
                    <Input 
                      id="materialName" 
                      placeholder="Nama material"
                      value={materialFormData.nama_material}
                      onChange={(e) => setMaterialFormData({...materialFormData, nama_material: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Kategori</Label>
                    <Select
                      value={materialFormData.kategori}
                      onValueChange={(value) => setMaterialFormData({...materialFormData, kategori: value as any})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih kategori" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Cat">Cat</SelectItem>
                        <SelectItem value="Thinner">Thinner</SelectItem>
                        <SelectItem value="Material Dasar">Material Dasar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stok</Label>
                    <Input 
                      id="stock" 
                      type="number" 
                      placeholder="0"
                      value={materialFormData.stok}
                      onChange={(e) => setMaterialFormData({...materialFormData, stok: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minStock">Min Stock</Label>
                    <Input 
                      id="minStock" 
                      type="number" 
                      placeholder="0"
                      value={materialFormData.min_stok}
                      onChange={(e) => setMaterialFormData({...materialFormData, min_stok: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxStock">Max Stock</Label>
                    <Input 
                      id="maxStock" 
                      type="number" 
                      placeholder="0"
                      value={materialFormData.max_stok}
                      onChange={(e) => setMaterialFormData({...materialFormData, max_stok: Number(e.target.value)})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unit">Satuan</Label>
                    <Input 
                      id="unit" 
                      placeholder="Liter/Kg"
                      value={materialFormData.satuan}
                      onChange={(e) => setMaterialFormData({...materialFormData, satuan: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supplier">Supplier</Label>
                    <Input 
                      id="supplier" 
                      placeholder="Nama supplier"
                      value={materialFormData.supplier}
                      onChange={(e) => setMaterialFormData({...materialFormData, supplier: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="harga">Harga Per Unit</Label>
                  <Input 
                    id="harga" 
                    type="number" 
                    placeholder="0"
                    value={materialFormData.harga_per_unit}
                    onChange={(e) => setMaterialFormData({...materialFormData, harga_per_unit: Number(e.target.value)})}
                  />
                </div>
              </>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="productName">Nama Produk</Label>
                    <Input 
                      id="productName" 
                      placeholder="Nama produk"
                      value={productFormData.nama_produk}
                      onChange={(e) => setProductFormData({...productFormData, nama_produk: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Warna</Label>
                    <Select
                      value={productFormData.id_warna?.toString()}
                      onValueChange={(value) => setProductFormData({...productFormData, id_warna: Number(value)})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih warna" />
                      </SelectTrigger>
                      <SelectContent>
                        {warnaList.map((warna) => (
                          <SelectItem key={warna.id_warna} value={warna.id_warna!.toString()}>
                            {warna.nama_warna} ({warna.kode_warna})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stockProduct">Stok</Label>
                    <Input 
                      id="stockProduct" 
                      type="number" 
                      placeholder="0"
                      value={productFormData.stok}
                      onChange={(e) => setProductFormData({...productFormData, stok: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="satuan">Satuan</Label>
                    <Input 
                      id="satuan" 
                      placeholder="pcs"
                      value={productFormData.satuan}
                      onChange={(e) => setProductFormData({...productFormData, satuan: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Lokasi</Label>
                    <Input 
                      id="location" 
                      placeholder="Gudang A - Rak 1"
                      value={productFormData.lokasi_gudang}
                      onChange={(e) => setProductFormData({...productFormData, lokasi_gudang: e.target.value})}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={handleCloseDialog}>
              Batal
            </Button>
            <Button onClick={dialogType === 'material' ? handleSaveMaterial : handleSaveProduct}>
              Simpan
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}                                                                                                                   
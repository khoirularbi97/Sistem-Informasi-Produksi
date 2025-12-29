import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Plus, Eye, Package, Clock, CheckCircle, AlertCircle, TrendingUp, Loader2, Edit, Trash2 } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { productionOrderService } from '../../lib/api/productionOrderApi';
import { ProductionOrderDB } from '../../lib/supabase';
import { toast } from 'sonner';

interface ProductionOrder {
  id: string;
  orderNo: string;
  customer: string;
  product: string;
  quantity: number;
  color: string;
  status: 'Menunggu' | 'Proses' | 'QC' | 'Selesai';
  startDate: string;
  deadline: string;
  progress: number;
}

// Form data interface matching database schema
interface FormData {
  order_no: string;
  tanggal: string;
  customer: string;
  produk: string;
  qty: number;
  progress: number;
  status: 'Menunggu' | 'Proses' | 'QC' | 'Selesai';
  estimasi_selesai: string;
  keterangan: string;
}

export function ProductionOrders() {
  // Database data state
  const [dbData, setDbData] = useState<ProductionOrderDB[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<ProductionOrderDB | null>(null);
  const [formData, setFormData] = useState<FormData>({
    order_no: '',
    tanggal: '',
    customer: '',
    produk: '',
    qty: 0,
    progress: 0,
    status: 'Menunggu',
    estimasi_selesai: '',
    keterangan: ''
  });

  // Load data from database
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await productionOrderService.getAll();
      setDbData(result || []);
      toast.success('Data berhasil dimuat');
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('Gagal memuat data dari database');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingItem) {
        // Update existing record
        await productionOrderService.update(editingItem.id!, formData);
        toast.success('Data berhasil diupdate!');
      } else {
        // Create new record
        await productionOrderService.create(formData);
        toast.success('Data berhasil ditambahkan!');
      }
      
      // Reload data and close dialog
      await loadData();
      handleCloseDialog();
    } catch (error: any) {
      console.error('Error saving data:', error);
      toast.error(error.message || 'Gagal menyimpan data');
    }
  };

  const handleEdit = (item: ProductionOrderDB) => {
    setEditingItem(item);
    setFormData({
      order_no: item.order_no,
      tanggal: item.tanggal,
      customer: item.customer,
      produk: item.produk,
      qty: item.qty,
      progress: item.progress,
      status: item.status,
      estimasi_selesai: item.estimasi_selesai,
      keterangan: item.keterangan || ''
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return;
    
    try {
      await productionOrderService.delete(id);
      toast.success('Data berhasil dihapus!');
      await loadData();
    } catch (error: any) {
      console.error('Error deleting data:', error);
      toast.error(error.message || 'Gagal menghapus data');
    }
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setEditingItem(null);
    setFormData({
      order_no: '',
      tanggal: '',
      customer: '',
      produk: '',
      qty: 0,
      progress: 0,
      status: 'Menunggu',
      estimasi_selesai: '',
      keterangan: ''
    });
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      order_no: '',
      tanggal: new Date().toISOString().split('T')[0],
      customer: '',
      produk: '',
      qty: 0,
      progress: 0,
      status: 'Menunggu',
      estimasi_selesai: '',
      keterangan: ''
    });
    setIsDialogOpen(true);
  };

  const getStatusColor = (status: ProductionOrder['status']) => {
    switch (status) {
      case 'Menunggu':
        return 'bg-gray-500';
      case 'Proses':
        return 'bg-blue-500';
      case 'QC':
        return 'bg-yellow-500';
      case 'Selesai':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  // Data untuk summary cards - menggunakan dbData
  const totalOrders = dbData.length;
  const totalQuantity = dbData.reduce((sum, o) => sum + o.qty, 0);
  const completedOrders = dbData.filter(o => o.status === 'Selesai').length;
  const inProgressOrders = dbData.filter(o => o.status === 'Proses').length;
  const avgProgress = dbData.length > 0 ? dbData.reduce((sum, o) => sum + o.progress, 0) / dbData.length : 0;

  // Data untuk charts - menggunakan dbData
  const statusData = [
    { status: 'Menunggu', count: dbData.filter(o => o.status === 'Menunggu').length, color: '#6b7280' },
    { status: 'Proses', count: dbData.filter(o => o.status === 'Proses').length, color: '#3b82f6' },
    { status: 'QC', count: dbData.filter(o => o.status === 'QC').length, color: '#f59e0b' },
    { status: 'Selesai', count: dbData.filter(o => o.status === 'Selesai').length, color: '#10b981' },
  ];

  const customerData = dbData.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.customer === curr.customer);
    if (existing) {
      existing.orders += 1;
      existing.quantity += curr.qty;
    } else {
      acc.push({ customer: curr.customer.replace('PT ', ''), orders: 1, quantity: curr.qty });
    }
    return acc;
  }, []);

  const progressData = dbData.map(o => ({
    order: o.order_no,
    progress: o.progress,
    status: o.status
  }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            Order Produksi
          </h1>
          <p className="text-muted-foreground mt-2">
            Kelola dan monitor order produksi painting sparepart body motor • Order Management
          </p>
        </div>
        <Button 
          onClick={handleOpenAdd}
          className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tambah Order
        </Button>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingItem ? 'Edit Order Produksi' : 'Tambah Order Produksi Baru'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="orderNo">No. Order</Label>
                  <Input 
                    id="orderNo" 
                    placeholder="PO-2024-XXX"
                    value={formData.order_no}
                    onChange={(e) => setFormData({ ...formData, order_no: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tanggal">Tanggal</Label>
                  <Input 
                    id="tanggal" 
                    type="date"
                    value={formData.tanggal}
                    onChange={(e) => setFormData({ ...formData, tanggal: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="customer">Customer</Label>
                  <Input 
                    id="customer" 
                    placeholder="Nama customer"
                    value={formData.customer}
                    onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="product">Produk</Label>
                  <Input 
                    id="product" 
                    placeholder="Nama produk"
                    value={formData.produk}
                    onChange={(e) => setFormData({ ...formData, produk: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="quantity">Jumlah (pcs)</Label>
                  <Input 
                    id="quantity" 
                    type="number" 
                    placeholder="0"
                    value={formData.qty}
                    onChange={(e) => setFormData({ ...formData, qty: parseInt(e.target.value) || 0 })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="progress">Progress (%)</Label>
                  <Input 
                    id="progress" 
                    type="number" 
                    placeholder="0"
                    min="0"
                    max="100"
                    value={formData.progress}
                    onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) || 0 })}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select 
                    value={formData.status}
                    onValueChange={(value: 'Menunggu' | 'Proses' | 'QC' | 'Selesai') => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Menunggu">Menunggu</SelectItem>
                      <SelectItem value="Proses">Proses</SelectItem>
                      <SelectItem value="QC">QC</SelectItem>
                      <SelectItem value="Selesai">Selesai</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deadline">Estimasi Selesai</Label>
                  <Input 
                    id="deadline" 
                    type="date"
                    value={formData.estimasi_selesai}
                    onChange={(e) => setFormData({ ...formData, estimasi_selesai: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="keterangan">Keterangan</Label>
                <Textarea 
                  id="keterangan" 
                  placeholder="Catatan tambahan (optional)..."
                  rows={3}
                  value={formData.keterangan}
                  onChange={(e) => setFormData({ ...formData, keterangan: e.target.value })}
                />
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={handleCloseDialog}>
                  Batal
                </Button>
                <Button type="submit">
                  {editingItem ? 'Update' : 'Simpan'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {totalQuantity.toLocaleString()} pcs total
            </p>
            <div className="mt-3 h-1 bg-gradient-to-r from-orange-500 to-pink-600 rounded-full" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressOrders}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Sedang dikerjakan
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-600 transition-all duration-500"
                style={{ width: `${(inProgressOrders / totalOrders) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedOrders}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Order selesai
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500"
                style={{ width: `${(completedOrders / totalOrders) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgProgress.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Rata-rata progress
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-600 transition-all duration-500"
                style={{ width: `${avgProgress}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Status Distribution */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-orange-500" />
              Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <defs>
                  <filter id="shadow4">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
                  </filter>
                </defs>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ status, count }) => count > 0 ? `${status}: ${count}` : ''}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="count"
                  paddingAngle={3}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} filter="url(#shadow4)" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Customer Distribution */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Package className="h-5 w-5 text-blue-500" />
              Orders by Customer
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={customerData}>
                <defs>
                  <linearGradient id="customerGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="customer" stroke="#6b7280" angle={-15} textAnchor="end" height={80} />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="orders" 
                  fill="url(#customerGradient)" 
                  name="Jumlah Order" 
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-purple-500" />
            Progress Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={progressData}>
              <defs>
                <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0.6}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="order" stroke="#6b7280" />
              <YAxis stroke="#6b7280" domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Legend />
              <Bar 
                dataKey="progress" 
                fill="url(#progressGradient)" 
                name="Progress (%)" 
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle>Daftar Order Produksi</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
              <span className="ml-2 text-muted-foreground">Memuat data...</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>No. Order</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Produk</TableHead>
                    <TableHead>Jumlah</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Deadline</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dbData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center text-muted-foreground h-32">
                        Belum ada data. Klik tombol "Tambah Order" untuk menambah data baru.
                      </TableCell>
                    </TableRow>
                  ) : (
                    dbData.map((order) => (
                      <TableRow key={order.id} className="hover:bg-orange-50 transition-colors">
                        <TableCell className="font-medium">{order.order_no}</TableCell>
                        <TableCell>{new Date(order.tanggal).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white text-xs font-bold">
                              {order.customer.charAt(0)}
                            </div>
                            <span className="font-medium">{order.customer}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">{order.produk}</span>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold">{order.qty.toLocaleString()}</span>
                          <span className="text-xs text-muted-foreground ml-1">pcs</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-600 transition-all duration-300"
                                style={{ width: `${order.progress}%` }}
                              />
                            </div>
                            <span className="text-sm font-semibold text-muted-foreground">
                              {order.progress}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-muted-foreground" />
                            <span className="text-sm">{new Date(order.estimasi_selesai).toLocaleDateString('id-ID')}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(order)}
                              className="hover:bg-blue-50"
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(order.id!)}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
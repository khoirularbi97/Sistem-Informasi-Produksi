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
import { Plus, Eye, Edit, ClipboardList, Calendar, Users, Package, BarChart3, Loader2, Trash2 } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { rencanaPaintingService } from '../../lib/api/rencanaPaintingApi';
import { partsService } from '../../lib/api/partsApi';
import { warnaService } from '../../lib/api/warnaApi';
import { karyawanService } from '../../lib/api/karyawanApi';
import { RencanaPaintingDB, PartsDB, WarnaDB, KaryawanDB } from '../../lib/supabase';
import { toast } from 'sonner';

// Form data interface matching new database schema
interface FormData {
  tanggal: string;
  shift: string;
  id_part?: number;
  id_warna?: number;
  plan_qty: number;
  lot?: string;
  remarks?: string;
  id_karyawan?: number;
}

export function RencanaPainting() {
  // Database data state
  const [dbData, setDbData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Master data
  const [partsList, setPartsList] = useState<PartsDB[]>([]);
  const [warnaList, setWarnaList] = useState<WarnaDB[]>([]);
  const [karyawanList, setKaryawanList] = useState<any[]>([]);
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState<FormData>({
    tanggal: '',
    shift: '',
    id_part: undefined,
    id_warna: undefined,
    plan_qty: 0,
    lot: '',
    remarks: '',
    id_karyawan: undefined
  });

  // Load data from database
  useEffect(() => {
    loadData();
    loadMasterData();
  }, []);

  const loadMasterData = async () => {
    try {
      const [parts, warna, karyawan] = await Promise.all([
        partsService.getAll(),
        warnaService.getAll(),
        karyawanService.getAll()
      ]);
      setPartsList(parts || []);
      setWarnaList(warna || []);
      setKaryawanList(karyawan || []);
    } catch (error) {
      console.error('Error loading master data:', error);
      toast.error('Gagal memuat master data');
    }
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const result = await rencanaPaintingService.getAll();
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
        await rencanaPaintingService.update(editingItem.id!, formData);
        toast.success('Data berhasil diupdate!');
      } else {
        // Create new record
        await rencanaPaintingService.create(formData);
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

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setFormData({
      tanggal: item.tanggal,
      shift: item.shift,
      id_part: item.id_part,
      id_warna: item.id_warna,
      plan_qty: item.plan_qty,
      lot: item.lot || '',
      remarks: item.remarks || '',
      id_karyawan: item.id_karyawan
    });
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Apakah Anda yakin ingin menghapus data ini?')) return;
    
    try {
      await rencanaPaintingService.delete(id);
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
      tanggal: '',
      shift: '',
      id_part: undefined,
      id_warna: undefined,
      plan_qty: 0,
      lot: '',
      remarks: '',
      id_karyawan: undefined
    });
  };

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      tanggal: new Date().toISOString().split('T')[0],
      shift: '',
      id_part: undefined,
      id_warna: undefined,
      plan_qty: 0,
      lot: '',
      remarks: '',
      id_karyawan: undefined
    });
    setIsDialogOpen(true);
  };

  // Calculate totals from database data
  const totalPlanQty = dbData.reduce((sum, r) => sum + (r.plan_qty || 0), 0);
  
  // Untuk rencana painting, kita hitung berdasarkan shift dan tanggal
  // Misalnya: data hari ini = in progress, data masa lalu = completed, data masa depan = pending
  const today = new Date().toISOString().split('T')[0];
  const inProgressQty = dbData.filter(r => r.tanggal === today).reduce((sum, r) => sum + (r.plan_qty || 0), 0);
  const completedQty = dbData.filter(r => r.tanggal < today).reduce((sum, r) => sum + (r.plan_qty || 0), 0);
  const pendingQty = dbData.filter(r => r.tanggal > today).reduce((sum, r) => sum + (r.plan_qty || 0), 0);
  
  // Data untuk chart status
  const statusData = [
    { name: 'Pending', value: pendingQty, color: '#f59e0b' },
    { name: 'In Progress', value: inProgressQty, color: '#3b82f6' },
    { name: 'Completed', value: completedQty, color: '#10b981' },
  ];
  
  // Data untuk chart berdasarkan shift
  const shiftData = [
    { 
      shift: 'Pagi', 
      qty: dbData.filter(r => r.shift === 'Pagi').reduce((sum, r) => sum + (r.plan_qty || 0), 0) 
    },
    { 
      shift: 'Siang', 
      qty: dbData.filter(r => r.shift === 'Siang').reduce((sum, r) => sum + (r.plan_qty || 0), 0) 
    },
    { 
      shift: 'Malam', 
      qty: dbData.filter(r => r.shift === 'Malam').reduce((sum, r) => sum + (r.plan_qty || 0), 0) 
    },
  ];

  const partData = dbData.reduce((acc: any[], curr) => {
    const partName = curr.parts?.nama_part || 'Unknown';
    const existing = acc.find(item => item.part === partName);
    if (existing) {
      existing.qty += (curr.plan_qty || 0);
    } else {
      acc.push({ part: partName, qty: (curr.plan_qty || 0) });
    }
    return acc;
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
            Rencana Painting
          </h1>
          <p className="text-muted-foreground mt-2">
            Kelola rencana produksi painting sparepart body motor • Production Planning
          </p>
        </div>
        <Button 
          onClick={handleOpenAdd}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
        >
          <Plus className="mr-2 h-4 w-4" />
          Tambah Rencana
        </Button>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingItem ? 'Edit Rencana Painting' : 'Tambah Rencana Painting'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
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
                <div className="space-y-2">
                  <Label htmlFor="shift">Shift</Label>
                  <Select 
                    value={formData.shift}
                    onValueChange={(value) => setFormData({ ...formData, shift: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih shift" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pagi">Pagi</SelectItem>
                      <SelectItem value="Siang">Siang</SelectItem>
                      <SelectItem value="Malam">Malam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="part">Part</Label>
                  <Select 
                    value={formData.id_part?.toString() || ''}
                    onValueChange={(value) => setFormData({ ...formData, id_part: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih part" />
                    </SelectTrigger>
                    <SelectContent>
                      {partsList.map((part) => (
                        <SelectItem key={part.id_part} value={part.id_part!.toString()}>
                          {part.no_part} - {part.nama_part}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="warna">Warna</Label>
                  <Select 
                    value={formData.id_warna?.toString() || ''}
                    onValueChange={(value) => setFormData({ ...formData, id_warna: parseInt(value) })}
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
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="plan_qty">Plan Qty</Label>
                  <Input 
                    id="plan_qty" 
                    type="number" 
                    value={formData.plan_qty}
                    onChange={(e) => setFormData({ ...formData, plan_qty: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lot">Lot</Label>
                  <Input 
                    id="lot" 
                    value={formData.lot}
                    onChange={(e) => setFormData({ ...formData, lot: e.target.value })}
                    placeholder="Nomor lot (optional)"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="karyawan">PIC (Person In Charge)</Label>
                <Select 
                  value={formData.id_karyawan?.toString() || ''}
                  onValueChange={(value) => setFormData({ ...formData, id_karyawan: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih PIC" />
                  </SelectTrigger>
                  <SelectContent>
                    {karyawanList.map((karyawan) => (
                      <SelectItem key={karyawan.id_karyawan} value={karyawan.id_karyawan.toString()}>
                        {karyawan.nama_karyawan} {karyawan.jabatan && `- ${karyawan.jabatan.nama_jabatan}`}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="remarks">Remarks / Keterangan</Label>
                <Textarea 
                  id="remarks" 
                  value={formData.remarks}
                  onChange={(e) => setFormData({ ...formData, remarks: e.target.value })}
                  placeholder="Catatan tambahan (optional)..." 
                  rows={3} 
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

      {/* Summary Cards dengan visualisasi lebih menarik */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-l-4 border-l-indigo-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Plan</CardTitle>
            <ClipboardList className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPlanQty} pcs</div>
            <p className="text-xs text-muted-foreground mt-1">
              {dbData.length} rencana produksi
            </p>
            <div className="mt-3 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Package className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressQty} pcs</div>
            <p className="text-xs text-muted-foreground mt-1">
              Sedang dikerjakan
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-cyan-600 transition-all duration-500"
                style={{ width: `${(inProgressQty / totalPlanQty) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <Users className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedQty} pcs</div>
            <p className="text-xs text-muted-foreground mt-1">
              Selesai diproduksi
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500"
                style={{ width: `${(completedQty / totalPlanQty) * 100}%` }}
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
              <BarChart3 className="h-5 w-5 text-purple-500" />
              Status Distribusi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <defs>
                  <filter id="shadow2">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
                  </filter>
                </defs>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent, value }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={90}
                  innerRadius={50}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={3}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} filter="url(#shadow2)" />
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

        {/* Shift Distribution */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" />
              Distribusi Per Shift
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={shiftData}>
                <defs>
                  <linearGradient id="shiftGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="shift" stroke="#6b7280" />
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
                  dataKey="qty" 
                  fill="url(#shiftGradient)" 
                  name="Quantity (pcs)" 
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Part Distribution dengan bar horizontal */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-orange-500" />
            Distribusi Per Part
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {partData.map((item, index) => {
              const percentage = (item.qty / totalPlanQty) * 100;
              const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];
              const color = colors[index % colors.length];
              
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{item.part}</span>
                    <span className="text-sm font-bold" style={{ color }}>
                      {item.qty} pcs ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ 
                        width: `${percentage}%`,
                        background: `linear-gradient(90deg, ${color} 0%, ${color}dd 100%)`
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Table dengan data dari database */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle>Daftar Rencana Painting</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
              <span className="ml-2 text-muted-foreground">Memuat data...</span>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Shift</TableHead>
                    <TableHead>Part</TableHead>
                    <TableHead>Warna</TableHead>
                    <TableHead>Plan Qty</TableHead>
                    <TableHead>Lot</TableHead>
                    <TableHead>PIC</TableHead>
                    <TableHead>Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dbData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center text-muted-foreground h-32">
                        Belum ada data. Klik tombol "Tambah Rencana" untuk menambah data baru.
                      </TableCell>
                    </TableRow>
                  ) : (
                    dbData.map((item) => (
                      <TableRow key={item.id_rencana} className="hover:bg-gray-50 transition-colors">
                        <TableCell>{new Date(item.tanggal).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{item.shift}</Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          <div>
                            <div className="font-semibold">{item.parts?.nama_part || '-'}</div>
                            <div className="text-xs text-muted-foreground">{item.parts?.no_part || ''}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-4 h-4 rounded-full border-2 border-gray-200 shadow-sm bg-gradient-to-br from-purple-400 to-pink-500" />
                            <div>
                              <div className="font-medium">{item.warna?.nama_warna || '-'}</div>
                              <div className="text-xs text-muted-foreground">{item.warna?.kode_warna || ''}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-semibold">{item.plan_qty?.toLocaleString() || 0}</span>
                          <span className="text-xs text-muted-foreground ml-1">pcs</span>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{item.lot || '-'}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center text-white text-xs font-bold">
                              {item.karyawan?.nama_karyawan?.charAt(0) || 'U'}
                            </div>
                            <span>{item.karyawan?.nama_karyawan || '-'}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEdit(item)}
                              className="hover:bg-blue-50"
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleDelete(item.id_rencana!)}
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
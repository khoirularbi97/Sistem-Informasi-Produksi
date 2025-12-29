import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Plus, Eye, Droplet, Droplets, Gauge, TrendingUp, Beaker } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface MixingPainting {
  id_mixing: string;
  tanggal: string;
  shift: string;
  nama_cat: string;
  nama_thinner: string;
  mixing_visco: number;
  tgl_lot_prodcat: string;
  jumlah_pakai: number;
  keterangan: string;
  id_karyawan: string;
  nama_karyawan: string;
}

const mixingData: MixingPainting[] = [
  {
    id_mixing: 'MIX-001',
    tanggal: '2024-12-29',
    shift: 'Pagi',
    nama_cat: 'Cat Merah Metalik',
    nama_thinner: 'Thinner A',
    mixing_visco: 18,
    tgl_lot_prodcat: '2024-11-15',
    jumlah_pakai: 25,
    keterangan: 'Visco normal',
    id_karyawan: 'KRY-001',
    nama_karyawan: 'Ahmad Yani',
  },
  {
    id_mixing: 'MIX-002',
    tanggal: '2024-12-29',
    shift: 'Siang',
    nama_cat: 'Cat Putih',
    nama_thinner: 'Thinner B',
    mixing_visco: 17,
    tgl_lot_prodcat: '2024-11-20',
    jumlah_pakai: 20,
    keterangan: '',
    id_karyawan: 'KRY-002',
    nama_karyawan: 'Siti Rahma',
  },
  {
    id_mixing: 'MIX-003',
    tanggal: '2024-12-28',
    shift: 'Pagi',
    nama_cat: 'Cat Hitam Glossy',
    nama_thinner: 'Thinner A',
    mixing_visco: 19,
    tgl_lot_prodcat: '2024-11-18',
    jumlah_pakai: 30,
    keterangan: 'Tambah thinner 2L',
    id_karyawan: 'KRY-003',
    nama_karyawan: 'Budi Santoso',
  },
  {
    id_mixing: 'MIX-004',
    tanggal: '2024-12-28',
    shift: 'Malam',
    nama_cat: 'Cat Abu-abu',
    nama_thinner: 'Thinner A',
    mixing_visco: 18,
    tgl_lot_prodcat: '2024-11-22',
    jumlah_pakai: 18,
    keterangan: '',
    id_karyawan: 'KRY-001',
    nama_karyawan: 'Ahmad Yani',
  },
  {
    id_mixing: 'MIX-005',
    tanggal: '2024-12-27',
    shift: 'Siang',
    nama_cat: 'Cat Biru Navy',
    nama_thinner: 'Thinner B',
    mixing_visco: 16,
    tgl_lot_prodcat: '2024-11-25',
    jumlah_pakai: 22,
    keterangan: 'Visco rendah, adjust mixing',
    id_karyawan: 'KRY-002',
    nama_karyawan: 'Siti Rahma',
  },
];

export function MixingPainting() {
  const [mixing, setMixing] = useState<MixingPainting[]>(mixingData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMixing, setSelectedMixing] = useState<MixingPainting | null>(null);

  const totalPakai = mixing.reduce((sum, m) => sum + m.jumlah_pakai, 0);
  const avgVisco = (mixing.reduce((sum, m) => sum + m.mixing_visco, 0) / mixing.length).toFixed(1);

  const getViscoStatus = (visco: number) => {
    if (visco >= 16 && visco <= 20) return { text: 'Normal', color: 'text-green-600' };
    if (visco < 16) return { text: 'Rendah', color: 'text-yellow-600' };
    return { text: 'Tinggi', color: 'text-red-600' };
  };

  // Data untuk charts
  const viscoTrendData = mixing.map(m => ({
    id: m.id_mixing,
    visco: m.mixing_visco,
    tanggal: new Date(m.tanggal).toLocaleDateString('id-ID', { month: 'short', day: 'numeric' })
  })).reverse();

  const catUsageData = mixing.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.cat === curr.nama_cat);
    if (existing) {
      existing.jumlah += curr.jumlah_pakai;
    } else {
      acc.push({ cat: curr.nama_cat, jumlah: curr.jumlah_pakai });
    }
    return acc;
  }, []);

  const shiftDistribution = [
    { 
      shift: 'Pagi', 
      jumlah: mixing.filter(m => m.shift === 'Pagi').reduce((sum, m) => sum + m.jumlah_pakai, 0),
      count: mixing.filter(m => m.shift === 'Pagi').length
    },
    { 
      shift: 'Siang', 
      jumlah: mixing.filter(m => m.shift === 'Siang').reduce((sum, m) => sum + m.jumlah_pakai, 0),
      count: mixing.filter(m => m.shift === 'Siang').length
    },
    { 
      shift: 'Malam', 
      jumlah: mixing.filter(m => m.shift === 'Malam').reduce((sum, m) => sum + m.jumlah_pakai, 0),
      count: mixing.filter(m => m.shift === 'Malam').length
    },
  ];

  const viscoDistribution = [
    { status: 'Normal', count: mixing.filter(m => m.mixing_visco >= 16 && m.mixing_visco <= 20).length, color: '#10b981' },
    { status: 'Rendah', count: mixing.filter(m => m.mixing_visco < 16).length, color: '#f59e0b' },
    { status: 'Tinggi', count: mixing.filter(m => m.mixing_visco > 20).length, color: '#ef4444' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
            Mixing Painting
          </h1>
          <p className="text-muted-foreground mt-2">
            Kelola pencampuran cat dan monitoring visco • Paint Mixing Control
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700">
              <Plus className="mr-2 h-4 w-4" />
              Tambah Mixing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Data Mixing</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="tanggal">Tanggal</Label>
                  <Input id="tanggal" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shift">Shift</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih shift" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pagi">Pagi</SelectItem>
                      <SelectItem value="siang">Siang</SelectItem>
                      <SelectItem value="malam">Malam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="namaCat">Nama Cat</Label>
                  <Input id="namaCat" placeholder="Nama cat" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="namaThinner">Nama Thinner</Label>
                  <Input id="namaThinner" placeholder="Nama thinner" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mixingVisco">Mixing Visco</Label>
                  <Input id="mixingVisco" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tglLot">Tgl Lot Produksi Cat</Label>
                  <Input id="tglLot" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="jumlahPakai">Jumlah Pakai (L)</Label>
                  <Input id="jumlahPakai" type="number" placeholder="0" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="karyawan">Karyawan</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih karyawan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="kry1">Ahmad Yani</SelectItem>
                    <SelectItem value="kry2">Siti Rahma</SelectItem>
                    <SelectItem value="kry3">Budi Santoso</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="keterangan">Keterangan</Label>
                <Textarea id="keterangan" placeholder="Catatan tambahan..." rows={3} />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Batal
              </Button>
              <Button onClick={() => setIsDialogOpen(false)}>
                Simpan
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Cards dengan visualisasi lebih menarik */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-l-4 border-l-cyan-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Mixing</CardTitle>
            <Droplets className="h-4 w-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mixing.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Record pencampuran
            </p>
            <div className="mt-3 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Cat Terpakai</CardTitle>
            <Beaker className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPakai} L</div>
            <p className="text-xs text-muted-foreground mt-1">
              Total penggunaan
            </p>
            <div className="mt-3 flex gap-1">
              {catUsageData.slice(0, 5).map((item, idx) => {
                const percentage = (item.jumlah / totalPakai) * 100;
                const colors = ['#06b6d4', '#3b82f6', '#8b5cf6', '#ec4899', '#f97316'];
                return (
                  <div
                    key={idx}
                    className="h-1 rounded-full transition-all"
                    style={{ width: `${percentage}%`, backgroundColor: colors[idx] }}
                    title={`${item.cat}: ${item.jumlah}L`}
                  />
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Visco</CardTitle>
            <Gauge className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgVisco}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Standard: 16-20
            </p>
            <div className="mt-3">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-yellow-600">16</span>
                <span className="text-green-600 font-semibold">{avgVisco}</span>
                <span className="text-red-600">20</span>
              </div>
              <div className="relative h-2 bg-gray-200 rounded-full overflow-hidden">
                <div className="absolute h-full w-1/5 bg-yellow-200" />
                <div className="absolute h-full left-[20%] w-3/5 bg-green-200" />
                <div className="absolute h-full right-0 w-1/5 bg-red-200" />
                <div 
                  className="absolute h-full w-2 bg-blue-600 rounded-full transition-all"
                  style={{ left: `${((parseFloat(avgVisco) - 14) / 8) * 100}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Visco Trend */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-500" />
              Visco Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={viscoTrendData}>
                <defs>
                  <linearGradient id="viscoGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="tanggal" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[14, 22]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                {/* Reference lines untuk standard */}
                <Line 
                  type="monotone" 
                  dataKey={() => 16} 
                  stroke="#f59e0b" 
                  strokeDasharray="5 5" 
                  name="Min Standard"
                  dot={false}
                  strokeWidth={1}
                />
                <Line 
                  type="monotone" 
                  dataKey={() => 20} 
                  stroke="#ef4444" 
                  strokeDasharray="5 5" 
                  name="Max Standard"
                  dot={false}
                  strokeWidth={1}
                />
                <Line 
                  type="monotone" 
                  dataKey="visco" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  name="Visco"
                  dot={{ r: 5, fill: '#3b82f6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Visco Distribution */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gauge className="h-5 w-5 text-green-500" />
              Visco Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <defs>
                  <filter id="shadow3">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
                  </filter>
                </defs>
                <Pie
                  data={viscoDistribution}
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
                  {viscoDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} filter="url(#shadow3)" />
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
      </div>

      {/* Cat Usage and Shift Distribution */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Cat Usage */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Beaker className="h-5 w-5 text-purple-500" />
              Penggunaan Cat
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={catUsageData}>
                <defs>
                  <linearGradient id="catGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="cat" stroke="#6b7280" angle={-15} textAnchor="end" height={80} />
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
                  dataKey="jumlah" 
                  fill="url(#catGradient)" 
                  name="Jumlah (L)" 
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Shift Distribution */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplet className="h-5 w-5 text-orange-500" />
              Distribusi Per Shift
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={shiftDistribution}>
                <defs>
                  <linearGradient id="shiftGradient2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.1}/>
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
                <Area 
                  type="monotone" 
                  dataKey="jumlah" 
                  stroke="#f97316" 
                  fillOpacity={1} 
                  fill="url(#shiftGradient2)" 
                  name="Cat Terpakai (L)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Table dengan styling lebih baik */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle>Data Mixing Painting</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Mixing</TableHead>
                  <TableHead>Tanggal</TableHead>
                  <TableHead>Shift</TableHead>
                  <TableHead>Cat</TableHead>
                  <TableHead>Thinner</TableHead>
                  <TableHead>Visco</TableHead>
                  <TableHead>Lot Cat</TableHead>
                  <TableHead>Jumlah (L)</TableHead>
                  <TableHead>PIC</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mixing.map((item) => {
                  const viscoStatus = getViscoStatus(item.mixing_visco);
                  return (
                    <TableRow key={item.id_mixing} className="hover:bg-blue-50 transition-colors">
                      <TableCell className="font-medium">{item.id_mixing}</TableCell>
                      <TableCell>{new Date(item.tanggal).toLocaleDateString('id-ID')}</TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100">
                          {item.shift}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-pink-500" />
                          <span className="font-medium">{item.nama_cat}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">{item.nama_thinner}</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            viscoStatus.text === 'Normal' ? 'bg-green-500' :
                            viscoStatus.text === 'Rendah' ? 'bg-yellow-500' : 'bg-red-500'
                          }`} />
                          <span className={`font-semibold ${viscoStatus.color}`}>
                            {item.mixing_visco}
                          </span>
                          <span className="text-xs text-muted-foreground">({viscoStatus.text})</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(item.tgl_lot_prodcat).toLocaleDateString('id-ID')}
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold">{item.jumlah_pakai}</span>
                        <span className="text-xs text-muted-foreground ml-1">L</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                            {item.nama_karyawan.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="font-medium">{item.nama_karyawan}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedMixing(item)}
                          className="hover:bg-cyan-50"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={!!selectedMixing} onOpenChange={() => setSelectedMixing(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detail Mixing Painting</DialogTitle>
          </DialogHeader>
          {selectedMixing && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">ID Mixing</Label>
                  <p className="font-medium">{selectedMixing.id_mixing}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Tanggal</Label>
                  <p className="font-medium">
                    {new Date(selectedMixing.tanggal).toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Shift</Label>
                  <p className="font-medium">{selectedMixing.shift}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">PIC</Label>
                  <p className="font-medium">{selectedMixing.nama_karyawan}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Nama Cat</Label>
                  <p className="font-medium">{selectedMixing.nama_cat}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Nama Thinner</Label>
                  <p className="font-medium">{selectedMixing.nama_thinner}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Mixing Visco</Label>
                  <p className={`font-medium ${getViscoStatus(selectedMixing.mixing_visco).color}`}>
                    {selectedMixing.mixing_visco} ({getViscoStatus(selectedMixing.mixing_visco).text})
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Jumlah Pakai</Label>
                  <p className="font-medium">{selectedMixing.jumlah_pakai} Liter</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground">Tanggal Lot Produksi Cat</Label>
                <p className="font-medium">
                  {new Date(selectedMixing.tgl_lot_prodcat).toLocaleDateString('id-ID')}
                </p>
              </div>
              {selectedMixing.keterangan && (
                <div>
                  <Label className="text-muted-foreground">Keterangan</Label>
                  <p className="font-medium">{selectedMixing.keterangan}</p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

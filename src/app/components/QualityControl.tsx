import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Plus, CheckCircle, XCircle, AlertTriangle, Target, TrendingUp, Award, Eye, ShieldCheck } from 'lucide-react';

interface QCInspection {
  id: string;
  date: string;
  orderNo: string;
  product: string;
  batchNo: string;
  inspector: string;
  samplesChecked: number;
  passed: number;
  rejected: number;
  defectType?: string;
  notes?: string;
  status: 'Pass' | 'Reject' | 'Conditional';
}

const inspections: QCInspection[] = [
  {
    id: '1',
    date: '2024-12-29',
    orderNo: 'PO-2024-001',
    product: 'Casing HP Premium',
    batchNo: 'BATCH-001',
    inspector: 'Ahmad Yani',
    samplesChecked: 100,
    passed: 95,
    rejected: 5,
    defectType: 'Warna tidak merata',
    status: 'Pass',
  },
  {
    id: '2',
    date: '2024-12-29',
    orderNo: 'PO-2024-002',
    product: 'Cover Remote AC',
    batchNo: 'BATCH-002',
    inspector: 'Siti Rahma',
    samplesChecked: 100,
    passed: 88,
    rejected: 12,
    defectType: 'Permukaan kasar, Warna pudar',
    status: 'Conditional',
  },
  {
    id: '3',
    date: '2024-12-28',
    orderNo: 'PO-2024-004',
    product: 'Bumper Plastik',
    batchNo: 'BATCH-003',
    inspector: 'Budi Santoso',
    samplesChecked: 100,
    passed: 98,
    rejected: 2,
    defectType: 'Cat mengelupas',
    status: 'Pass',
  },
  {
    id: '4',
    date: '2024-12-28',
    orderNo: 'PO-2024-003',
    product: 'Panel Dashboard',
    batchNo: 'BATCH-004',
    inspector: 'Ahmad Yani',
    samplesChecked: 100,
    passed: 72,
    rejected: 28,
    defectType: 'Permukaan tidak rata, Gelembung cat',
    status: 'Reject',
  },
  {
    id: '5',
    date: '2024-12-27',
    orderNo: 'PO-2024-005',
    product: 'Komponen Kursi',
    batchNo: 'BATCH-005',
    inspector: 'Siti Rahma',
    samplesChecked: 100,
    passed: 96,
    rejected: 4,
    defectType: 'Warna tidak sesuai standar',
    status: 'Pass',
  },
];

const defectTrend = [
  { date: '24 Des', cacat: 8, target: 10 },
  { date: '25 Des', cacat: 12, target: 10 },
  { date: '26 Des', cacat: 6, target: 10 },
  { date: '27 Des', cacat: 4, target: 10 },
  { date: '28 Des', cacat: 15, target: 10 },
  { date: '29 Des', cacat: 8, target: 10 },
];

const defectTypes = [
  { type: 'Warna tidak merata', count: 45 },
  { type: 'Permukaan kasar', count: 32 },
  { type: 'Gelembung cat', count: 28 },
  { type: 'Cat mengelupas', count: 18 },
  { type: 'Lainnya', count: 12 },
];

export function QualityControl() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const getStatusIcon = (status: QCInspection['status']) => {
    switch (status) {
      case 'Pass':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Reject':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'Conditional':
        return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
    }
  };

  const getStatusColor = (status: QCInspection['status']) => {
    switch (status) {
      case 'Pass':
        return 'bg-green-500';
      case 'Reject':
        return 'bg-red-500';
      case 'Conditional':
        return 'bg-yellow-500';
    }
  };

  const totalInspections = inspections.length;
  const passRate = ((inspections.filter(i => i.status === 'Pass').length / totalInspections) * 100).toFixed(1);
  const totalDefects = inspections.reduce((sum, i) => sum + i.rejected, 0);
  const conditionalCount = inspections.filter(i => i.status === 'Conditional').length;

  // Additional chart data
  const statusDistribution = [
    { name: 'Pass', value: inspections.filter(i => i.status === 'Pass').length, color: '#10b981' },
    { name: 'Conditional', value: conditionalCount, color: '#f59e0b' },
    { name: 'Reject', value: inspections.filter(i => i.status === 'Reject').length, color: '#ef4444' },
  ];

  const inspectorPerformance = inspections.reduce((acc, inspection) => {
    const existing = acc.find(item => item.name === inspection.inspector);
    if (existing) {
      existing.inspections++;
      existing.passed += inspection.passed;
      existing.rejected += inspection.rejected;
    } else {
      acc.push({
        name: inspection.inspector,
        inspections: 1,
        passed: inspection.passed,
        rejected: inspection.rejected,
        passRate: 0,
      });
    }
    return acc;
  }, [] as { name: string; inspections: number; passed: number; rejected: number; passRate: number }[]);

  inspectorPerformance.forEach(inspector => {
    inspector.passRate = Math.round((inspector.passed / (inspector.passed + inspector.rejected)) * 100);
  });

  const qualityMetrics = [
    { metric: 'Accuracy', value: 92 },
    { metric: 'Consistency', value: 88 },
    { metric: 'Efficiency', value: 85 },
    { metric: 'Standards', value: 90 },
    { metric: 'Documentation', value: 87 },
  ];

  const dailyQuality = [
    { date: '24 Des', passRate: 94, defectRate: 6 },
    { date: '25 Des', passRate: 88, defectRate: 12 },
    { date: '26 Des', passRate: 96, defectRate: 4 },
    { date: '27 Des', passRate: 98, defectRate: 2 },
    { date: '28 Des', passRate: 85, defectRate: 15 },
    { date: '29 Des', passRate: 92, defectRate: 8 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-2">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">Quality Control</h1>
          <p className="text-muted-foreground">
            Monitor dan kontrol kualitas produk painting sparepart body motor
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-10 w-10 text-green-600 opacity-20" />
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Tambah Inspeksi
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Tambah Inspeksi QC</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="orderNo">No. Order</Label>
                  <Input id="orderNo" placeholder="PO-2024-XXX" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="batchNo">No. Batch</Label>
                  <Input id="batchNo" placeholder="BATCH-XXX" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="product">Produk</Label>
                  <Input id="product" placeholder="Nama produk" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inspector">Inspector</Label>
                  <Input id="inspector" placeholder="Nama inspector" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="samples">Sampel Diperiksa</Label>
                  <Input id="samples" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passed">Lolos</Label>
                  <Input id="passed" type="number" placeholder="0" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rejected">Ditolak</Label>
                  <Input id="rejected" type="number" placeholder="0" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="defectType">Jenis Cacat</Label>
                <Input id="defectType" placeholder="Sebutkan jenis cacat yang ditemukan" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pass">Pass</SelectItem>
                    <SelectItem value="reject">Reject</SelectItem>
                    <SelectItem value="conditional">Conditional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Catatan</Label>
                <Textarea id="notes" placeholder="Catatan tambahan..." rows={3} />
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
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inspeksi</CardTitle>
            <Eye className="h-5 w-5 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{totalInspections}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Minggu ini
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full animate-pulse" style={{ width: '100%' }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pass Rate</CardTitle>
            <CheckCircle className="h-5 w-5 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{passRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Target: 95%
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full" style={{ width: `${passRate}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Defects</CardTitle>
            <XCircle className="h-5 w-5 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{totalDefects}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Dari {inspections.reduce((sum, i) => sum + i.samplesChecked, 0)} sampel
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-red-500 to-red-600 rounded-full" style={{ width: `${(totalDefects / inspections.reduce((sum, i) => sum + i.samplesChecked, 0) * 100)}%` }}></div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conditional</CardTitle>
            <AlertTriangle className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {conditionalCount}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Perlu review ulang
            </p>
            <div className="mt-3 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-full" style={{ width: `${(conditionalCount / totalInspections * 100)}%` }}></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-red-600" />
              Trend Cacat Produk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={defectTrend}>
                <defs>
                  <linearGradient id="colorDefect" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Line type="monotone" dataKey="cacat" stroke="#ef4444" name="Cacat (%)" strokeWidth={3} dot={{ fill: '#ef4444', r: 5 }} activeDot={{ r: 7 }} />
                <Line type="monotone" dataKey="target" stroke="#10b981" name="Target (%)" strokeWidth={2} strokeDasharray="5 5" dot={{ fill: '#10b981', r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              Jenis Cacat Terbanyak
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={defectTypes} layout="vertical">
                <defs>
                  <linearGradient id="colorDefects" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" />
                <YAxis dataKey="type" type="category" width={140} tick={{ fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Bar dataKey="count" fill="url(#colorDefects)" name="Jumlah" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-600" />
              Distribusi Status Inspeksi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={(entry) => `${entry.name}: ${entry.value}`}
                >
                  {statusDistribution.map((entry, index) => (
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
              <Award className="h-5 w-5 text-cyan-600" />
              Performa Inspector
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={inspectorPerformance}>
                <defs>
                  <linearGradient id="colorPassed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.4}/>
                  </linearGradient>
                  <linearGradient id="colorRejected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.4}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Bar dataKey="passed" fill="url(#colorPassed)" name="Lolos" radius={[8, 8, 0, 0]} />
                <Bar dataKey="rejected" fill="url(#colorRejected)" name="Ditolak" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Additional Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-indigo-600" />
              Quality Metrics (Radar)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={qualityMetrics}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Performance" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Daily Quality Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={dailyQuality}>
                <defs>
                  <linearGradient id="colorPassRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorDefectRate" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
                <Legend />
                <Area type="monotone" dataKey="passRate" stroke="#10b981" fillOpacity={1} fill="url(#colorPassRate)" name="Pass Rate (%)" />
                <Area type="monotone" dataKey="defectRate" stroke="#ef4444" fillOpacity={1} fill="url(#colorDefectRate)" name="Defect Rate (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Inspection Table */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle>Riwayat Inspeksi</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Tanggal</TableHead>
                <TableHead>No. Order</TableHead>
                <TableHead>Produk</TableHead>
                <TableHead>Batch</TableHead>
                <TableHead>Inspector</TableHead>
                <TableHead>Sampel</TableHead>
                <TableHead>Pass/Reject</TableHead>
                <TableHead>Jenis Cacat</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inspections.map((inspection, idx) => {
                const passPercentage = Math.round((inspection.passed / inspection.samplesChecked) * 100);
                return (
                  <TableRow key={inspection.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell>
                      <div className="text-sm">
                        {new Date(inspection.date).toLocaleDateString('id-ID')}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">
                      <Badge variant="outline">{inspection.orderNo}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                          {inspection.product.charAt(0)}
                        </div>
                        <span>{inspection.product}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{inspection.batchNo}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                          {inspection.inspector.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm">{inspection.inspector}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">{inspection.samplesChecked}</span>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div>
                          <span className="text-green-600 font-semibold">{inspection.passed}</span>
                          {' / '}
                          <span className="text-red-600 font-semibold">{inspection.rejected}</span>
                        </div>
                        <div className="h-1.5 w-20 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all"
                            style={{ width: `${passPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs text-muted-foreground truncate" title={inspection.defectType}>
                        {inspection.defectType || '-'}
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(inspection.status)}
                        <Badge className={getStatusColor(inspection.status)}>
                          {inspection.status}
                        </Badge>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
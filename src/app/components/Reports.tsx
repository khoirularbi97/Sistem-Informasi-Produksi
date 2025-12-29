import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { BarChart, Bar, LineChart, Line, AreaChart, Area, ComposedChart, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, FileText, TrendingUp, Calendar, Activity, DollarSign } from 'lucide-react';

const monthlyProduction = [
  { month: 'Jan', target: 25000, actual: 23500, efficiency: 94 },
  { month: 'Feb', target: 25000, actual: 24800, efficiency: 99 },
  { month: 'Mar', target: 25000, actual: 25200, efficiency: 101 },
  { month: 'Apr', target: 25000, actual: 24100, efficiency: 96 },
  { month: 'Mei', target: 25000, actual: 26300, efficiency: 105 },
  { month: 'Jun', target: 25000, actual: 25800, efficiency: 103 },
];

const materialUsage = [
  { material: 'Cat Merah', used: 1250, cost: 62500000 },
  { material: 'Cat Biru', used: 980, cost: 49000000 },
  { material: 'Cat Hitam', used: 850, cost: 42500000 },
  { material: 'Thinner', used: 2100, cost: 31500000 },
  { material: 'Plastik ABS', used: 5400, cost: 135000000 },
  { material: 'Plastik PP', used: 3200, cost: 80000000 },
];

const productionByProduct = [
  { product: 'Spakbor Depan Beat', qty: 15200, percentage: 28 },
  { product: 'Cover Body NMAX', qty: 12800, percentage: 24 },
  { product: 'Cover Tangki Satria', qty: 9600, percentage: 18 },
  { product: 'Undertail Ninja', qty: 8400, percentage: 16 },
  { product: 'Panel Depan Vario', qty: 7500, percentage: 14 },
];

const qualityTrend = [
  { month: 'Jan', passRate: 91, defectRate: 9 },
  { month: 'Feb', passRate: 93, defectRate: 7 },
  { month: 'Mar', passRate: 89, defectRate: 11 },
  { month: 'Apr', passRate: 94, defectRate: 6 },
  { month: 'Mei', passRate: 96, defectRate: 4 },
  { month: 'Jun', passRate: 92, defectRate: 8 },
];

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
            Laporan Produksi
          </h1>
          <p className="text-muted-foreground mt-2">
            Analisis dan laporan komprehensif sistem produksi • Data Analytics
          </p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="6month">
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Pilih periode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 Bulan Terakhir</SelectItem>
              <SelectItem value="3month">3 Bulan Terakhir</SelectItem>
              <SelectItem value="6month">6 Bulan Terakhir</SelectItem>
              <SelectItem value="1year">1 Tahun Terakhir</SelectItem>
            </SelectContent>
          </Select>
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards dengan Gradient */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Produksi</CardTitle>
            <TrendingUp className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">149,700 pcs</div>
            <p className="text-xs text-muted-foreground mt-1">
              6 bulan terakhir
            </p>
            <div className="mt-2 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Efficiency</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.7%</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-semibold">+3.2%</span> dari periode lalu
            </p>
            <div className="mt-2 h-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Pass Rate</CardTitle>
            <FileText className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92.5%</div>
            <p className="text-xs text-muted-foreground mt-1">
              Rata-rata 6 bulan
            </p>
            <div className="mt-2 h-1 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Material Cost</CardTitle>
            <DollarSign className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Rp 400.5M</div>
            <p className="text-xs text-muted-foreground mt-1">
              Total biaya material
            </p>
            <div className="mt-2 h-1 bg-gradient-to-r from-orange-500 to-amber-600 rounded-full" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="production" className="space-y-4">
        <TabsList>
          <TabsTrigger value="production">Produksi</TabsTrigger>
          <TabsTrigger value="quality">Kualitas</TabsTrigger>
          <TabsTrigger value="material">Material</TabsTrigger>
          <TabsTrigger value="product">Per Produk</TabsTrigger>
        </TabsList>

        <TabsContent value="production" className="space-y-4">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-blue-500" />
                Trend Produksi Bulanan
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ComposedChart data={monthlyProduction}>
                  <defs>
                    <linearGradient id="colorTarget2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.3}/>
                    </linearGradient>
                    <linearGradient id="colorActual2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.5}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Legend />
                  <Bar dataKey="target" fill="url(#colorTarget2)" name="Target" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="actual" fill="url(#colorActual2)" name="Aktual" radius={[8, 8, 0, 0]} />
                  <Line type="monotone" dataKey="efficiency" stroke="#10b981" strokeWidth={3} name="Efisiensi (%)" dot={{ r: 5 }} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                Efisiensi Produksi (Area Chart)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyProduction}>
                  <defs>
                    <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" domain={[85, 110]} />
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
                    dataKey="efficiency" 
                    stroke="#10b981" 
                    fillOpacity={1} 
                    fill="url(#colorEfficiency)" 
                    name="Efisiensi (%)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detail Produksi Bulanan</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bulan</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Aktual</TableHead>
                    <TableHead>Selisih</TableHead>
                    <TableHead>Efisiensi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {monthlyProduction.map((item, index) => {
                    const diff = item.actual - item.target;
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.month}</TableCell>
                        <TableCell>{item.target.toLocaleString()} pcs</TableCell>
                        <TableCell>{item.actual.toLocaleString()} pcs</TableCell>
                        <TableCell className={diff >= 0 ? 'text-green-600' : 'text-red-600'}>
                          {diff >= 0 ? '+' : ''}{diff.toLocaleString()} pcs
                        </TableCell>
                        <TableCell>
                          <span className={item.efficiency >= 100 ? 'text-green-600' : item.efficiency >= 95 ? 'text-yellow-600' : 'text-red-600'}>
                            {item.efficiency}%
                          </span>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quality" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Trend Kualitas Produk</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={qualityTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="passRate" stroke="#10b981" name="Pass Rate (%)" strokeWidth={2} />
                  <Line type="monotone" dataKey="defectRate" stroke="#ef4444" name="Defect Rate (%)" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detail Quality Control</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Bulan</TableHead>
                    <TableHead>Pass Rate</TableHead>
                    <TableHead>Defect Rate</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {qualityTrend.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.month}</TableCell>
                      <TableCell className="text-green-600">{item.passRate}%</TableCell>
                      <TableCell className="text-red-600">{item.defectRate}%</TableCell>
                      <TableCell>
                        <span className={item.passRate >= 95 ? 'text-green-600' : item.passRate >= 90 ? 'text-yellow-600' : 'text-red-600'}>
                          {item.passRate >= 95 ? 'Excellent' : item.passRate >= 90 ? 'Good' : 'Needs Improvement'}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="material" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Penggunaan Material</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={materialUsage}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="material" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="used" fill="#3b82f6" name="Penggunaan" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detail Penggunaan & Biaya Material</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Material</TableHead>
                    <TableHead>Jumlah Terpakai</TableHead>
                    <TableHead>Biaya</TableHead>
                    <TableHead>% Total Biaya</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {materialUsage.map((item, index) => {
                    const totalCost = materialUsage.reduce((sum, m) => sum + m.cost, 0);
                    const percentage = ((item.cost / totalCost) * 100).toFixed(1);
                    return (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.material}</TableCell>
                        <TableCell>{item.used.toLocaleString()}</TableCell>
                        <TableCell>Rp {(item.cost / 1000000).toFixed(1)}M</TableCell>
                        <TableCell>{percentage}%</TableCell>
                      </TableRow>
                    );
                  })}
                  <TableRow>
                    <TableCell className="font-bold">Total</TableCell>
                    <TableCell className="font-bold">
                      {materialUsage.reduce((sum, m) => sum + m.used, 0).toLocaleString()}
                    </TableCell>
                    <TableCell className="font-bold">
                      Rp {(materialUsage.reduce((sum, m) => sum + m.cost, 0) / 1000000).toFixed(1)}M
                    </TableCell>
                    <TableCell className="font-bold">100%</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="product" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Produksi Per Produk</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={productionByProduct} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="product" type="category" width={150} />
                  <Tooltip />
                  <Bar dataKey="qty" fill="#3b82f6" name="Jumlah (pcs)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Detail Produksi Per Produk</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Produk</TableHead>
                    <TableHead>Jumlah Produksi</TableHead>
                    <TableHead>Persentase</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {productionByProduct.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.product}</TableCell>
                      <TableCell>{item.qty.toLocaleString()} pcs</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 bg-secondary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500"
                              style={{ width: `${item.percentage * 3.57}%` }}
                            />
                          </div>
                          {item.percentage}%
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-green-600">Aktif</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
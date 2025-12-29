import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Package, ClipboardCheck, AlertTriangle, TrendingUp, Activity, Clock } from 'lucide-react';

const productionData = [
  { name: 'Sen', target: 100, actual: 95, efficiency: 95 },
  { name: 'Sel', target: 100, actual: 102, efficiency: 102 },
  { name: 'Rab', target: 100, actual: 98, efficiency: 98 },
  { name: 'Kam', target: 100, actual: 105, efficiency: 105 },
  { name: 'Jum', target: 100, actual: 110, efficiency: 110 },
  { name: 'Sab', target: 100, actual: 108, efficiency: 108 },
  { name: 'Min', target: 100, actual: 103, efficiency: 103 },
];

const hourlyProduction = [
  { hour: '07:00', output: 45, quality: 95 },
  { hour: '08:00', output: 52, quality: 96 },
  { hour: '09:00', output: 58, quality: 94 },
  { hour: '10:00', output: 62, quality: 97 },
  { hour: '11:00', output: 55, quality: 95 },
  { hour: '12:00', output: 30, quality: 93 },
  { hour: '13:00', output: 48, quality: 96 },
  { hour: '14:00', output: 60, quality: 98 },
  { hour: '15:00', output: 58, quality: 96 },
];

const qualityData = [
  { name: 'Pass', value: 920, color: '#10b981' },
  { name: 'Minor Defect', value: 50, color: '#f59e0b' },
  { name: 'Major Defect', value: 25, color: '#ef4444' },
  { name: 'Rework', value: 5, color: '#8b5cf6' },
];

const performanceMetrics = [
  { metric: 'Kualitas', value: 92, fullMark: 100 },
  { metric: 'Efisiensi', value: 95, fullMark: 100 },
  { metric: 'Produktivitas', value: 88, fullMark: 100 },
  { metric: 'Safety', value: 98, fullMark: 100 },
  { metric: 'OEE', value: 85, fullMark: 100 },
];

const inventoryData = [
  { material: 'Cat Merah', stock: 450, unit: 'Liter', status: 'normal' },
  { material: 'Cat Biru', stock: 380, unit: 'Liter', status: 'warning' },
  { material: 'Cat Hijau', stock: 320, unit: 'Liter', status: 'critical' },
  { material: 'Thinner', stock: 550, unit: 'Liter', status: 'normal' },
  { material: 'Plastik Base', stock: 2400, unit: 'Kg', status: 'good' },
];

export function Dashboard() {
  const totalToday = 1284;
  const targetToday = 1200;
  const achievementPercent = ((totalToday / targetToday) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Dashboard Produksi
        </h1>
        <p className="text-muted-foreground mt-2">
          Ringkasan produksi painting sparepart body motor • Real-time Analytics
        </p>
      </div>

      {/* KPI Cards dengan gradient dan animation */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Produksi Hari Ini
            </CardTitle>
            <Package className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalToday.toLocaleString()} pcs</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-semibold">+12%</span> dari kemarin
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-500"
                style={{ width: `${Math.min(parseFloat(achievementPercent), 100)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {achievementPercent}% dari target ({targetToday} pcs)
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Quality Pass Rate
            </CardTitle>
            <ClipboardCheck className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-600 font-semibold">+2%</span> dari minggu lalu
            </p>
            <div className="mt-3 h-1 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-[92%] bg-gradient-to-r from-green-500 to-emerald-600 transition-all duration-500" />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Target: 90% • Status: Excellent
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Order Aktif
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground mt-1">
              8 order menunggu proses
            </p>
            <div className="flex gap-2 mt-3">
              <div className="flex-1">
                <div className="h-1 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full" style={{ width: '66%' }} />
                <p className="text-xs text-muted-foreground mt-1">16 aktif</p>
              </div>
              <div className="flex-1">
                <div className="h-1 bg-gray-300 rounded-full" style={{ width: '34%' }} />
                <p className="text-xs text-muted-foreground mt-1">8 pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Material Alert
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">3 Items</div>
            <p className="text-xs text-muted-foreground mt-1">
              Stok di bawah minimum
            </p>
            <div className="mt-3 flex gap-1">
              <div className="h-8 flex-1 bg-red-100 rounded flex items-center justify-center">
                <span className="text-xs font-semibold text-red-600">1</span>
              </div>
              <div className="h-8 flex-1 bg-yellow-100 rounded flex items-center justify-center">
                <span className="text-xs font-semibold text-yellow-600">2</span>
              </div>
              <div className="h-8 flex-1 bg-green-100 rounded flex items-center justify-center">
                <span className="text-xs font-semibold text-green-600">2</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts dengan visualisasi yang lebih menarik */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Production Chart dengan Gradient */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-500" />
              Produksi Mingguan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productionData}>
                <defs>
                  <linearGradient id="colorTarget" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0.4}/>
                  </linearGradient>
                  <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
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
                <Bar dataKey="target" fill="url(#colorTarget)" name="Target" radius={[8, 8, 0, 0]} />
                <Bar dataKey="actual" fill="url(#colorActual)" name="Aktual" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Quality Donut Chart */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-green-500" />
              Quality Control Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <defs>
                  <filter id="shadow">
                    <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
                  </filter>
                </defs>
                <Pie
                  data={qualityData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(1)}%`}
                  outerRadius={100}
                  innerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  paddingAngle={2}
                >
                  {qualityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} filter="url(#shadow)" />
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

      {/* Area Chart untuk Hourly Production */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-purple-500" />
              Produksi Per Jam (Hari Ini)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={hourlyProduction}>
                <defs>
                  <linearGradient id="colorOutput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="hour" stroke="#6b7280" />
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
                  dataKey="output" 
                  stroke="#8b5cf6" 
                  fillOpacity={1} 
                  fill="url(#colorOutput)" 
                  name="Output (pcs)"
                  strokeWidth={2}
                />
                <Area 
                  type="monotone" 
                  dataKey="quality" 
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorQuality)" 
                  name="Quality (%)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Radar Chart untuk Performance Metrics */}
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-indigo-500" />
              Performance Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={performanceMetrics}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="metric" stroke="#6b7280" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#6b7280" />
                <Radar 
                  name="Performance" 
                  dataKey="value" 
                  stroke="#6366f1" 
                  fill="#6366f1" 
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Status dengan Progress Bar Modern */}
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5 text-orange-500" />
            Status Inventory Material
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {inventoryData.map((item, index) => {
              const percentage = Math.min((item.stock / 600) * 100, 100);
              const statusColor = 
                item.status === 'critical' ? 'bg-red-500' :
                item.status === 'warning' ? 'bg-yellow-500' :
                item.status === 'normal' ? 'bg-blue-500' : 'bg-green-500';
              
              const statusBg = 
                item.status === 'critical' ? 'bg-red-50' :
                item.status === 'warning' ? 'bg-yellow-50' :
                item.status === 'normal' ? 'bg-blue-50' : 'bg-green-50';

              return (
                <div key={index} className={`p-4 ${statusBg} rounded-lg transition-all hover:scale-[1.02]`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold">{item.material}</span>
                    <span className="text-lg font-bold">
                      {item.stock} <span className="text-xs text-muted-foreground">{item.unit}</span>
                    </span>
                  </div>
                  <div className="relative h-3 bg-white/50 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${statusColor} transition-all duration-500 rounded-full`}
                      style={{ width: `${percentage}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-xs font-semibold text-gray-700 drop-shadow">
                        {percentage.toFixed(0)}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs font-medium px-2 py-1 rounded ${
                      item.status === 'critical' ? 'bg-red-200 text-red-800' :
                      item.status === 'warning' ? 'bg-yellow-200 text-yellow-800' :
                      item.status === 'normal' ? 'bg-blue-200 text-blue-800' : 'bg-green-200 text-green-800'
                    }`}>
                      {item.status === 'critical' ? '⚠️ Critical' :
                       item.status === 'warning' ? '⚡ Low Stock' :
                       item.status === 'normal' ? '✓ Normal' : '✨ Good'}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Min: 350 {item.unit} • Max: 600 {item.unit}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
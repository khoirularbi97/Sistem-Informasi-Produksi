import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { RencanaPainting } from './components/RencanaPainting';
import { MixingPainting } from './components/MixingPainting';
import { ProductionOrders } from './components/ProductionOrders';
import { Inventory } from './components/Inventory';
import { QualityControl } from './components/QualityControl';
import { Reports } from './components/Reports';
import { Button } from './components/ui/button';
import { LayoutDashboard, ClipboardList, Package, ClipboardCheck, FileText, Menu, X, Palette, Droplets } from 'lucide-react';

type Page = 'dashboard' | 'rencana' | 'mixing' | 'orders' | 'inventory' | 'quality' | 'reports';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard' as Page, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'rencana' as Page, label: 'Rencana Painting', icon: Palette },
    { id: 'mixing' as Page, label: 'Mixing Painting', icon: Droplets },
    { id: 'orders' as Page, label: 'Order Produksi', icon: ClipboardList },
    { id: 'inventory' as Page, label: 'Inventory', icon: Package },
    { id: 'quality' as Page, label: 'Quality Control', icon: ClipboardCheck },
    { id: 'reports' as Page, label: 'Laporan', icon: FileText },
  ];

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'rencana':
        return <RencanaPainting />;
      case 'mixing':
        return <MixingPainting />;
      case 'orders':
        return <ProductionOrders />;
      case 'inventory':
        return <Inventory />;
      case 'quality':
        return <QualityControl />;
      case 'reports':
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="icon"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          {isSidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-card border-r transition-transform ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold">Sistem Produksi</h2>
            <p className="text-sm text-muted-foreground">Painting Sparepart Motor</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t">
            <div className="text-sm text-muted-foreground">
              <p>Versi 1.0.0</p>
              <p>© 2024 Sistem Produksi</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, LogOut, Smartphone, Monitor, AppWindow, X } from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Sidebar, { NAV_ITEMS } from './components/layout/Sidebar';
import DashboardPage from './pages/DashboardPage';
import SalesPage from './pages/SalesPage';
import ProductsPage from './pages/ProductsPage';
import CustomersPage from './pages/CustomersPage';
import SuppliersPage from './pages/SuppliersPage';
import TransactionsPage from './pages/TransactionsPage';
import ProfitLossPage from './pages/ProfitLossPage';
import ReportsPage from './pages/ReportsPage';
import BackupPage from './pages/BackupPage';
import SettingsPage from './pages/SettingsPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';

function AppShell() {
  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstallBanner, setShowInstallBanner] = useState(true);
  const [manualTip, setManualTip] = useState(false);

  const { darkMode, toggleTheme } = useTheme();
  const { user, loading, deviceMode, changeDeviceMode, logout } = useAuth();

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      setShowInstallBanner(false);
    }

    const handleBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowInstallBanner(true);
    };

    const handleInstalled = () => {
      setIsInstalled(true);
      setShowInstallBanner(false);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setShowInstallBanner(false);
      }
      setDeferredPrompt(null);
    } else {
      setManualTip((prev) => !prev);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-earth-950 text-honey-600 font-bold">
        جاري التحميل...
      </div>
    );
  }

  if (!user) return <LoginPage />;

  const currentNav = NAV_ITEMS.find((item) => item.id === activePage);

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage onNavigate={setActivePage} />;
      case 'sales':
        return <SalesPage />;
      case 'products':
        return <ProductsPage />;
      case 'customers':
        return <CustomersPage />;
      case 'suppliers':
        return <SuppliersPage />;
      case 'expenses':
        return <TransactionsPage type="expenses" />;
      case 'purchases':
        return <TransactionsPage type="purchases" />;
      case 'profit-loss':
        return <ProfitLossPage />;
      case 'reports':
        return <ReportsPage />;
      case 'backup':
        return <BackupPage />;
      case 'settings':
        return <SettingsPage onInstallApp={handleInstallClick} isInstalled={isInstalled} />;
      case 'about':
        return <AboutPage />;
      default:
        return <DashboardPage onNavigate={setActivePage} />;
    }
  };

  return (
    <div
      className={`min-h-screen flex bg-stone-50 dark:bg-earth-950 text-earth-900 dark:text-stone-100 ${
        deviceMode === 'mobile' ? 'max-w-md mx-auto shadow-2xl' : ''
      }`}
    >
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-16 px-4 sm:px-6 bg-white/90 dark:bg-earth-900/90 backdrop-blur border-b border-stone-200 dark:border-earth-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className={`p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-earth-800 ${
                deviceMode === 'desktop' ? 'lg:hidden' : ''
              }`}
            >
              <Menu className="w-6 h-6" />
            </button>
            <h2 className="text-base sm:text-lg font-extrabold truncate">
              {currentNav?.label}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                changeDeviceMode(deviceMode === 'mobile' ? 'desktop' : 'mobile')
              }
              className="p-2 rounded-xl bg-stone-100 dark:bg-earth-800 text-stone-600 dark:text-stone-300"
              title="تبديل وضع الهاتف / الكمبيوتر"
            >
              {deviceMode === 'mobile' ? <Monitor className="w-5 h-5" /> : <Smartphone className="w-5 h-5" />}
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-stone-100 dark:bg-earth-800 text-earth-900 dark:text-honey-400"
              title="تبديل الوضع الليلي"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              onClick={logout}
              className="p-2 rounded-xl bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400"
              title="تسجيل الخروج"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </header>

        {!isInstalled && showInstallBanner && (
          <div className="mx-4 mt-4 p-3 rounded-2xl bg-honey-100 dark:bg-earth-900 border border-honey-300 dark:border-earth-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleInstallClick}
                className="flex items-center gap-2 text-xs font-extrabold text-earth-900 dark:text-honey-400 text-right"
              >
                <AppWindow className="w-4 h-4 text-honey-600 shrink-0" />
                <span>تثبيت تطبيق مركز الشعبي على الهاتف أو الكمبيوتر (يعمل بدون إنترنت)</span>
              </button>
              <button
                type="button"
                onClick={() => setShowInstallBanner(false)}
                className="p-1 text-stone-500 hover:text-stone-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {manualTip && (
              <div className="text-[11px] text-stone-700 dark:text-stone-300 bg-white/80 dark:bg-earth-950 p-2.5 rounded-xl space-y-1">
                <p><strong>• للهاتف الأندرويد:</strong> اضغط النقاط الثلاث <strong>(⋮)</strong> بالأعلى ← <strong>تثبيت التطبيق</strong> أو <strong>الإضافة إلى الشاشة الرئيسية</strong>.</p>
                <p><strong>• للكمبيوتر:</strong> اضغط أيقونة التثبيت في شريط العنوان بالأعلى أو <strong>(⋮)</strong> ← <strong>تثبيت مركز الشعبي</strong>.</p>
              </div>
            )}
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6">{renderPage()}</main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <AppShell />
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

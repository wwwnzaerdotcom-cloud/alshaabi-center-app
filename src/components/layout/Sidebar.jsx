import {
  LayoutDashboard, ShoppingCart, ShoppingBag, Package, Users, Truck,
  Wallet, TrendingUp, FileBarChart, DatabaseBackup,
  Settings, Info, X, Hexagon
} from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  { id: 'sales', label: 'المبيعات والفواتير', icon: ShoppingCart },
  { id: 'purchases', label: 'المشتريات', icon: ShoppingBag },
  { id: 'products', label: 'المنتجات والمخزون', icon: Package },
  { id: 'customers', label: 'العملاء والديون', icon: Users },
  { id: 'suppliers', label: 'الموردون', icon: Truck },
  { id: 'expenses', label: 'المصروفات', icon: Wallet },
  { id: 'profit-loss', label: 'الأرباح والخسائر', icon: TrendingUp },
  { id: 'reports', label: 'التقارير والمراجعة', icon: FileBarChart },
  { id: 'backup', label: 'النسخ الاحتياطي', icon: DatabaseBackup },
  { id: 'settings', label: 'الإعدادات', icon: Settings },
  { id: 'about', label: 'حول التطبيق', icon: Info },
];

export default function Sidebar({ activePage, setActivePage, isOpen, setIsOpen }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 right-0 z-40 h-screen w-72 bg-white dark:bg-earth-900 border-l border-stone-200 dark:border-earth-800 flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 border-b border-stone-200 dark:border-earth-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-honey-500 text-white shadow-md">
              <Hexagon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-earth-900 dark:text-honey-400">
                مركز الشعبي
              </h1>
              <p className="text-xs text-stone-500 dark:text-stone-400">
                للعسل والحُمّر البلدي
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-earth-800 lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActivePage(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-honey-500 text-white shadow-sm'
                    : 'text-stone-700 dark:text-stone-300 hover:bg-honey-50 dark:hover:bg-earth-800'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-stone-200 dark:border-earth-800 bg-honey-50/60 dark:bg-earth-950/60 text-center space-y-0.5">
          <p className="text-sm font-bold text-earth-900 dark:text-honey-400">
            مركز الشعبي
          </p>
          <p className="text-xs font-semibold text-stone-600 dark:text-stone-300">
            تطوير: نزار الشعبي
          </p>
          <p className="text-[11px] text-stone-500 dark:text-stone-400">
            جميع الحقوق محفوظة لدى مركز الشعبي
          </p>
        </div>
      </aside>
    </>
  );
}


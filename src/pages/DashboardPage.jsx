import { ShoppingCart, Package, Users, TrendingUp, Calendar, Hexagon } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function DashboardPage({ onNavigate }) {
  const { data } = useData();
  const now = new Date();

  const isWithinDays = (dateStr, days) => {
    const diff = (now - new Date(dateStr)) / (1000 * 60 * 60 * 24);
    return diff <= days;
  };

  const calcProfits = (days) => {
    const filtered = data.sales.filter((s) => isWithinDays(s.date, days));
    let totalProfit = 0;
    let honeyProfit = 0;
    filtered.forEach((sale) => {
      sale.items?.forEach((item) => {
        const p = Number(item.profit || 0);
        totalProfit += p;
        if (item.category === 'honey') honeyProfit += p;
      });
    });
    return { totalProfit, honeyProfit };
  };

  const daily = calcProfits(1);
  const weekly = calcProfits(7);
  const monthly = calcProfits(30);
  const yearly = calcProfits(365);

  const todaySales = data.sales
    .filter((s) => isWithinDays(s.date, 1))
    .reduce((sum, s) => sum + Number(s.total || 0), 0);

  const totalDebts = data.customers.reduce((sum, c) => sum + Number(c.debt || 0), 0);

  const stats = [
    { label: 'مبيعات اليوم', value: `${todaySales.toLocaleString()} ر.ي`, icon: ShoppingCart },
    { label: 'إجمالي المنتجات', value: `${data.products.length} منتج`, icon: Package },
    { label: 'إجمالي الديون (الآجل)', value: `${totalDebts.toLocaleString()} ر.ي`, icon: Users },
    { label: 'ربح اليوم', value: `${daily.totalProfit.toLocaleString()} ر.ي`, icon: TrendingUp },
  ];

  const profitPeriods = [
    { id: 'daily', label: 'الربح اليومي', ...daily },
    { id: 'weekly', label: 'الربح الأسبوعي', ...weekly },
    { id: 'monthly', label: 'الربح الشهري', ...monthly },
    { id: 'yearly', label: 'الربح السنوي', ...yearly },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-stone-500 dark:text-stone-400">
                  {stat.label}
                </span>
                <div className="p-2.5 rounded-xl bg-honey-100 dark:bg-earth-800 text-honey-600 dark:text-honey-400">
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-2xl font-extrabold text-earth-900 dark:text-white">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* آخر الفواتير */}
      <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold">آخر الفواتير المسجلة</h3>
          <button
            onClick={() => onNavigate('sales')}
            className="px-3.5 py-1.5 rounded-xl bg-honey-500 text-white text-xs font-bold"
          >
            + فاتورة جديدة
          </button>
        </div>

        {data.sales.length === 0 ? (
          <p className="py-8 text-center text-sm text-stone-400">لا توجد فواتير مسجلة حتى الآن</p>
        ) : (
          <div className="divide-y divide-stone-200 dark:divide-earth-800">
            {data.sales.slice(0, 5).map((s) => (
              <div key={s.id} className="py-3 flex items-center justify-between text-sm">
                <div>
                  <p className="font-bold">{s.customerName}</p>
                  <p className="text-xs text-stone-500">
                    {new Date(s.date).toLocaleDateString('ar-YE')} • {s.paymentType === 'debt' ? 'آجل' : 'نقدي'}
                  </p>
                </div>
                <span className="font-extrabold text-honey-600 dark:text-honey-400">
                  {Number(s.total).toLocaleString()} ر.ي
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* قسم الأرباح بالأسفل */}
      <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-honey-500" />
          <h3 className="text-base font-extrabold">ملخص الأرباح (يومي • أسبوعي • شهري • سنوي)</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {profitPeriods.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-2xl bg-stone-50 dark:bg-earth-950 border border-stone-200 dark:border-earth-800 space-y-3"
            >
              <p className="text-sm font-extrabold text-honey-600 dark:text-honey-400">
                {p.label}
              </p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-500 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-emerald-500" />
                  إجمالي الأرباح
                </span>
                <span className="font-extrabold">{p.totalProfit.toLocaleString()} ر.ي</span>
              </div>
              <div className="flex items-center justify-between text-sm pt-2 border-t border-stone-200 dark:border-earth-800">
                <span className="text-stone-500 flex items-center gap-1.5">
                  <Hexagon className="w-4 h-4 text-honey-500" />
                  ربح العسل
                </span>
                <span className="font-extrabold text-honey-600 dark:text-honey-400">
                  {p.honeyProfit.toLocaleString()} ر.ي
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


import { TrendingUp, TrendingDown, Wallet, Hexagon, ShoppingCart } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function ProfitLossPage() {
  const { data } = useData();

  const totalSales = data.sales.reduce((sum, s) => sum + Number(s.total || 0), 0);
  const grossProfit = data.sales.reduce((sum, s) => sum + Number(s.profit || 0), 0);
  const totalCost = totalSales - grossProfit;

  let honeyProfit = 0;
  data.sales.forEach((s) => {
    s.items?.forEach((i) => {
      if (i.category === 'honey') honeyProfit += Number(i.profit || 0);
    });
  });

  const totalExpenses = data.expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const netProfit = grossProfit - totalExpenses;
  const isProfit = netProfit >= 0;

  return (
    <div className="space-y-6">
      {/* بطاقة صافي الربح أو الخسارة */}
      <div
        className={`p-6 rounded-2xl border text-center space-y-2 ${
          isProfit
            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900'
            : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-900'
        }`}
      >
        <div className="flex items-center justify-center gap-2">
          {isProfit ? (
            <TrendingUp className="w-7 h-7 text-emerald-600" />
          ) : (
            <TrendingDown className="w-7 h-7 text-red-600" />
          )}
          <h3 className="text-base font-extrabold">
            {isProfit ? 'صافي الربح الإجمالي' : 'صافي الخسارة'}
          </h3>
        </div>
        <p
          className={`text-3xl font-extrabold ${
            isProfit ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
          }`}
        >
          {netProfit.toLocaleString()} ر.ي
        </p>
        <p className="text-xs text-stone-500">
          (إجمالي ربح المبيعات − إجمالي المصروفات)
        </p>
      </div>

      {/* التفاصيل */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500 font-bold">إجمالي المبيعات</p>
            <p className="text-xl font-extrabold mt-1">{totalSales.toLocaleString()} ر.ي</p>
          </div>
          <ShoppingCart className="w-6 h-6 text-honey-500" />
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500 font-bold">تكلفة البضاعة المباعة</p>
            <p className="text-xl font-extrabold mt-1">{totalCost.toLocaleString()} ر.ي</p>
          </div>
          <TrendingDown className="w-6 h-6 text-stone-400" />
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500 font-bold">إجمالي ربح العسل</p>
            <p className="text-xl font-extrabold text-honey-600 dark:text-honey-400 mt-1">
              {honeyProfit.toLocaleString()} ر.ي
            </p>
          </div>
          <Hexagon className="w-6 h-6 text-honey-500" />
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500 font-bold">إجمالي المصروفات</p>
            <p className="text-xl font-extrabold text-red-600 dark:text-red-400 mt-1">
              {totalExpenses.toLocaleString()} ر.ي
            </p>
          </div>
          <Wallet className="w-6 h-6 text-red-500" />
        </div>
      </div>
    </div>
  );
}


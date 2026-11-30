import { useState } from 'react';
import { FileBarChart, Printer, Trash2, Search } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function ReportsPage() {
  const { data, deleteSale } = useData();
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredSales = data.sales.filter((s) => {
    const matchesSearch =
      s.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      s.items?.some((i) => i.name.toLowerCase().includes(search.toLowerCase()));
    const matchesType = filterType === 'all' || s.paymentType === filterType;
    return matchesSearch && matchesType;
  });

  const cashTotal = data.sales
    .filter((s) => s.paymentType === 'cash')
    .reduce((sum, s) => sum + Number(s.total || 0), 0);

  const debtTotal = data.sales
    .filter((s) => s.paymentType === 'debt')
    .reduce((sum, s) => sum + Number(s.total || 0), 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800">
          <p className="text-xs text-stone-500 font-bold">عدد الفواتير الكلي</p>
          <p className="text-2xl font-extrabold mt-1">{data.sales.length} فاتورة</p>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800">
          <p className="text-xs text-stone-500 font-bold">إجمالي المبيعات النقدية</p>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
            {cashTotal.toLocaleString()} ر.ي
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800">
          <p className="text-xs text-stone-500 font-bold">إجمالي المبيعات الآجلة</p>
          <p className="text-2xl font-extrabold text-red-600 dark:text-red-400 mt-1">
            {debtTotal.toLocaleString()} ر.ي
          </p>
        </div>
      </div>

      {/* شريط البحث والفلترة */}
      <div className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex flex-col sm:flex-row gap-3 justify-between">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-stone-400 absolute right-3 top-3" />
          <input
            type="text"
            placeholder="ابحث باسم العميل أو الصنف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pr-9 pl-3 py-2 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-xs font-bold"
          >
            <option value="all">جميع الفواتير</option>
            <option value="cash">النقدية فقط</option>
            <option value="debt">الآجلة فقط</option>
          </select>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-honey-500 text-white text-xs font-bold"
          >
            <Printer className="w-4 h-4" />
            طباعة
          </button>
        </div>
      </div>

      {/* سجل الفواتير */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <FileBarChart className="w-5 h-5 text-honey-500" />
          <h3 className="font-bold text-base">سجل الفواتير التفصيلي ({filteredSales.length})</h3>
        </div>

        {filteredSales.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-earth-900 border border-dashed border-stone-300 dark:border-earth-800 text-sm text-stone-400">
            لا توجد فواتير مطابقة للبحث
          </div>
        ) : (
          filteredSales.map((s) => (
            <div
              key={s.id}
              className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-start justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm">{s.customerName}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      s.paymentType === 'debt'
                        ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                        : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {s.paymentType === 'debt' ? 'آجل' : 'نقدي'}
                  </span>
                </div>
                <p className="text-xs text-stone-500">
                  {new Date(s.date).toLocaleString('ar-YE')}
                </p>
                <p className="text-xs text-stone-600 dark:text-stone-300">
                  الأصناف: {s.items?.map((i) => `${i.name} (${i.weightGrams} جم)`).join('، ')}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-left">
                  <p className="font-extrabold text-sm text-honey-600 dark:text-honey-400">
                    {Number(s.total).toLocaleString()} ر.ي
                  </p>
                  <p className="text-[11px] text-emerald-600">
                    ربح: {Number(s.profit || 0).toLocaleString()} ر.ي
                  </p>
                </div>
                <button
                  onClick={() => deleteSale(s.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-xl"
                  title="حذف الفاتورة"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


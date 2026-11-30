import { useState } from 'react';
import { Users, Plus, CheckCircle2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function CustomersPage() {
  const { data, addCustomer, payCustomerDebt } = useData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [debt, setDebt] = useState('');
  const [payAmounts, setPayAmounts] = useState({});

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addCustomer({
      name: name.trim(),
      phone: phone.trim(),
      debt: Number(debt || 0),
    });
    setName('');
    setPhone('');
    setDebt('');
  };

  const handlePay = (id) => {
    const amount = Number(payAmounts[id] || 0);
    if (amount <= 0) return;
    payCustomerDebt(id, amount);
    setPayAmounts((prev) => ({ ...prev, [id]: '' }));
  };

  const totalDebts = data.customers.reduce((sum, c) => sum + Number(c.debt || 0), 0);

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-honey-500" />
            <h3 className="font-bold text-base">إضافة عميل / دين جديد</h3>
          </div>
          <span className="text-xs font-extrabold text-red-600 dark:text-red-400">
            إجمالي الديون: {totalDebts.toLocaleString()} ر.ي
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="اسم العميل"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            required
          />
          <input
            type="tel"
            placeholder="رقم الهاتف (اختياري)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <input
            type="number"
            placeholder="مبلغ الدين (ر.ي)"
            value={debt}
            onChange={(e) => setDebt(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
          >
            <Plus className="w-4 h-4" />
            حفظ العميل
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {data.customers.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-earth-900 border border-dashed border-stone-300 dark:border-earth-800 text-sm text-stone-400">
            لا يوجد عملاء أو ديون مسجلة حالياً
          </div>
        ) : (
          data.customers.map((c) => (
            <div
              key={c.id}
              className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-extrabold text-sm">{c.name}</p>
                {c.phone && <p className="text-xs text-stone-500">{c.phone}</p>}
                <p className={`text-sm font-extrabold mt-1 ${c.debt > 0 ? 'text-red-600 dark:text-red-400' : 'text-emerald-600'}`}>
                  {c.debt > 0 ? `عليه: ${Number(c.debt).toLocaleString()} ر.ي` : 'خالص (لا يوجد دين)'}
                </p>
              </div>

              {c.debt > 0 && (
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="مبلغ السداد"
                    value={payAmounts[c.id] || ''}
                    onChange={(e) => setPayAmounts((prev) => ({ ...prev, [c.id]: e.target.value }))}
                    className="w-32 px-3 py-2 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-xs"
                  />
                  <button
                    onClick={() => handlePay(c.id)}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    سداد
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}


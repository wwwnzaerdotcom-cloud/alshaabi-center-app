import { useState } from 'react';
import { Truck, Plus, CheckCircle2, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function SuppliersPage() {
  const { data, addSupplier, paySupplierDebt, deleteSupplier } = useData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [balance, setBalance] = useState('');
  const [payAmounts, setPayAmounts] = useState({});

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    addSupplier({
      name: name.trim(),
      phone: phone.trim(),
      notes: notes.trim(),
      balance: Number(balance || 0),
    });
    setName('');
    setPhone('');
    setNotes('');
    setBalance('');
  };

  const handlePay = (id) => {
    const amount = Number(payAmounts[id] || 0);
    if (amount <= 0) return;
    paySupplierDebt(id, amount);
    setPayAmounts((prev) => ({ ...prev, [id]: '' }));
  };

  const totalOwed = data.suppliers.reduce((sum, s) => sum + Number(s.balance || 0), 0);

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-honey-500" />
            <h3 className="font-bold text-base">إضافة مورد / نحّال جديد</h3>
          </div>
          <span className="text-xs font-extrabold text-amber-600 dark:text-amber-400">
            مستحقات الموردين: {totalOwed.toLocaleString()} ر.ي
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            placeholder="اسم المورد أو النحّال"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            required
          />
          <input
            type="tel"
            placeholder="رقم الهاتف"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <input
            type="text"
            placeholder="نوع التوريد (عسل سدر، حُمّر...)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <input
            type="number"
            placeholder="المبلغ المستحق له (ر.ي)"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
          >
            <Plus className="w-4 h-4" />
            حفظ المورد
          </button>
        </div>
      </form>

      <div className="space-y-3">
        {data.suppliers.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-earth-900 border border-dashed border-stone-300 dark:border-earth-800 text-sm text-stone-400">
            لا يوجد موردون مسجلون حالياً
          </div>
        ) : (
          data.suppliers.map((s) => (
            <div
              key={s.id}
              className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <p className="font-extrabold text-sm">{s.name}</p>
                <p className="text-xs text-stone-500">
                  {s.notes && <span>{s.notes} • </span>}
                  {s.phone}
                </p>
                <p className={`text-sm font-extrabold mt-1 ${s.balance > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600'}`}>
                  {s.balance > 0 ? `له عندنا: ${Number(s.balance).toLocaleString()} ر.ي` : 'خالص (لا توجد مستحقات)'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {s.balance > 0 && (
                  <>
                    <input
                      type="number"
                      placeholder="مبلغ الدفع"
                      value={payAmounts[s.id] || ''}
                      onChange={(e) => setPayAmounts((prev) => ({ ...prev, [s.id]: e.target.value }))}
                      className="w-28 px-3 py-2 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-xs"
                    />
                    <button
                      onClick={() => handlePay(s.id)}
                      className="flex items-center gap-1 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      تسديد
                    </button>
                  </>
                )}
                <button
                  onClick={() => deleteSupplier(s.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-xl"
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


import { useState } from 'react';
import { Wallet, ShoppingBag, Plus } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function TransactionsPage({ type }) {
  const { data, addExpense, addPurchase } = useData();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const isExpense = type === 'expenses';
  const list = isExpense ? data.expenses : data.purchases;
  const total = list.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title.trim() || !amount) return;
    const item = { title: title.trim(), amount: Number(amount) };
    if (isExpense) addExpense(item);
    else addPurchase(item);
    setTitle('');
    setAmount('');
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {isExpense ? <Wallet className="w-5 h-5 text-honey-500" /> : <ShoppingBag className="w-5 h-5 text-honey-500" />}
            <h3 className="font-bold text-base">
              {isExpense ? 'تسجيل مصروف جديد' : 'تسجيل فاتورة مشتريات'}
            </h3>
          </div>
          <span className="text-xs font-extrabold text-honey-600 dark:text-honey-400">
            الإجمالي: {total.toLocaleString()} ر.ي
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder={isExpense ? 'البيان (إيجار، كهرباء، مواصلات...)' : 'الصنف المشترى (عسل سدر، حُمّر...)'}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            required
          />
          <input
            type="number"
            placeholder="المبلغ (ر.ي)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            required
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
          >
            <Plus className="w-4 h-4" />
            حفظ
          </button>
        </div>
      </form>

      <div className="space-y-2.5">
        {list.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-earth-900 border border-dashed border-stone-300 dark:border-earth-800 text-sm text-stone-400">
            لا توجد سجلات حتى الآن
          </div>
        ) : (
          list.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-sm">{item.title}</p>
                <p className="text-xs text-stone-500">
                  {new Date(item.date).toLocaleDateString('ar-YE')}
                </p>
              </div>
              <span className="font-extrabold text-sm text-honey-600 dark:text-honey-400">
                {Number(item.amount).toLocaleString()} ر.ي
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


import { useState } from 'react';
import { Package, Plus, Trash2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function ProductsPage() {
  const { data, addProduct, deleteProduct } = useData();
  const [name, setName] = useState('');
  const [category, setCategory] = useState('honey');
  const [costPerKilo, setCostPerKilo] = useState('');
  const [pricePerKilo, setPricePerKilo] = useState('');
  const [stockKilos, setStockKilos] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name.trim() || !pricePerKilo) return;
    addProduct({
      name: name.trim(),
      category,
      costPerKilo: Number(costPerKilo || 0),
      pricePerKilo: Number(pricePerKilo),
      stockGrams: Math.round(Number(stockKilos || 0) * 1000),
    });
    setName('');
    setCostPerKilo('');
    setPricePerKilo('');
    setStockKilos('');
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleAdd}
        className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Package className="w-5 h-5 text-honey-500" />
          <h3 className="font-bold text-base">إضافة منتج جديد للمخزون</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input
            type="text"
            placeholder="اسم المنتج (مثال: عسل سدر ملكي)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm font-bold"
          >
            <option value="honey">عسل</option>
            <option value="tamarind">حُمّر بلدي</option>
            <option value="other">منتجات أخرى</option>
          </select>
          <input
            type="number"
            placeholder="سعر الشراء / التكلفة للكيلو (ر.ي)"
            value={costPerKilo}
            onChange={(e) => setCostPerKilo(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <input
            type="number"
            placeholder="سعر البيع للكيلو (ر.ي)"
            value={pricePerKilo}
            onChange={(e) => setPricePerKilo(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            required
          />
          <input
            type="number"
            step="0.1"
            placeholder="الكمية المتوفرة (بالكيلو)"
            value={stockKilos}
            onChange={(e) => setStockKilos(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
          >
            <Plus className="w-4 h-4" />
            حفظ المنتج
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <h3 className="font-bold text-base">قائمة المنتجات ({data.products.length})</h3>
        {data.products.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-white dark:bg-earth-900 border border-dashed border-stone-300 dark:border-earth-800 text-sm text-stone-400">
            لا توجد منتجات مسجلة بعد — أضف أول صنف من الأعلى
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.products.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm">{p.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-honey-100 dark:bg-earth-800 text-honey-700 dark:text-honey-400 font-bold">
                      {p.category === 'honey' ? 'عسل' : p.category === 'tamarind' ? 'حُمّر' : 'أخرى'}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 mt-1">
                    البيع: <strong>{Number(p.pricePerKilo).toLocaleString()} ر.ي</strong> | التكلفة: {Number(p.costPerKilo).toLocaleString()} ر.ي
                  </p>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-0.5">
                    المتوفر بالمخزون: {(Number(p.stockGrams || 0) / 1000).toFixed(2)} كيلو
                  </p>
                </div>
                <button
                  onClick={() => deleteProduct(p.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-xl"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


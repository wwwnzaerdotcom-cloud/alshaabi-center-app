import { useState } from 'react';
import { Plus, Trash2, Printer, Share2, Scale, CheckCircle2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function SalesPage() {
  const { data, addSale } = useData();
  const [selectedProdId, setSelectedProdId] = useState('');
  const [productName, setProductName] = useState('');
  const [category, setCategory] = useState('honey');
  const [costPerKilo, setCostPerKilo] = useState(0);
  const [pricePerKilo, setPricePerKilo] = useState('');
  const [weightGrams, setWeightGrams] = useState(1000);
  const [manualPrice, setManualPrice] = useState('');
  const [cart, setCart] = useState([]);
  const [paymentType, setPaymentType] = useState('cash');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  const handleSelectProduct = (id) => {
    setSelectedProdId(id);
    const prod = data.products.find((p) => p.id === id);
    if (prod) {
      setProductName(prod.name);
      setCategory(prod.category);
      setCostPerKilo(Number(prod.costPerKilo || 0));
      setPricePerKilo(prod.pricePerKilo);
    }
  };

  const calculatedPrice = pricePerKilo
    ? Math.round((Number(pricePerKilo) / 1000) * Number(weightGrams))
    : 0;
  const finalItemPrice = manualPrice !== '' ? Number(manualPrice) : calculatedPrice;
  const itemCost = Math.round((Number(costPerKilo) / 1000) * Number(weightGrams));

  const addItem = (e) => {
    e.preventDefault();
    if (!productName.trim() || finalItemPrice <= 0) return;
    setCart([
      ...cart,
      {
        id: Date.now(),
        productId: selectedProdId || null,
        name: productName.trim(),
        category,
        weightGrams: Number(weightGrams),
        price: finalItemPrice,
        cost: itemCost,
        profit: finalItemPrice - itemCost,
      },
    ]);
    setSelectedProdId('');
    setProductName('');
    setPricePerKilo('');
    setCostPerKilo(0);
    setWeightGrams(1000);
    setManualPrice('');
  };

  const totalYER = cart.reduce((sum, i) => sum + i.price, 0);
  const totalProfit = cart.reduce((sum, i) => sum + i.profit, 0);

  const handleSaveInvoice = () => {
    if (cart.length === 0) return;
    if (paymentType === 'debt' && !customerName.trim()) {
      alert('الرجاء كتابة اسم العميل للفاتورة الآجلة');
      return;
    }
    addSale({
      items: cart,
      total: totalYER,
      profit: totalProfit,
      paymentType,
      customerName: customerName.trim() || 'عميل نقدي',
      customerPhone,
    });
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setSavedMsg('تم حفظ الفاتورة وتحديث المخزون والأرباح بنجاح!');
    setTimeout(() => setSavedMsg(''), 3500);
  };

  const shareWhatsApp = () => {
    if (cart.length === 0) return;
    const lines = cart.map(
      (i) => `- ${i.name} (${i.weightGrams} جم): ${i.price.toLocaleString()} ر.ي`
    );
    const text = `*فاتورة مركز الشعبي للعسل والحُمّر*\n${lines.join('\n')}\n*الإجمالي:* ${totalYER.toLocaleString()} ر.ي\nشكراً لتعاملكم معنا!`;
    window.open(`https://wa.me/${customerPhone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {savedMsg && (
        <div className="p-3.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-sm font-bold flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5" />
          {savedMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form
          onSubmit={addItem}
          className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-honey-500" />
            <h3 className="font-bold text-base">إضافة صنف للفاتورة</h3>
          </div>

          {data.products.length > 0 && (
            <select
              value={selectedProdId}
              onChange={(e) => handleSelectProduct(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-honey-400 bg-honey-50/50 dark:bg-earth-950 text-sm font-bold"
            >
              <option value="">-- اختر من منتجاتك المحفوظة (أو اكتب يدوياً) --</option>
              {data.products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({Number(p.pricePerKilo).toLocaleString()} ر.ي/كيلو)
                </option>
              ))}
            </select>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="اسم المنتج"
              className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            />
            <input
              type="number"
              value={pricePerKilo}
              onChange={(e) => setPricePerKilo(e.target.value)}
              placeholder="سعر الكيلو (ر.ي)"
              className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: 'كيلو (1000 جم)', val: 1000 },
              { label: 'نصف كيلو', val: 500 },
              { label: 'ربع كيلو', val: 250 },
              { label: '100 جم', val: 100 },
            ].map((w) => (
              <button
                type="button"
                key={w.val}
                onClick={() => setWeightGrams(w.val)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                  weightGrams === w.val
                    ? 'bg-honey-500 text-white border-honey-500'
                    : 'border-stone-300 dark:border-earth-800'
                }`}
              >
                {w.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="number"
              value={weightGrams}
              onChange={(e) => setWeightGrams(e.target.value)}
              placeholder="الوزن بالجرام"
              className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            />
            <input
              type="number"
              value={manualPrice}
              onChange={(e) => setManualPrice(e.target.value)}
              placeholder={`السعر: ${calculatedPrice.toLocaleString()}`}
              className="px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
            >
              <Plus className="w-4 h-4" />
              إضافة ({finalItemPrice.toLocaleString()})
            </button>
          </div>
        </form>

        {/* السلة وحفظ الفاتورة */}
        <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <h3 className="font-bold text-base">ملخص الفاتورة</h3>
            {cart.length === 0 ? (
              <p className="py-8 text-center text-xs text-stone-400 border-2 border-dashed border-stone-200 dark:border-earth-800 rounded-xl">
                السلة فارغة
              </p>
            ) : (
              <ul className="divide-y divide-stone-200 dark:divide-earth-800 max-h-52 overflow-y-auto">
                {cart.map((item) => (
                  <li key={item.id} className="py-2 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-bold">{item.name}</p>
                      <p className="text-xs text-stone-500">{item.weightGrams} جم</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-honey-600">{item.price.toLocaleString()}</span>
                      <button onClick={() => setCart(cart.filter((i) => i.id !== item.id))} className="text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPaymentType('cash')}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  paymentType === 'cash' ? 'bg-emerald-600 text-white border-emerald-600' : 'border-stone-300 dark:border-earth-800'
                }`}
              >
                دفع نقدي (كاش)
              </button>
              <button
                type="button"
                onClick={() => setPaymentType('debt')}
                className={`py-2 rounded-xl text-xs font-bold border ${
                  paymentType === 'debt' ? 'bg-red-600 text-white border-red-600' : 'border-stone-300 dark:border-earth-800'
                }`}
              >
                آجل (دين)
              </button>
            </div>

            <input
              type="text"
              placeholder={paymentType === 'debt' ? 'اسم العميل (إجباري للآجل)' : 'اسم العميل (اختياري)'}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-xs"
            />
            <input
              type="tel"
              placeholder="رقم واتساب العميل (اختياري)"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-xs"
            />
          </div>

          <div className="pt-3 border-t border-stone-200 dark:border-earth-800 space-y-2.5">
            <div className="flex justify-between font-extrabold text-base">
              <span>الإجمالي:</span>
              <span className="text-honey-600 dark:text-honey-400">{totalYER.toLocaleString()} ر.ي</span>
            </div>

            <button
              onClick={handleSaveInvoice}
              disabled={cart.length === 0}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm"
            >
              حفظ وإتمام الفاتورة
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-stone-100 dark:bg-earth-800 text-xs font-bold"
              >
                <Printer className="w-4 h-4" />
                طباعة
              </button>
              <button
                type="button"
                onClick={shareWhatsApp}
                className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold"
              >
                <Share2 className="w-4 h-4" />
                واتساب
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


import { createContext, useContext, useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from './AuthContext';

const DataContext = createContext();

const DEFAULT_DATA = {
  products: [],
  sales: [],
  customers: [],
  suppliers: [],
  expenses: [],
  purchases: [],
  settings: {
    storeName: 'مركز الشعبي للعسل والحُمّر البلدي',
    phone: '',
    currency: 'ر.ي',
  },
};

export function DataProvider({ children }) {
  const { user } = useAuth();
  const [data, setData] = useState(DEFAULT_DATA);

  const storageKey = user ? `alshaabi_data_${user.uid}` : null;

  useEffect(() => {
    if (!user || !storageKey) {
      setData(DEFAULT_DATA);
      return;
    }

    const localRaw = localStorage.getItem(storageKey);
    if (localRaw) {
      try {
        setData({ ...DEFAULT_DATA, ...JSON.parse(localRaw) });
      } catch {}
    }

    getDoc(doc(db, 'user_data', user.uid))
      .then((snap) => {
        if (snap.exists()) {
          const cloudData = { ...DEFAULT_DATA, ...snap.data() };
          setData(cloudData);
          localStorage.setItem(storageKey, JSON.stringify(cloudData));
        }
      })
      .catch(() => {});
  }, [user, storageKey]);

  const saveData = (updater) => {
    setData((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      if (storageKey) {
        localStorage.setItem(storageKey, JSON.stringify(next));
      }
      if (user) {
        setDoc(doc(db, 'user_data', user.uid), next).catch(() => {});
      }
      return next;
    });
  };

  // --- المنتجات ---
  const addProduct = (product) => {
    saveData((prev) => ({
      ...prev,
      products: [{ ...product, id: Date.now().toString() }, ...prev.products],
    }));
  };

  const deleteProduct = (id) => {
    saveData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  // --- المبيعات ---
  const addSale = (sale) => {
    const newSale = { ...sale, id: Date.now().toString(), date: new Date().toISOString() };
    saveData((prev) => {
      const updatedProducts = prev.products.map((prod) => {
        const soldItems = sale.items.filter((i) => i.productId === prod.id);
        if (soldItems.length === 0) return prod;
        const totalGramsSold = soldItems.reduce((sum, i) => sum + Number(i.weightGrams || 0), 0);
        return {
          ...prod,
          stockGrams: Math.max(0, Number(prod.stockGrams || 0) - totalGramsSold),
        };
      });

      let updatedCustomers = prev.customers;
      if (sale.paymentType === 'debt' && sale.customerName?.trim()) {
        const existing = prev.customers.find(
          (c) => c.name.trim() === sale.customerName.trim()
        );
        if (existing) {
          updatedCustomers = prev.customers.map((c) =>
            c.id === existing.id
              ? { ...c, debt: Number(c.debt || 0) + Number(sale.total) }
              : c
          );
        } else {
          updatedCustomers = [
            {
              id: Date.now().toString(),
              name: sale.customerName.trim(),
              phone: sale.customerPhone || '',
              debt: Number(sale.total),
            },
            ...prev.customers,
          ];
        }
      }

      return {
        ...prev,
        products: updatedProducts,
        customers: updatedCustomers,
        sales: [newSale, ...prev.sales],
      };
    });
  };

  const deleteSale = (id) => {
    saveData((prev) => ({
      ...prev,
      sales: prev.sales.filter((s) => s.id !== id),
    }));
  };

  // --- العملاء والديون ---
  const addCustomer = (customer) => {
    saveData((prev) => ({
      ...prev,
      customers: [{ ...customer, id: Date.now().toString() }, ...prev.customers],
    }));
  };

  const payCustomerDebt = (id, amount) => {
    saveData((prev) => ({
      ...prev,
      customers: prev.customers.map((c) =>
        c.id === id ? { ...c, debt: Math.max(0, Number(c.debt || 0) - Number(amount)) } : c
      ),
    }));
  };

  // --- الموردون ---
  const addSupplier = (supplier) => {
    saveData((prev) => ({
      ...prev,
      suppliers: [{ ...supplier, id: Date.now().toString() }, ...prev.suppliers],
    }));
  };

  const paySupplierDebt = (id, amount) => {
    saveData((prev) => ({
      ...prev,
      suppliers: prev.suppliers.map((s) =>
        s.id === id ? { ...s, balance: Math.max(0, Number(s.balance || 0) - Number(amount)) } : s
      ),
    }));
  };

  const deleteSupplier = (id) => {
    saveData((prev) => ({
      ...prev,
      suppliers: prev.suppliers.filter((s) => s.id !== id),
    }));
  };

  // --- المصروفات والمشتريات ---
  const addExpense = (expense) => {
    saveData((prev) => ({
      ...prev,
      expenses: [
        { ...expense, id: Date.now().toString(), date: new Date().toISOString() },
        ...prev.expenses,
      ],
    }));
  };

  const addPurchase = (purchase) => {
    saveData((prev) => ({
      ...prev,
      purchases: [
        { ...purchase, id: Date.now().toString(), date: new Date().toISOString() },
        ...prev.purchases,
      ],
    }));
  };

  // --- الإعدادات والنسخ الاحتياطي ---
  const updateSettings = (newSettings) => {
    saveData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
  };

  const importBackup = (jsonData) => {
    saveData({ ...DEFAULT_DATA, ...jsonData });
  };

  return (
    <DataContext.Provider
      value={{
        data,
        addProduct,
        deleteProduct,
        addSale,
        deleteSale,
        addCustomer,
        payCustomerDebt,
        addSupplier,
        paySupplierDebt,
        deleteSupplier,
        addExpense,
        addPurchase,
        updateSettings,
        importBackup,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);


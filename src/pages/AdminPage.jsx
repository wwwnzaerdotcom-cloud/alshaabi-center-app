import { useEffect, useState } from 'react';
import { collection, getDocs, doc, updateDoc } from 'firebase/firestore';
import { ShieldCheck, CheckCircle2, Ban, RefreshCw } from 'lucide-react';
import { db, SUPER_ADMIN_EMAIL } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

export default function AdminPage() {
  const { userData } = useAuth();
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const snap = await getDocs(collection(db, 'users'));
      setUsersList(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userData?.role === 'super_admin') {
      fetchUsers();
    }
  }, [userData]);

  const updateUserAccess = async (uid, status, role) => {
    await updateDoc(doc(db, 'users', uid), { status, role });
    fetchUsers();
  };

  if (userData?.role !== 'super_admin') {
    return (
      <div className="p-8 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 text-center space-y-2">
        <Ban className="w-10 h-10 mx-auto text-red-500" />
        <h3 className="font-extrabold text-lg">صلاحية محصورة بالأدمن الرئيسي</h3>
        <p className="text-sm text-stone-500">لا يمكنك الوصول إلى إدارة المستخدمين والصلاحيات.</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-honey-500" />
          <h3 className="font-extrabold text-lg">إدارة المستخدمين وطلبات التفعيل</h3>
        </div>
        <button
          onClick={fetchUsers}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-earth-800 text-xs font-bold hover:bg-honey-100 dark:hover:bg-earth-800/80 transition"
        >
          <RefreshCw className="w-4 h-4" />
          تحديث
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-stone-500">جاري تحميل قائمة المستخدمين...</p>
      ) : (
        <div className="space-y-3">
          {usersList.map((u) => {
            const isMainAdmin =
              u.email?.toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase();
            return (
              <div
                key={u.id}
                className="p-4 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="font-bold text-sm">{u.name}</p>
                  <p className="text-xs text-stone-500">{u.email}</p>
                  <div className="flex gap-2 mt-1.5">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        u.status === 'approved'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {u.status === 'approved' ? 'مفعّل' : 'قيد الانتظار'}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-stone-100 dark:bg-earth-800">
                      {u.role === 'super_admin'
                        ? 'الأدمن الرئيسي'
                        : u.role === 'cashier'
                        ? 'كاشير / بائع'
                        : 'بدون صلاحية'}
                    </span>
                  </div>
                </div>

                {!isMainAdmin && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => updateUserAccess(u.id, 'approved', 'cashier')}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      تفعيل كاشير
                    </button>
                    <button
                      onClick={() => updateUserAccess(u.id, 'pending', 'pending')}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-100 dark:bg-red-950 text-red-600 dark:text-red-300 text-xs font-bold transition"
                    >
                      <Ban className="w-4 h-4" />
                      إيقاف
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}


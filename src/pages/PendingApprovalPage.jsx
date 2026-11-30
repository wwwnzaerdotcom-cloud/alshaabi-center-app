import { Clock, LogOut, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function PendingApprovalPage() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-stone-50 dark:bg-earth-950 text-earth-900 dark:text-stone-100">
      <div className="w-full max-w-md p-8 rounded-3xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 shadow-xl text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-honey-100 dark:bg-earth-800 text-honey-600 dark:text-honey-400 flex items-center justify-center">
          <Clock className="w-9 h-9" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-extrabold">حسابك قيد الانتظار</h2>
          <p className="text-sm text-stone-600 dark:text-stone-300">
            تم تسجيل طلبك في نظام <strong>مركز الشعبي</strong> بنجاح، لكن حسابك يحتاج إلى تفعيل وتحديد الصلاحية من قِبل الأدمن الرئيسي.
          </p>
          <p className="text-xs text-stone-400 dir-ltr">{user?.email}</p>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => window.location.reload()}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm transition"
          >
            <RefreshCw className="w-4 h-4" />
            تحديث الحالة
          </button>
          <button
            onClick={logout}
            className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-earth-800 hover:bg-stone-200 dark:hover:bg-earth-800/80 font-bold text-sm transition"
          >
            <LogOut className="w-4 h-4" />
            خروج
          </button>
        </div>
      </div>
    </div>
  );
}


import { useState } from 'react';
import { Hexagon, WifiOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { loginOffline, loginWithGoogle } = useAuth();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleOfflineLogin = (e) => {
    e.preventDefault();
    loginOffline(name || 'مركز الشعبي');
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await loginWithGoogle();
    } catch {
      setError('تعذر الدخول بحساب Google (تأكد من الاتصال بالإنترنت أو استخدم الدخول بدون نت).');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-stone-50 dark:bg-earth-950 text-earth-900 dark:text-stone-100">
      <div className="w-full max-w-md p-6 rounded-3xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-honey-500 text-white flex items-center justify-center shadow-lg">
            <Hexagon className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-extrabold">مركز الشعبي</h1>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            نظام المحاسبة والمبيعات للعسل والحُمّر البلدي
          </p>
        </div>

        <form onSubmit={handleOfflineLogin} className="space-y-3">
          <input
            type="text"
            placeholder="اسم المحل أو البائع (اختياري)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
          />
          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition"
          >
            <WifiOff className="w-4 h-4" />
            الدخول السريع (يعمل بدون إنترنت 100%)
          </button>
        </form>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-stone-200 dark:border-earth-800 w-full" />
          <span className="bg-white dark:bg-earth-900 px-3 text-xs text-stone-400 absolute">أو</span>
        </div>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="w-full py-3 px-4 rounded-xl bg-stone-100 dark:bg-earth-800 hover:bg-stone-200 dark:hover:bg-earth-800/80 font-bold text-sm flex items-center justify-center gap-2 transition"
        >
          <LogIn className="w-4 h-4 text-honey-600" />
          تسجيل الدخول بحساب Google (للمزامنة السحابية)
        </button>

        {error && (
          <p className="text-xs text-center text-red-600 dark:text-red-400 font-semibold">
            {error}
          </p>
        )}

        <p className="text-[11px] text-center text-stone-400">
          تطوير: نزار الشعبي • جميع الحقوق محفوظة لمركز الشعبي
        </p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Hexagon, WifiOff, LogIn, UserPlus, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { loginOffline, loginWithEmail, registerWithEmail, loginWithGoogle } = useAuth();
  const isNativeApp = Boolean(window.Capacitor?.isNativePlatform?.());

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const translateError = (code) => {
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
      case 'auth/email-already-in-use':
        return 'هذا البريد مسجّل مسبقاً، اختر «تسجيل الدخول» بدلاً من إنشاء حساب.';
      case 'auth/weak-password':
        return 'كلمة المرور ضعيفة، يجب أن تكون 6 أحرف أو أرقام على الأقل.';
      case 'auth/invalid-email':
        return 'صيغة البريد الإلكتروني غير صحيحة.';
      case 'auth/network-request-failed':
        return 'لا يوجد اتصال بالإنترنت، يمكنك استخدام «الدخول السريع بدون نت» بالأسفل.';
      default:
        return 'تعذر تسجيل الدخول، تأكد من تفعيل البريد وكلمة المرور ومن اتصالك بالإنترنت.';
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return;
    setError('');
    setBusy(true);
    try {
      if (isRegister) {
        await registerWithEmail(name, email, password);
      } else {
        await loginWithEmail(email, password);
      }
    } catch (err) {
      setError(translateError(err?.code));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    try {
      await loginWithGoogle();
    } catch {
      setError('تعذر الدخول بحساب Google، استخدم البريد وكلمة المرور أو الدخول بدون نت.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 login-honey-bg text-earth-900 dark:text-stone-100">
      <div className="w-full max-w-md p-6 rounded-3xl bg-white/95 dark:bg-earth-900/95 backdrop-blur border border-stone-200 dark:border-earth-800 shadow-xl space-y-5">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-honey-500 text-white flex items-center justify-center shadow-lg">
            <Hexagon className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-extrabold">مركز الشعبي</h1>
          <p className="text-xs text-stone-500 dark:text-stone-400">
            نظام المحاسبة والمبيعات للعسل والحُمّر البلدي
          </p>
        </div>

        {/* التبديل بين تسجيل الدخول وإنشاء حساب */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-earth-950">
          <button
            type="button"
            onClick={() => { setIsRegister(false); setError(''); }}
            className={`py-2 rounded-lg text-xs font-extrabold transition ${
              !isRegister ? 'bg-honey-500 text-white shadow' : 'text-stone-500'
            }`}
          >
            تسجيل الدخول
          </button>
          <button
            type="button"
            onClick={() => { setIsRegister(true); setError(''); }}
            className={`py-2 rounded-lg text-xs font-extrabold transition ${
              isRegister ? 'bg-honey-500 text-white shadow' : 'text-stone-500'
            }`}
          >
            حساب جديد
          </button>
        </div>

        <form onSubmit={handleEmailAuth} className="space-y-3">
          {isRegister && (
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute right-3.5 top-3.5" />
              <input
                type="text"
                placeholder="الاسم أو اسم المحل"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pr-10 pl-3 py-3 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
                required
              />
            </div>
          )}

          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute right-3.5 top-3.5" />
            <input
              type="email"
              placeholder="البريد الإلكتروني (مثال: name@gmail.com)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pr-10 pl-3 py-3 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
              required
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute right-3.5 top-3.5" />
            <input
              type="password"
              placeholder="كلمة المرور (6 أحرف أو أكثر)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pr-10 pl-3 py-3 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            disabled={busy}
            className="w-full py-3 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 disabled:opacity-60 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition"
          >
            {isRegister ? <UserPlus className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
            {busy ? 'جاري المعالجة...' : isRegister ? 'إنشاء حساب والدخول' : 'دخول لحسابي السحابي'}
          </button>
        </form>

        {error && (
          <p className="text-xs text-center text-red-600 dark:text-red-400 font-bold bg-red-50 dark:bg-red-950/50 p-2.5 rounded-xl">
            {error}
          </p>
        )}

        <div className="relative flex items-center justify-center">
          <div className="border-t border-stone-200 dark:border-earth-800 w-full" />
          <span className="bg-white dark:bg-earth-900 px-3 text-xs text-stone-400 absolute">أو</span>
        </div>

        <button
          type="button"
          onClick={() => loginOffline(name || 'مركز الشعبي')}
          className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
        >
          <WifiOff className="w-4 h-4" />
          الدخول السريع (بدون إنترنت 100%)
        </button>

        {!isNativeApp && (
          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-earth-800 hover:bg-stone-200 dark:hover:bg-earth-800/80 font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <LogIn className="w-4 h-4 text-honey-600" />
            تسجيل الدخول بحساب Google (للمتصفح)
          </button>
        )}

        <p className="text-[11px] text-center text-stone-400">
          تطوير: نزار الشعبي • جميع الحقوق محفوظة لمركز الشعبي
        </p>
      </div>
    </div>
  );
}

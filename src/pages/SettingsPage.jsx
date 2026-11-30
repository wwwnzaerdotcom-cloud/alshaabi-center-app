import { useState } from 'react';
import {
  Settings,
  Smartphone,
  Monitor,
  Moon,
  Sun,
  Download,
  Store,
  CheckCircle2,
  Copy,
  Check,
  WifiOff,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';

export const APK_DOWNLOAD_URL =
  'https://github.com/wwwnzaerdotcom-cloud/alshaabi-center-app/raw/main/alshaabi-center.apk';

export default function SettingsPage({ isNativeApp }) {
  const { darkMode, toggleTheme } = useTheme();
  const { deviceMode, changeDeviceMode } = useAuth();
  const { data, updateSettings } = useData();

  const [storeName, setStoreName] = useState(data.settings?.storeName || 'مركز الشعبي');
  const [phone, setPhone] = useState(data.settings?.phone || '');
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({ storeName: storeName.trim(), phone: phone.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(APK_DOWNLOAD_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* قسم تحميل تطبيق الأندرويد بدون إنترنت */}
      <div className="p-5 rounded-2xl bg-gradient-to-l from-honey-500 to-honey-600 text-white shadow-md space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-white/20 shrink-0">
            <WifiOff className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-extrabold text-base">تطبيق مركز الشعبي (يعمل بدون إنترنت 100%)</h3>
            <p className="text-xs text-honey-100 mt-1 leading-relaxed">
              {isNativeApp
                ? 'أنت تستخدم تطبيق الأندرويد المثبّت حالياً. يمكنك تحديثه لأحدث إصدار أو نسخ رابط التحميل لمشاركته.'
                : 'حمّل التطبيق وثبّته على هاتفك الأندرويد لتسجيل المبيعات والفواتير في أي وقت بدون إنترنت.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={APK_DOWNLOAD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-earth-900 font-extrabold text-xs shadow hover:bg-stone-100 transition"
          >
            <Download className="w-4 h-4 text-honey-600" />
            {isNativeApp ? 'تحديث التطبيق (APK)' : 'تنزيل التطبيق بدون نت (APK)'}
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/20 hover:bg-white/30 text-white font-bold text-xs transition"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'تم نسخ الرابط!' : 'نسخ رابط التحميل'}
          </button>
        </div>
      </div>

      {/* إعدادات العرض والمظهر */}
      <div className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-honey-500" />
          <h3 className="font-bold text-base">إعدادات العرض والمظهر</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => changeDeviceMode(deviceMode === 'mobile' ? 'desktop' : 'mobile')}
            className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 dark:border-earth-800 hover:bg-stone-50 dark:hover:bg-earth-800 text-sm font-bold"
          >
            <span>وضع العرض الحالي:</span>
            <span className="flex items-center gap-1.5 text-honey-600 dark:text-honey-400">
              {deviceMode === 'mobile' ? <Smartphone className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
              {deviceMode === 'mobile' ? 'هاتف' : 'كمبيوتر'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-between p-3.5 rounded-xl border border-stone-200 dark:border-earth-800 hover:bg-stone-50 dark:hover:bg-earth-800 text-sm font-bold"
          >
            <span>المظهر:</span>
            <span className="flex items-center gap-1.5 text-honey-600 dark:text-honey-400">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              {darkMode ? 'الوضع الليلي' : 'الوضع النهاري'}
            </span>
          </button>
        </div>
      </div>

      {/* بيانات المركز والفواتير */}
      <form
        onSubmit={handleSave}
        className="p-5 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-4"
      >
        <div className="flex items-center gap-2">
          <Store className="w-5 h-5 text-honey-500" />
          <h3 className="font-bold text-base">بيانات المركز والفواتير</h3>
        </div>

        {saved && (
          <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            تم حفظ الإعدادات بنجاح!
          </div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-1">اسم المركز</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-stone-500 mb-1">رقم هاتف المركز</label>
            <input
              type="tel"
              placeholder="مثال: 770000000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 dark:border-earth-800 bg-stone-50 dark:bg-earth-950 text-sm"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-2.5 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
        >
          حفظ البيانات
        </button>
      </form>
    </div>
  );
}

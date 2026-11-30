import { Hexagon, ShieldCheck, Code2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 text-center space-y-5">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-honey-500 text-white flex items-center justify-center shadow-lg">
        <Hexagon className="w-9 h-9" />
      </div>
      <div>
        <h2 className="text-2xl font-extrabold text-earth-900 dark:text-honey-400">
          مركز الشعبي
        </h2>
        <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
          نظام المحاسبة والمبيعات والمخزون لمحل العسل والحُمّر البلدي في اليمن
        </p>
      </div>

      <div className="p-4 rounded-xl bg-honey-50 dark:bg-earth-950 border border-honey-400/30 space-y-1.5">
        <p className="font-bold text-earth-900 dark:text-honey-400">مركز الشعبي</p>
        <p className="text-sm font-semibold text-stone-700 dark:text-stone-300 flex items-center justify-center gap-1.5">
          <Code2 className="w-4 h-4 text-honey-500" />
          تطوير: نزار الشعبي
        </p>
        <p className="text-xs text-stone-500 dark:text-stone-400">
          جميع الحقوق محفوظة لدى مركز الشعبي
        </p>
      </div>

      <div className="flex items-center justify-center gap-2 text-xs text-stone-500 dark:text-stone-400">
        <ShieldCheck className="w-4 h-4 text-honey-500" />
        <span>الإصدار الأولي (المرحلة 1) — React + Tailwind CSS</span>
      </div>
    </div>
  );
}

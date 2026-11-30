import { Construction } from 'lucide-react';

export default function PlaceholderPage({ title }) {
  return (
    <div className="p-10 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 text-center space-y-3">
      <Construction className="w-12 h-12 mx-auto text-honey-500" />
      <h2 className="text-xl font-extrabold">{title}</h2>
      <p className="text-sm text-stone-500 dark:text-stone-400 max-w-md mx-auto">
        هذه الصفحة جاهزة ضمن هيكل النظام، وسيتم برمجتها وربطها بقاعدة البيانات في المراحل القادمة بعد مراجعة المرحلة الأولى.
      </p>
    </div>
  );
}

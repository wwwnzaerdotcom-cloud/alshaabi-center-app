import { useState } from 'react';
import { DatabaseBackup, Download, Upload, CheckCircle2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function BackupPage() {
  const { data, importBackup } = useData();
  const [msg, setMsg] = useState('');

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alshaabi-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg('تم تنزيل ملف النسخة الاحتياطية على جهازك بنجاح.');
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        importBackup(parsed);
        setMsg('تمت استعادة النسخة الاحتياطية بنجاح!');
      } catch {
        alert('ملف غير صالح، تأكد من اختيار ملف نسخة احتياطية صحيح.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-xl mx-auto p-6 rounded-2xl bg-white dark:bg-earth-900 border border-stone-200 dark:border-earth-800 space-y-5 text-center">
      <DatabaseBackup className="w-12 h-12 mx-auto text-honey-500" />
      <div>
        <h3 className="font-extrabold text-lg">النسخ الاحتياطي والاستعادة</h3>
        <p className="text-xs text-stone-500 mt-1">
          بياناتك محفوظة تلقائياً على جهازك (بدون نت) وفي السحابة، ويمكنك هنا حفظ نسخة كملف احتياطي.
        </p>
      </div>

      {msg && (
        <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center justify-center gap-1.5">
          <CheckCircle2 className="w-4 h-4" />
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          onClick={handleExport}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-honey-500 hover:bg-honey-600 text-white font-bold text-sm"
        >
          <Download className="w-4 h-4" />
          تنزيل نسخة احتياطية
        </button>

        <label className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-stone-100 dark:bg-earth-800 hover:bg-stone-200 dark:hover:bg-earth-800/80 font-bold text-sm cursor-pointer">
          <Upload className="w-4 h-4" />
          استعادة من ملف
          <input type="file" accept=".json" onChange={handleImport} className="hidden" />
        </label>
      </div>
    </div>
  );
}


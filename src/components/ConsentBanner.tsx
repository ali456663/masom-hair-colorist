import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const CONSENT_STORAGE_KEY = 'masom_privacy_consent_v1';

export function ConsentBanner() {
  const [visible, setVisible] = useState<boolean>(() => {
    try {
      return localStorage.getItem(CONSENT_STORAGE_KEY) === null;
    } catch {
      return true;
    }
  });

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors in restricted/private contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="اعلان حریم خصوصی و کوکی‌ها"
      className="fixed bottom-20 left-4 right-4 z-50 mx-auto max-w-2xl rounded-2xl border border-[#D4AF7A]/70 bg-[#2A211C]/95 p-4 text-[#FBF8F3] shadow-2xl backdrop-blur-md md:bottom-6 md:left-auto md:right-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF7A]" />
          <p className="text-xs leading-6 text-[#E3D8CC]">
            این وب‌سایت برای حفظ حریم خصوصی شما از کوکی‌های تبلیغاتی استفاده نمی‌کند و تنها تنظیمات
            ضروری نمایش و نقشه را ذخیره می‌کند.{' '}
            <Link to="/policies" className="font-bold text-[#D4AF7A] underline hover:text-white">
              مطالعه سیاست حریم خصوصی
            </Link>
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => handleChoice('essential')}
            className="rounded-xl border border-white/25 px-3 py-2 text-xs font-semibold text-[#E3D8CC] transition hover:bg-white/10"
          >
            فقط ضروری
          </button>
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="rounded-xl bg-[#D4AF7A] px-4 py-2 text-xs font-bold text-[#2A211C] transition hover:bg-[#DFC092]"
          >
            پذیرش
          </button>
        </div>
      </div>
    </aside>
  );
}

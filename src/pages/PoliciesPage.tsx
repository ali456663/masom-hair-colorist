import { Link } from 'react-router-dom';
import { ShieldCheck, CalendarClock, Lock, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BLEACH_SAFETY_NOTE } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

export function PoliciesPage() {
  usePageMeta(
    'قوانین رزرو، بیعانه، کنسلی و حریم خصوصی',
    'قوانین شفاف رزرو نوبت، پرداخت بیعانه، جابه‌جایی، کنسلی و حریم خصوصی در MASOM HAIR COLORIST دماوند و ابسرد.',
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">شفافیت و احترام متقابل</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          قوانین رزرو، کنسلی و حریم خصوصی
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          این قوانین برای نظم بیشتر، احترام به وقت همه مشتریان و ارائه خدمات با بالاترین کیفیت تنظیم
          شده است.
        </p>
      </div>

      <div className="mt-10 space-y-6">
        {/* Deposit & Cancellation — Exact respectful phrasing from spec */}
        <section className="rounded-3xl border border-[#D4AF7A]/70 bg-[#F3ECE1] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#2A211C]">
            <CalendarClock className="h-6 w-6 text-[#9A7142]" />
            <h2 className="text-xl font-bold">سیاست بیعانه، لغو و جابه‌جایی نوبت</h2>
          </div>
          <p className="mt-4 text-base leading-8 text-[#2A211C]">
            برای رزرو نوبت، بیعانه دریافت می‌شود. در صورت لغو نوبت کمتر از{' '}
            <strong>{siteConfig.cancellationHours} ساعت قبل</strong> یا عدم حضور، بیعانه قابل استرداد
            نیست و برای جبران زمان رزروشده محاسبه می‌شود. جابه‌جایی نوبت تا{' '}
            <strong>{siteConfig.cancellationHours} ساعت قبل</strong> امکان‌پذیر است.
          </p>
          <p className="mt-3 text-sm text-[#594A42]">{siteConfig.depositNote}</p>
        </section>

        {/* Consultation & Safety */}
        <section className="rounded-3xl border border-[#E7DCCE] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#2A211C]">
            <ShieldCheck className="h-6 w-6 text-[#9A7142]" />
            <h2 className="text-xl font-bold">اصول سلامت مو، مشاوره و تست حساسیت</h2>
          </div>
          <ul className="mt-4 list-disc space-y-2.5 pr-5 text-sm leading-7 text-[#594A42]">
            <li>
              تمامی خدمات دکلره و لایت «{BLEACH_SAFETY_NOTE}»
            </li>
            <li>
              لطفاً پیش از شروع کار، هرگونه سابقه حنا، رنگ مشکی پرکلاغی، شرابی، کراتین، پروتئین یا
              حساسیت پوستی را صادقانه اعلام کنید تا بهترین و ایمن‌ترین فرمول انتخاب شود.
            </li>
            <li>
              در صورت تأخیر بیش از ۲۰ دقیقه بدون هماهنگی قبلی، ممکن است برای حفظ نظم نوبت‌های بعدی
              نیاز به جابه‌جایی زمان شما باشد.
            </li>
          </ul>
        </section>

        {/* Privacy & Photos */}
        <section className="rounded-3xl border border-[#E7DCCE] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5 text-[#2A211C]">
            <Lock className="h-6 w-6 text-[#9A7142]" />
            <h2 className="text-xl font-bold">حریم خصوصی و رضایت انتشار تصاویر</h2>
          </div>
          <ul className="mt-4 list-disc space-y-2.5 pr-5 text-sm leading-7 text-[#594A42]">
            <li>
              اطلاعات تماس شما صرفاً برای هماهنگی نوبت و مشاوره استفاده می‌شود و در اختیار هیچ شخص یا
              مجموعه ثالثی قرار نمی‌گیرد.
            </li>
            <li>
              عکاسی و انتشار تصاویر قبل و بعد در وب‌سایت یا اینستاگرام تنها با رضایت کامل مشتری و بدون
              نمایش چهره انجام می‌گیرد.
            </li>
            <li>
              <strong>حداقل‌سازی و حق حذف داده‌ها (GDPR):</strong> اطلاعات تنها با رضایت شما و صرفاً
              تا زمان نیاز برای هماهنگی نوبت نگهداری می‌شود. هر زمان که بخواهید می‌توانید از طریق
              واتساپ یا ایمیل{' '}
              <a
                href="mailto:security@masomhaircolorist.ir"
                dir="ltr"
                className="font-semibold text-[#8A6234] underline"
              >
                security@masomhaircolorist.ir
              </a>{' '}
              درخواست حذف اطلاعات یا گزارش مسائل امنیتی را ارسال کنید.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7DCCE] bg-[#FBF8F3] p-5">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-[#2A211C]">
            <Sparkles className="h-4 w-4 text-[#9A7142]" />
            سوال دیگری درباره قوانین رزرو دارید؟
          </span>
          <Link
            to="/booking"
            className="rounded-full bg-[#2A211C] px-5 py-2.5 text-xs font-bold text-[#FBF8F3] hover:bg-[#3F312A]"
          >
            ادامه به صفحه رزرو نوبت
          </Link>
        </div>
      </div>
    </div>
  );
}

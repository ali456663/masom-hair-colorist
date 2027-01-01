import { Link } from 'react-router-dom';
import { ShieldCheck, Sparkles, HeartHandshake, MapPin, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutPage() {
  usePageMeta(
    'درباره من | MASOM HAIR COLORIST',
    'آشنایی با فلسفه کاری MASOM HAIR COLORIST؛ تخصص رنگ و لایت با اولویت سلامت و زیبایی مو در دماوند و ابسرد.',
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <p className="text-xs font-bold text-[#9A7142]">درباره ما</p>
          <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
            درباره <span className="font-brand tracking-wider" dir="ltr">{siteConfig.brandName}</span>
          </h1>
          <p className="text-lg font-semibold text-[#7A5935]">
            «{siteConfig.slogan}»
          </p>
          <p className="text-base leading-8 text-[#594A42]">
            {siteConfig.heroIntro}
          </p>
          <p className="text-sm leading-8 text-[#594A42]">
            در MASOM HAIR COLORIST، هر مو به‌صورت اختصاصی بررسی می‌شود. ما به جای نسخه‌های تکراری،
            فرمول رنگ و تکنیک لایت را متناسب با ساختار مو، رنگ چشم و تناژ پوست شما طراحی می‌کنیم تا
            در نهایت موهایی درخشان، لطیف و سالم داشته باشید.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#2A211C] px-6 py-3 text-sm font-bold text-[#FBF8F3] hover:bg-[#3F312A]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF7A]" />
              <span>مشاوره در واتساپ</span>
            </a>
            <Link
              to="/services"
              className="inline-flex items-center rounded-full border border-[#D4AF7A] bg-white px-6 py-3 text-sm font-bold text-[#2A211C] hover:bg-[#F3ECE1]"
            >
              مشاهده خدمات
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border border-[#E7DCCE] bg-[#2A211C] shadow-xl">
            <img
              src="./images/masom-portrait.jpg"
              alt="معصومه هیر کالریست — متخصص رنگ و لایت مو در دماوند و ابسرد"
              className="aspect-[4/4] w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      {/* Principles */}
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-[#E7DCCE] bg-white p-6">
          <ShieldCheck className="h-7 w-7 text-[#9A7142]" />
          <h2 className="mt-4 text-lg font-bold text-[#2A211C]">سلامت مو قبل از هر چیز</h2>
          <p className="mt-2 text-sm leading-7 text-[#594A42]">
            اگر دکلره یا رنگ خاصی به موی شما آسیب بزند، صادقانه جایگزین ایمن‌تر و زیباتر را پیشنهاد
            می‌دهیم. تست حساسیت و سلامت ساقه جزو اصول ثابت ماست.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E7DCCE] bg-white p-6">
          <Sparkles className="h-7 w-7 text-[#9A7142]" />
          <h2 className="mt-4 text-lg font-bold text-[#2A211C]">تکنیک‌های مدرن و به‌روز</h2>
          <p className="mt-2 text-sm leading-7 text-[#594A42]">
            از بالیاژ، امبره و سامبره تا بابی‌لایت، مانی‌پیکس و اصلاح زردی و نارنجی؛ تمام متدها با
            دقت بالا و نتیجه‌ای طبیعی و ماندگار اجرا می‌شوند.
          </p>
        </div>

        <div className="rounded-3xl border border-[#E7DCCE] bg-white p-6">
          <HeartHandshake className="h-7 w-7 text-[#9A7142]" />
          <h2 className="mt-4 text-lg font-bold text-[#2A211C]">فضای آرام در دماوند و ابسرد</h2>
          <p className="mt-2 text-sm leading-7 text-[#594A42]">
            نوبت‌دهی منظم و اختصاصی باعث می‌شود بدون شلوغی و عجله، تمام تمرکز روی زیبایی و آرامش
            شما در منطقه {siteConfig.locationShort} باشد.
          </p>
        </div>
      </div>

      <div className="mt-12 flex items-center gap-3 rounded-2xl border border-[#E7DCCE] bg-[#F3ECE1] p-5 text-sm text-[#2A211C]">
        <MapPin className="h-5 w-5 shrink-0 text-[#9A7142]" />
        <span>
          نشانی: <strong>{siteConfig.addressFull}</strong> — برای دریافت لوکیشن دقیق از صفحه{' '}
          <Link to="/contact" className="font-bold text-[#8A6234] underline">
            تماس و آدرس
          </Link>{' '}
          بازدید کنید.
        </span>
      </div>
    </div>
  );
}

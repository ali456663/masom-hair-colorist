import { Link } from 'react-router-dom';
import { Sparkles, MessageCircle, Instagram, CheckCircle2, Info } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

const pricingFactors = [
  'قد و حجم (پرپشتی) موهای شما',
  'سابقه رنگ‌های قبلی (رنگ تیره، شرابی، حنا یا کراتین)',
  'تکنیک انتخابی (رنگ ساده، بالیاژ، امبره، سامبره یا اصلاح رنگ)',
  'نیاز به مواد محافظت‌کننده، تونر یا احیای رنگ همراه کار',
];

export function PricingPage() {
  usePageMeta(
    'تعرفه و پیشنهادهای مناسبتی',
    'اطلاعات برآورد هزینه رنگ و لایت تخصصی و پیشنهادهای مناسبتی MASOM HAIR COLORIST در دماوند و ابسرد.',
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">شفافیت در مشاوره و تعرفه</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          تعرفه خدمات و پیشنهادهای مناسبتی
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          به دلیل تفاوت در قد، حجم و تاریخچه هر مو، هزینه دقیق پیش از شروع کار و بر اساس مشاوره تخصصی
          اعلام می‌شود تا هیچ هزینه پنهانی وجود نداشته باشد.
        </p>
      </div>

      {/* Pricing factors card */}
      <div className="mt-10 grid gap-6 md:grid-cols-12">
        <div className="rounded-3xl border border-[#E7DCCE] bg-white p-6 shadow-xs sm:p-8 md:col-span-7">
          <h2 className="text-xl font-bold text-[#2A211C]">عوامل تعیین‌کننده هزینه رنگ و لایت</h2>
          <ul className="mt-5 space-y-3.5">
            {pricingFactors.map((factor) => (
              <li key={factor} className="flex items-start gap-2.5 text-sm leading-7 text-[#594A42]">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#B68B56]" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-2xl bg-[#FBF8F3] p-4 text-xs leading-6 text-[#6B5B51]">
            <p className="flex items-center gap-1.5 font-bold text-[#2A211C]">
              <Info className="h-4 w-4 text-[#9A7142]" />
              چطور قیمت دقیق بگیرم؟
            </p>
            <p className="mt-1.5">
              کافی است یک عکس واضح از پشت موهای خود در نور طبیعی روز همراه با مدل دلخواهتان در واتساپ
              ارسال کنید تا مشاوره و برآورد دقیق هزینه خدمتتان اعلام شود.
            </p>
          </div>
        </div>

        {/* Seasonal Offers Card — Exact wording from spec without fixed discount numbers */}
        <div className="flex flex-col justify-between rounded-3xl bg-[#2A211C] p-6 text-[#FBF8F3] shadow-lg sm:p-8 md:col-span-5">
          <div className="space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF7A]/20 px-3.5 py-1 text-xs font-bold text-[#D4AF7A]">
              <Sparkles className="h-3.5 w-3.5" />
              تخفیف‌های مناسبتی
            </span>
            <h2 className="text-2xl font-extrabold">پیشنهادهای ویژه و مناسبتی</h2>
            <p className="text-sm leading-8 text-[#E3D8CC]">
              در برخی مناسبت‌ها تخفیف‌های محدود اعلام می‌شود. برای اطلاع از درصد تخفیف و شرایط، از طریق
              واتساپ یا اینستاگرام پیام بدهید.
            </p>
          </div>

          <div className="mt-8 space-y-3">
            <a
              href={buildWhatsAppUrl({
                service: 'استعلام تعرفه و تخفیف‌های مناسبتی',
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#14281D] transition hover:bg-[#31DF72]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>استعلام در واتساپ</span>
            </a>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              <Instagram className="h-4 w-4 text-[#D4AF7A]" />
              <span>
                پیام در اینستاگرام (<bdi dir="ltr">{siteConfig.instagramHandle}</bdi>)
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl border border-[#E7DCCE] bg-[#F3ECE1] p-6 sm:flex-row">
        <p className="text-sm font-semibold text-[#2A211C]">
          آماده مشاوره رایگان و رزرو نوبت هستید؟
        </p>
        <Link
          to="/booking"
          className="inline-flex items-center justify-center rounded-full bg-[#2A211C] px-6 py-3 text-sm font-bold text-[#FBF8F3] hover:bg-[#3F312A]"
        >
          ورود به صفحه رزرو نوبت
        </Link>
      </div>
    </div>
  );
}

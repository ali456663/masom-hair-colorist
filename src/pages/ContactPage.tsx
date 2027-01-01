import { MapPin, Phone, MessageCircle, Clock, Instagram, Navigation } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta(
    'تماس و آدرس در دماوند و ابسرد',
    'شماره تماس، واتساپ، ساعات کاری و نقشه گوگل MASOM HAIR COLORIST در دماوند و ابسرد.',
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">راه‌های ارتباطی و موقعیت مکانی</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          تماس و آدرس <span className="font-brand tracking-wider" dir="ltr">{siteConfig.brandName}</span>
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          برای مشاوره تخصصی رنگ و لایت، هماهنگی نوبت و دریافت لوکیشن دقیق در {siteConfig.locationShort}
          ، از طریق واتساپ یا تماس تلفنی در ارتباط باشید.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Contact Details */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-3xl border border-[#E7DCCE] bg-white p-6 shadow-xs space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#F3ECE1] p-2.5 text-[#9A7142]">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#2A211C]">آدرس</h2>
                <p className="mt-1 text-sm leading-7 text-[#594A42]">{siteConfig.addressFull}</p>
                <p className="mt-1 text-xs font-semibold text-[#8A6234]">
                  محدوده خدمات: {siteConfig.locationShort} و گیلاوند
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#F3ECE1] p-2.5 text-[#9A7142]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#2A211C]">شماره تماس</h2>
                <a
                  href={buildPhoneUrl()}
                  className="mt-1 inline-block text-base font-bold text-[#2A211C] hover:text-[#9A7142]"
                  dir="ltr"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-xl bg-[#F3ECE1] p-2.5 text-[#9A7142]">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#2A211C]">ساعات کاری</h2>
                <p className="mt-1 text-sm text-[#594A42]">{siteConfig.workingHours}</p>
              </div>
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1F8A4C] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#19723E]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>پیام در واتساپ</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-sm font-bold text-[#2A211C] transition hover:bg-[#F3ECE1]"
              >
                <Instagram className="h-4 w-4 text-[#9A7142]" />
                <span>اینستاگرام</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-[#E7DCCE] bg-[#F3ECE1]/80 p-5 text-xs leading-6 text-[#594A42]">
            <p className="font-bold text-[#2A211C]">پروفایل گوگل (Google Business Profile)</p>
            <p className="mt-1">
              برای ثبت نظر، مشاهده تصاویر و مسیریابی مستقیم می‌توانید «Masom Hair Colorist» را در
              گوگل مپ جستجو کنید یا از دکمه مسیریابی نقشه استفاده نمایید.
            </p>
          </div>
        </div>

        {/* Google Map */}
        <div className="overflow-hidden rounded-3xl border border-[#E7DCCE] bg-white shadow-xs lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#F3ECE1] px-6 py-4">
            <div>
              <h2 className="text-base font-bold text-[#2A211C]">موقعیت روی نقشه گوگل</h2>
              <p className="text-xs text-[#6B5B51]">{siteConfig.locationShort}</p>
            </div>
            <a
              href={siteConfig.googleMapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2A211C] px-4 py-2 text-xs font-bold text-[#FBF8F3] hover:bg-[#3F312A]"
            >
              <Navigation className="h-3.5 w-3.5 text-[#D4AF7A]" />
              <span>باز کردن در گوگل مپ</span>
            </a>
          </div>
          <iframe
            title="نقشه گوگل MASOM HAIR COLORIST در دماوند و ابسرد"
            src={siteConfig.googleMapsEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}

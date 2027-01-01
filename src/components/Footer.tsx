import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, MessageCircle, Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#E7DCCE] bg-[#2A211C] pb-24 text-[#F3ECE1] md:pb-12">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo variant="dark" size="md" />
              <div dir="ltr">
                <h2 className="font-brand text-2xl font-bold leading-none tracking-[0.14em] text-white">
                  {siteConfig.brandNameShort}
                </h2>
                <p className="font-brand mt-1 text-xs tracking-[0.26em] text-[#D4AF7A] uppercase">
                  {siteConfig.brandTaglineEn}
                </p>
              </div>
            </div>
            <p className="text-sm leading-7 text-[#D9CEC2]">
              «{siteConfig.slogan}»
            </p>
            <p className="text-xs leading-6 text-[#B7A99B]">
              تخصصی‌ترین خدمات رنگ مو، لایت، بالیاژ، امبره، سامبره و اصلاح رنگ در {siteConfig.locationShort}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-[#D4AF7A]">دسترسی سریع</h3>
            <ul className="space-y-2.5 text-sm text-[#D9CEC2]">
              <li><Link to="/services" className="transition hover:text-white">خدمات رنگ و لایت</Link></li>
              <li><Link to="/gallery" className="transition hover:text-white">گالری قبل و بعد</Link></li>
              <li><Link to="/pricing" className="transition hover:text-white">تعرفه و پیشنهادهای مناسبتی</Link></li>
              <li><Link to="/booking" className="transition hover:text-white">رزرو نوبت</Link></li>
              <li><Link to="/blog" className="transition hover:text-white">وبلاگ و مقالات سئو</Link></li>
            </ul>
          </div>

          {/* Info & Policies */}
          <div>
            <h3 className="mb-4 text-sm font-bold text-[#D4AF7A]">راهنما و قوانین</h3>
            <ul className="space-y-2.5 text-sm text-[#D9CEC2]">
              <li><Link to="/about" className="transition hover:text-white">درباره من</Link></li>
              <li><Link to="/policies" className="transition hover:text-white">قوانین رزرو، بیعانه و کنسلی</Link></li>
              <li><Link to="/faq" className="transition hover:text-white">سوالات متداول</Link></li>
              <li><Link to="/contact" className="transition hover:text-white">تماس و نقشه آدرس</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3.5 text-sm text-[#D9CEC2]">
            <h3 className="mb-4 text-sm font-bold text-[#D4AF7A]">تماس و موقعیت مکانی</h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF7A]" />
              <span>{siteConfig.addressFull}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-[#D4AF7A]" />
              <a href={buildPhoneUrl()} className="transition hover:text-white" dir="ltr">
                {siteConfig.phoneDisplay}
              </a>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF7A]" />
              <span>{siteConfig.workingHours}</span>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/15 px-3.5 py-2 text-xs font-semibold text-[#8DF0B2] transition hover:bg-[#25D366]/25"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>واتساپ</span>
              </a>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#F3ECE1] transition hover:bg-white/20"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>اینستاگرام</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#B7A99B] sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.fullTitle}. تمامی حقوق محفوظ است.</p>
          <p>رنگ مو در دماوند • لایت مو در ابسرد • بالیاژ و امبره تخصصی</p>
        </div>
      </div>
    </footer>
  );
}

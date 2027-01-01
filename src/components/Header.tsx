import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { to: '/', label: 'خانه' },
  { to: '/services', label: 'خدمات رنگ و لایت' },
  { to: '/gallery', label: 'گالری قبل و بعد' },
  { to: '/pricing', label: 'تعرفه و تخفیف‌ها' },
  { to: '/booking', label: 'رزرو نوبت' },
  { to: '/about', label: 'درباره من' },
  { to: '/faq', label: 'سوالات متداول' },
  { to: '/blog', label: 'وبلاگ' },
  { to: '/contact', label: 'تماس و آدرس' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7DCCE] glass-panel">
      {/* Top utility bar with location & phone */}
      <div className="bg-[#2A211C] text-[#F3ECE1] text-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <p className="truncate">
            {siteConfig.heroSubtitle} — <span className="text-[#D4AF7A]">{siteConfig.workingDaysShort}</span>
          </p>
          <a
            href={buildPhoneUrl()}
            className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#D4AF7A] transition hover:text-white"
            dir="ltr"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="light" size="md" />
          <div className="flex flex-col" dir="ltr">
            <span className="font-brand text-xl font-bold leading-none tracking-[0.14em] text-[#2A211C] sm:text-2xl">
              {siteConfig.brandNameShort}
            </span>
            <span className="font-brand mt-0.5 text-[10px] font-semibold tracking-[0.26em] text-[#9A7142] uppercase">
              {siteConfig.brandTaglineEn}
            </span>
          </div>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#2A211C] text-[#FBF8F3]'
                    : 'text-[#594A42] hover:bg-[#F3ECE1] hover:text-[#2A211C]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 sm:flex">
          <a
            href={buildPhoneUrl()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF7A]/70 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#2A211C] transition hover:border-[#B68B56] hover:bg-[#F3ECE1]"
          >
            <Phone className="h-3.5 w-3.5 text-[#9A7142]" />
            <span>تماس تلفنی</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2A211C] px-4 py-2 text-xs font-semibold text-[#FBF8F3] shadow-sm transition hover:bg-[#3F312A]"
          >
            <MessageCircle className="h-3.5 w-3.5 text-[#D4AF7A]" />
            <span>رزرو نوبت در واتساپ</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-xl border border-[#E7DCCE] bg-white/80 p-2 text-[#2A211C] xl:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E7DCCE] bg-[#FBF8F3] px-4 pb-5 pt-3 xl:hidden">
          <nav aria-label="منوی موبایل" className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2.5 text-center text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#2A211C] text-[#FBF8F3]'
                      : 'bg-[#F3ECE1]/70 text-[#2A211C] hover:bg-[#E7DCCE]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/policies"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `col-span-2 rounded-xl px-3 py-2.5 text-center text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#2A211C] text-[#FBF8F3]'
                    : 'bg-[#F3ECE1]/70 text-[#2A211C] hover:bg-[#E7DCCE]'
                }`
              }
            >
              قوانین رزرو و کنسلی
            </NavLink>
          </nav>

          <div className="mt-4 flex flex-col gap-2 sm:hidden">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2A211C] px-4 py-3 text-sm font-semibold text-[#FBF8F3]"
            >
              <MessageCircle className="h-4 w-4 text-[#D4AF7A]" />
              <span>رزرو نوبت در واتساپ</span>
            </a>
            <a
              href={buildPhoneUrl()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D4AF7A] bg-white px-4 py-2.5 text-sm font-semibold text-[#2A211C]"
            >
              <Phone className="h-4 w-4 text-[#9A7142]" />
              <span>تماس تلفنی: {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

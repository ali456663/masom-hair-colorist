import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { to: '/', label: 'خانه' },
  { to: '/services', label: 'خدمات' },
  { to: '/gallery', label: 'گالری' },
  { to: '/pricing', label: 'تعرفه' },
  { to: '/booking', label: 'رزرو نوبت' },
  { to: '/about', label: 'درباره من' },
  { to: '/faq', label: 'سوالات' },
  { to: '/blog', label: 'وبلاگ' },
  { to: '/contact', label: 'تماس' },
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
        <Link to="/" className="flex shrink-0 items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="light" size="md" />
          <div className="flex flex-col" dir="ltr">
            <span className="font-brand text-xl font-bold leading-none tracking-[0.14em] text-[#2A211C] sm:text-2xl">
              {siteConfig.brandNameShort}
            </span>
            <span className="font-brand mt-0.5 text-[10px] font-semibold tracking-[0.26em] text-[#9A7142] uppercase whitespace-nowrap">
              {siteConfig.brandTaglineEn}
            </span>
          </div>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden items-center gap-1.5 xl:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap px-3 py-1.5 text-xs font-bold ${
                  isActive ? 'btn-rose-pill' : 'btn-blush-pill'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 sm:flex">
          <a
            href={buildPhoneUrl()}
            className="btn-blush-pill inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3.5 py-2 text-xs font-bold"
          >
            <Phone className="h-3.5 w-3.5 text-[#C93B86]" />
            <span>تماس تلفنی</span>
          </a>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-rose-pill inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-2 text-xs font-bold"
          >
            <MessageCircle className="h-3.5 w-3.5 text-white" />
            <span>رزرو واتساپ</span>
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
          <nav aria-label="منوی موبایل" className="grid grid-cols-2 gap-2.5">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 text-center text-xs font-bold ${
                    isActive ? 'btn-rose-pill' : 'btn-blush-pill'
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
                `col-span-2 px-3.5 py-2.5 text-center text-xs font-bold ${
                  isActive ? 'btn-rose-pill' : 'btn-blush-pill'
                }`
              }
            >
              قوانین رزرو و کنسلی
            </NavLink>
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 sm:hidden">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rose-pill inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-bold"
            >
              <MessageCircle className="h-4 w-4 text-white" />
              <span>رزرو نوبت در واتساپ</span>
            </a>
            <a
              href={buildPhoneUrl()}
              className="btn-blush-pill inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold"
            >
              <Phone className="h-4 w-4 text-[#C93B86]" />
              <span>تماس تلفنی: {siteConfig.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

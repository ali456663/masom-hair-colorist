import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ArrowLeft,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { serviceCategories, BLEACH_SAFETY_NOTE } from '../data/services';
import { galleryItems } from '../data/gallery';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/whatsapp';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { usePageMeta } from '../hooks/usePageMeta';

const trustPillars = [
  {
    title: 'مشاوره تخصصی قبل از رنگ',
    description: 'بررسی جنس مو، سابقه رنگ‌های قبلی و تناژ پوست پیش از انتخاب فرمول رنگ',
    icon: HeartHandshake,
  },
  {
    title: 'اولویت سلامت مو',
    description: 'استفاده از متدهای ایمن، تست حساسیت و حداقل آسیب ممکن در دکلره و لایت',
    icon: ShieldCheck,
  },
  {
    title: 'استفاده از تکنیک‌های مدرن رنگ و لایت',
    description: 'بالیاژ، امبره، سامبره، بابی‌لایت، کنتورینگ و اصلاح رنگ حرفه‌ای',
    icon: Sparkles,
  },
  {
    title: 'رزرو نوبت با واتساپ و تماس',
    description: 'هماهنگی سریع، شفاف و مستقیم برای مشاوره و تعیین زمان مناسب شما',
    icon: MessageCircle,
  },
  {
    title: 'واقع در دماوند، ابسرد',
    description: 'دسترسی آسان در منطقه‌ای آرام برای مراجعین دماوند، ابسرد و گیلاوند',
    icon: MapPin,
  },
];

export function HomePage() {
  usePageMeta();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[#E7DCCE] bg-gradient-to-b from-[#FBF8F3] via-[#F7F1E7] to-[#F3ECE1]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-20 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D4AF7A]/60 bg-white/80 px-4 py-1.5 text-xs font-semibold text-[#8A6234] shadow-xs">
              <MapPin className="h-3.5 w-3.5" />
              <span>{siteConfig.heroSubtitle}</span>
            </div>

            <div className="space-y-3">
              <p className="font-brand text-sm font-semibold tracking-[0.2em] text-[#9A7142] uppercase" dir="ltr">
                {siteConfig.brandNameEn}
              </p>
              <h1 className="text-3xl font-extrabold leading-tight text-[#2A211C] sm:text-5xl sm:leading-[1.25]">
                {siteConfig.brandNameFa}
                <span className="mt-2 block text-xl font-semibold text-[#7A5935] sm:text-2xl">
                  «{siteConfig.slogan}»
                </span>
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-8 text-[#594A42] sm:text-lg">
              {siteConfig.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#2A211C] px-7 py-3.5 text-sm font-bold text-[#FBF8F3] shadow-lg shadow-[#2A211C]/15 transition hover:-translate-y-0.5 hover:bg-[#3F312A] sm:text-base"
              >
                <MessageCircle className="h-5 w-5 text-[#D4AF7A]" />
                <span>رزرو نوبت از طریق واتساپ</span>
              </a>

              <a
                href={buildPhoneUrl()}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C69C6D] bg-white/90 px-6 py-3.5 text-sm font-bold text-[#2A211C] transition hover:bg-[#F3ECE1] sm:text-base"
              >
                <Phone className="h-4 w-4 text-[#9A7142]" />
                <span>تماس تلفنی</span>
              </a>

              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#7A5935] transition hover:text-[#2A211C]"
              >
                <span>مشاهده لیست کامل خدمات</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs text-[#6B5B51]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#B68B56]" />
                مشاوره و تست حساسیت پیش از کار
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#B68B56]" />
                تخصصی‌ترین تکنیک‌های بالیاژ، امبره و سامبره
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-[#D4AF7A]/30 via-transparent to-[#C89F8B]/25 blur-xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-[#E7DCCE] bg-[#EFE6DA] shadow-2xl">
                <img
                  src="./images/hero-balayage.jpg"
                  alt="بالیاژ و رنگ مو تخصصی در ماسوم هیر کالریست دماوند و ابسرد"
                  className="aspect-[4/5] w-full object-cover"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/40 bg-[#2A211C]/80 p-4 text-[#FBF8F3] backdrop-blur-md">
                  <p className="text-xs text-[#D4AF7A]">اولویت شماره یک</p>
                  <p className="mt-0.5 text-sm font-semibold">
                    زیبایی درخشان، بدون به خطر انداختن سلامت موی شما
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Pillars */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-bold tracking-wider text-[#9A7142]">چرا ماسوم هیر کالریست؟</p>
          <h2 className="mt-2 text-2xl font-extrabold text-[#2A211C] sm:text-3xl">
            تجربه‌ای مطمئن برای رنگ و لایت تخصصی در دماوند و ابسرد
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E7DCCE] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-[#D4AF7A]"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3ECE1] text-[#9A7142]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-bold text-[#2A211C]">{pillar.title}</h3>
                <p className="mt-2 text-xs leading-6 text-[#6B5B51]">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Services Overview */}
      <section className="border-y border-[#E7DCCE] bg-[#F3ECE1]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold text-[#9A7142]">دسته‌بندی خدمات</p>
              <h2 className="mt-2 text-2xl font-extrabold text-[#2A211C] sm:text-3xl">
                لیست کامل خدمات رنگ، لایت و اصلاح رنگ
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8A6234] hover:text-[#2A211C]"
            >
              <span>مشاهده جزئیات همه تکنیک‌ها</span>
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DCCE] bg-[#FBF8F3] p-6 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#2A211C]">{cat.title}</h3>
                    <span className="rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-semibold text-[#8A6234]">
                      {cat.badge}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#6B5B51]">{cat.subtitle}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cat.items.slice(0, 6).map((item) => (
                      <span
                        key={item.name}
                        className="rounded-lg border border-[#E7DCCE] bg-white px-2.5 py-1 text-xs text-[#2A211C]"
                      >
                        {item.name}
                      </span>
                    ))}
                    {cat.items.length > 6 && (
                      <span className="rounded-lg bg-[#2A211C]/5 px-2.5 py-1 text-xs font-medium text-[#7A5935]">
                        +{cat.items.length - 6} مورد دیگر
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E7DCCE]/70">
                  <Link
                    to={`/services#${cat.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6234] hover:text-[#2A211C]"
                  >
                    <span>مشاهده و رزرو {cat.title}</span>
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}

            {/* Bleach / Light safety highlight card */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#2A211C] p-6 text-[#FBF8F3]">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4AF7A]/20 px-3 py-1 text-xs font-semibold text-[#D4AF7A]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  تعهد سلامت مو
                </span>
                <h3 className="text-lg font-bold">نکته مهم برای دکلره و لایت</h3>
                <p className="text-sm leading-7 text-[#E3D8CC]">
                  تمامی خدمات دکلره، لایت، بالیاژ و امبره «{BLEACH_SAFETY_NOTE}»
                </p>
              </div>
              <Link
                to="/booking"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#D4AF7A] px-4 py-3 text-sm font-bold text-[#2A211C] transition hover:bg-[#DFC092]"
              >
                <span>درخواست مشاوره و رزرو نوبت</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold text-[#9A7142]">گالری قبل و بعد</p>
            <h2 className="mt-2 text-2xl font-extrabold text-[#2A211C] sm:text-3xl">
              نمونه‌کارها را با اسلایدر مقایسه کنید
            </h2>
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8A6234] hover:text-[#2A211C]"
          >
            <span>مشاهده کامل گالری</span>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {galleryItems.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-[#E7DCCE] bg-white p-4 shadow-xs"
            >
              <BeforeAfterSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                title={item.title}
              />
              <div className="mt-4 space-y-1.5">
                <span className="text-xs font-semibold text-[#9A7142]">{item.category}</span>
                <h3 className="text-base font-bold text-[#2A211C]">{item.title}</h3>
                <p className="text-xs leading-6 text-[#6B5B51]">{item.hairHealthNote}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking CTA Section */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-[#2A211C] px-6 py-12 text-[#FBF8F3] shadow-xl sm:px-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <span className="inline-block rounded-full bg-[#D4AF7A]/20 px-3.5 py-1 text-xs font-semibold text-[#D4AF7A]">
                بخش رزرو نوبت
              </span>
              <h2 className="text-2xl font-extrabold sm:text-3xl">
                برای رزرو وقت و نوبت، از طریق واتساپ پیام بدهید یا تماس بگیرید.
              </h2>
              <div className="grid gap-3 pt-2 text-sm text-[#E3D8CC] sm:grid-cols-2">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-[#D4AF7A]" />
                  <span>شماره تماس:</span>
                  <a href={buildPhoneUrl()} className="font-bold text-white" dir="ltr">
                    {siteConfig.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#D4AF7A]" />
                  <span>موقعیت: {siteConfig.locationShort}</span>
                </div>
                <div className="flex items-center gap-2 sm:col-span-2">
                  <Clock className="h-4 w-4 text-[#D4AF7A]" />
                  <span>ساعات کاری: {siteConfig.workingHours}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-5">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-bold text-[#14281D] shadow-lg transition hover:bg-[#31DF72]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>رزرو نوبت از طریق واتساپ</span>
              </a>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={buildPhoneUrl()}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Phone className="h-4 w-4 text-[#D4AF7A]" />
                  <span>تماس تلفنی</span>
                </a>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#D4AF7A]/50 bg-transparent px-4 py-3 text-sm font-semibold text-[#D4AF7A] transition hover:bg-[#D4AF7A]/10"
                >
                  <span>فرم آنلاین رزرو</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

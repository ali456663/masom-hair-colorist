import { useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MessageCircle,
  Phone,
  MapPin,
  Clock,
  ShieldAlert,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { allServiceNames } from '../data/services';
import {
  buildPhoneUrl,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export function BookingPage() {
  usePageMeta(
    'رزرو نوبت رنگ و لایت در دماوند و ابسرد',
    'رزرو آنلاین و سریع نوبت رنگ مو، لایت، بالیاژ و امبره از طریق واتساپ یا تماس تلفنی در MASOM HAIR COLORIST دماوند و ابسرد.',
  );

  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service') || '';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(initialService);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const previewMessage = buildWhatsAppMessage({
    name,
    phone,
    service,
    date,
    time,
    notes,
  });

  const whatsappHref = buildWhatsAppUrl({
    name,
    phone,
    service,
    date,
    time,
    notes,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.open(whatsappHref, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Quick CTA */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E7DCCE] pb-10 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-bold text-[#9A7142]">رزرو سریع و مستقیم</p>
          <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
            رزرو نوبت در <span className="font-brand tracking-wider" dir="ltr">{siteConfig.brandName}</span>
          </h1>
          <p className="text-base leading-8 text-[#594A42]">
            برای رزرو وقت و نوبت، می‌توانید مستقیماً در واتساپ پیام بدهید، تماس بگیرید یا فرم زیر را پر
            کنید تا متن درخواست شما آماده و به واتساپ ارسال شود.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#1F8A4C] px-7 py-4 text-base font-bold text-white shadow-lg transition hover:bg-[#19723E]"
          >
            <MessageCircle className="h-5 w-5" />
            <span>دکمه بزرگ رزرو در واتساپ</span>
          </a>
          <a
            href={buildPhoneUrl()}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2A211C] px-6 py-4 text-base font-bold text-[#FBF8F3] shadow-sm transition hover:bg-[#3F312A]"
          >
            <Phone className="h-5 w-5 text-[#D4AF7A]" />
            <span>تماس تلفنی</span>
          </a>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Booking Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl border border-[#E7DCCE] bg-white p-6 shadow-xs sm:p-8"
          >
            <div>
              <h2 className="text-xl font-bold text-[#2A211C]">فرم کوتاه درخواست نوبت</h2>
              <p className="mt-1 text-xs text-[#6B5B51]">
                پس از تکمیل فرم، پیام آماده به‌صورت مستقیم برای ارسال در واتساپ باز می‌شود.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-name" className="mb-1.5 block text-xs font-bold text-[#2A211C]">
                  نام و نام خانوادگی *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثلاً سارا محمدی"
                  className="w-full rounded-xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-sm text-[#2A211C] focus:border-[#B68B56] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="booking-phone" className="mb-1.5 block text-xs font-bold text-[#2A211C]">
                  شماره موبایل *
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09120000000"
                  className="w-full rounded-xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-left text-sm text-[#2A211C] focus:border-[#B68B56] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-service" className="mb-1.5 block text-xs font-bold text-[#2A211C]">
                نوع خدمت *
              </label>
              <input
                id="booking-service"
                list="masom-services-list"
                required
                value={service}
                onChange={(e) => setService(e.target.value)}
                placeholder="انتخاب یا تایپ خدمت (مثلاً بالیاژ، سامبره کارامل، رنگ ریشه...)"
                className="w-full rounded-xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-sm text-[#2A211C] focus:border-[#B68B56] focus:bg-white focus:outline-none"
              />
              <datalist id="masom-services-list">
                {allServiceNames.map((item) => (
                  <option key={item} value={item} />
                ))}
              </datalist>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="booking-date" className="mb-1.5 block text-xs font-bold text-[#2A211C]">
                  تاریخ پیشنهادی *
                </label>
                <input
                  id="booking-date"
                  type="text"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="مثلاً پنج‌شنبه ۱۵ بهمن"
                  className="w-full rounded-xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-sm text-[#2A211C] focus:border-[#B68B56] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="booking-time" className="mb-1.5 block text-xs font-bold text-[#2A211C]">
                  ساعت پیشنهادی *
                </label>
                <input
                  id="booking-time"
                  type="text"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="مثلاً ۱۱:۰۰ صبح"
                  className="w-full rounded-xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-sm text-[#2A211C] focus:border-[#B68B56] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-notes" className="mb-1.5 block text-xs font-bold text-[#2A211C]">
                توضیحات (قد مو، سابقه رنگ، حنا یا کراتین)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="اختیاری: اگر سابقه رنگ تیره، شرابی، حنا یا دکلره دارید اینجا بنویسید..."
                className="w-full rounded-xl border border-[#E7DCCE] bg-[#FBF8F3] px-4 py-3 text-sm text-[#2A211C] focus:border-[#B68B56] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Live WhatsApp Message Preview */}
            <div className="rounded-2xl border border-[#E7DCCE] bg-[#FBF8F3] p-4">
              <p className="text-xs font-bold text-[#8A6234]">پیش‌نمایش متن آماده واتساپ:</p>
              <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#2A211C]">
                {previewMessage}
              </p>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1F8A4C] px-6 py-4 text-base font-bold text-white shadow-md transition hover:bg-[#19723E]"
            >
              <Send className="h-5 w-5" />
              <span>ارسال درخواست نوبت در واتساپ</span>
            </button>

            {submitted && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-[#1F8A4C]/30 bg-[#1F8A4C]/10 p-4 text-sm text-[#14532D]"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  پنجره واتساپ با متن آماده باز شد. اگر باز نشد،{' '}
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold underline"
                  >
                    اینجا کلیک کنید
                  </a>
                  .
                </div>
              </div>
            )}
          </form>
        </div>

        {/* Info Sidebar: Phone, Hours, Deposit/Cancellation Policy, Map */}
        <div className="space-y-6 lg:col-span-5">
          {/* Contact & Hours */}
          <div className="rounded-3xl border border-[#E7DCCE] bg-white p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[#2A211C]">اطلاعات تماس و ساعات کاری</h2>
            <div className="space-y-3 text-sm text-[#594A42]">
              <div className="flex items-center justify-between rounded-xl bg-[#FBF8F3] px-4 py-3">
                <span className="inline-flex items-center gap-2 font-medium">
                  <Phone className="h-4 w-4 text-[#9A7142]" />
                  شماره تماس
                </span>
                <a href={buildPhoneUrl()} className="font-bold text-[#2A211C]" dir="ltr">
                  {siteConfig.phoneDisplay}
                </a>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-[#FBF8F3] px-4 py-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7142]" />
                <span>{siteConfig.workingHours}</span>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-[#FBF8F3] px-4 py-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7142]" />
                <span>{siteConfig.addressFull}</span>
              </div>
            </div>
          </div>

          {/* Deposit & Cancellation Policy */}
          <div className="rounded-3xl border border-[#D4AF7A]/70 bg-[#F3ECE1] p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#2A211C]">
              <ShieldAlert className="h-5 w-5 text-[#9A7142]" />
              <h2 className="text-base font-bold">بیعانه و سیاست کنسلی</h2>
            </div>
            <p className="text-sm leading-7 text-[#4B3D35]">
              برای رزرو نوبت، بیعانه دریافت می‌شود. در صورت لغو نوبت کمتر از{' '}
              {siteConfig.cancellationHours} ساعت قبل یا عدم حضور، بیعانه قابل استرداد نیست و برای
              جبران زمان رزروشده محاسبه می‌شود. جابه‌جایی نوبت تا {siteConfig.cancellationHours}{' '}
              ساعت قبل امکان‌پذیر است.
            </p>
            <p className="text-xs text-[#6B5B51]">{siteConfig.depositNote}</p>
            <Link
              to="/policies"
              className="inline-block text-xs font-bold text-[#8A6234] underline hover:text-[#2A211C]"
            >
              مطالعه کامل قوانین رزرو و کنسلی
            </Link>
          </div>

          {/* Map */}
          <div className="overflow-hidden rounded-3xl border border-[#E7DCCE] bg-white shadow-xs">
            <div className="flex items-center justify-between px-5 py-3.5">
              <span className="text-sm font-bold text-[#2A211C]">نقشه {siteConfig.locationShort}</span>
              <a
                href={siteConfig.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-[#9A7142] hover:underline"
              >
                مسیریابی در گوگل مپ
              </a>
            </div>
            <iframe
              title="نقشه MASOM HAIR COLORIST در دماوند و ابسرد"
              src={siteConfig.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-56 w-full border-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

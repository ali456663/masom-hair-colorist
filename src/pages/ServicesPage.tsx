import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, MessageCircle, Sparkles } from 'lucide-react';
import { serviceCategories, BLEACH_SAFETY_NOTE } from '../data/services';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta(
    'خدمات رنگ و لایت تخصصی در دماوند و ابسرد',
    'لیست کامل خدمات رنگ مو، لایت و مش، بالیاژ، امبره، سامبره، رنگ‌های خاص و اصلاح رنگ در MASOM HAIR COLORIST دماوند و ابسرد.',
  );

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = serviceCategories
    .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
    .map((cat) => ({
      ...cat,
      items: cat.items.filter(
        (item) =>
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.detail.toLowerCase().includes(normalizedQuery) ||
          cat.title.toLowerCase().includes(normalizedQuery),
      ),
    }))
    .filter((cat) => cat.items.length > 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <p className="text-xs font-bold text-[#9A7142]">خدمات تخصصی MASOM HAIR COLORIST</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          خدمات رنگ و لایت، تکنیک‌های مدرن و اصلاح رنگ
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          تمام تکنیک‌ها با توجه به جنس، پایه و سلامت موی شما شخصی‌سازی می‌شوند. برای هر خدمت می‌توانید
          مستقیماً از طریق واتساپ مشاوره بگیرید و نوبت رزرو کنید.
        </p>
      </div>

      {/* Mandatory Bleach & Light Safety Banner */}
      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-[#D4AF7A]/70 bg-[#F3ECE1] p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-[#2A211C] p-2.5 text-[#D4AF7A]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#2A211C]">نکته مهم برای دکلره، لایت و تکنیک‌های روشن‌سازی</h2>
            <p className="mt-1 text-sm text-[#594A42]">
              «{BLEACH_SAFETY_NOTE}»
            </p>
          </div>
        </div>
        <Link
          to="/booking"
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-[#2A211C] px-4 py-2.5 text-xs font-bold text-[#FBF8F3] transition hover:bg-[#3F312A]"
        >
          درخواست مشاوره پیش از رنگ
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="فیلتر دسته‌بندی خدمات">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              activeCategory === 'all'
                ? 'bg-[#2A211C] text-[#FBF8F3]'
                : 'border border-[#E7DCCE] bg-white text-[#594A42] hover:bg-[#F3ECE1]'
            }`}
          >
            همه خدمات (۴۱ تکنیک)
          </button>
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                activeCategory === cat.id
                  ? 'bg-[#2A211C] text-[#FBF8F3]'
                  : 'border border-[#E7DCCE] bg-white text-[#594A42] hover:bg-[#F3ECE1]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9A7142]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجوی تکنیک (مثلاً بالیاژ، تونر...)"
            className="w-full rounded-xl border border-[#E7DCCE] bg-white py-2.5 pl-4 pr-10 text-sm text-[#2A211C] placeholder:text-[#9B8C82] focus:border-[#B68B56] focus:outline-none"
          />
        </div>
      </div>

      {/* Categories & Items */}
      <div className="mt-10 space-y-12">
        {filteredCategories.length === 0 ? (
          <div className="rounded-2xl border border-[#E7DCCE] bg-white p-10 text-center">
            <p className="text-base font-semibold text-[#2A211C]">
              تکنیکی با عبارت «{query}» پیدا نشد.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-sm font-bold text-[#9A7142] underline"
            >
              نمایش همه خدمات
            </button>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <section
              key={cat.id}
              id={cat.id}
              className="scroll-mt-28 rounded-3xl border border-[#E7DCCE] bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-col justify-between gap-3 border-b border-[#F3ECE1] pb-5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="h-5 w-5 text-[#B68B56]" />
                    <h2 className="text-2xl font-extrabold text-[#2A211C]">{cat.title}</h2>
                    <span className="rounded-full bg-[#F3ECE1] px-3 py-0.5 text-xs font-semibold text-[#8A6234]">
                      {cat.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#6B5B51]">{cat.subtitle}</p>
                </div>

                <a
                  href={buildWhatsAppUrl({ service: cat.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#F3ECE1] px-4 py-2 text-xs font-bold text-[#2A211C] transition hover:bg-[#2A211C] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#9A7142]" />
                  <span>مشاوره {cat.title} در واتساپ</span>
                </a>
              </div>

              {cat.highlightNote && (
                <p className="mt-4 rounded-xl bg-[#FBF8F3] px-4 py-2.5 text-xs font-medium text-[#7A5935]">
                  توجه: خدمات این بخش {cat.highlightNote}
                </p>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cat.items.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between rounded-2xl border border-[#F0E6D8] bg-[#FBF8F3]/70 p-4 transition hover:border-[#D4AF7A] hover:bg-white"
                  >
                    <div>
                      <h3 className="text-base font-bold text-[#2A211C]">{item.name}</h3>
                      <p className="mt-1.5 text-xs leading-6 text-[#6B5B51]">{item.detail}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#EFE5D8]">
                      <Link
                        to={`/booking?service=${encodeURIComponent(item.name)}`}
                        className="text-xs font-bold text-[#8A6234] hover:text-[#2A211C]"
                      >
                        رزرو این خدمت ←
                      </Link>
                      <a
                        href={buildWhatsAppUrl({ service: item.name })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#1F8A4C] hover:underline"
                      >
                        واتساپ
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}

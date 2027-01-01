import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, MessageCircle } from 'lucide-react';
import { galleryItems, type GalleryItem } from '../data/gallery';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

const categories: ('همه' | GalleryItem['category'])[] = [
  'همه',
  'بالیاژ',
  'رنگ‌های خاص',
  'سامبره',
  'لایت و بابی‌لایت',
];

export function GalleryPage() {
  usePageMeta(
    'گالری نمونه‌کارهای واقعی قبل و بعد',
    'نمونه‌کارهای واقعی قبل و بعد بالیاژ، سیلور پیکسی، بلوند پلاتینه، سامبره و لایت در MASOM HAIR COLORIST دماوند و ابسرد.',
  );

  const [selected, setSelected] = useState<'همه' | GalleryItem['category']>('همه');

  const items =
    selected === 'همه'
      ? galleryItems
      : galleryItems.filter((item) => item.category === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">گالری نمونه‌کارهای واقعی</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          گالری قبل و بعد رنگ و لایت
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          نمونه‌کارهای واقعی اجراشده توسط معصومه (MASOM HAIR COLORIST) در تناژهای بالیاژ بژ، عسلی،
          سیلور پیکسی و بلوند پلاتینه.
        </p>
      </div>

      {/* Consent Notice */}
      <div className="mt-6 inline-flex items-center gap-2 rounded-2xl border border-[#E7DCCE] bg-[#F3ECE1]/80 px-4 py-3 text-xs font-medium text-[#594A42]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#9A7142]" />
        <span>تمامی تصاویر قبل و بعد صرفاً با رضایت کامل مشتریان و با حفظ کامل حریم خصوصی منتشر می‌شوند.</span>
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
              selected === cat
                ? 'bg-[#2A211C] text-[#FBF8F3]'
                : 'border border-[#E7DCCE] bg-white text-[#594A42] hover:bg-[#F3ECE1]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {items.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-3xl border border-[#E7DCCE] bg-white p-5 shadow-xs"
          >
            {item.mode === 'slider' && item.beforeImage && item.afterImage ? (
              <BeforeAfterSlider
                beforeImage={item.beforeImage}
                afterImage={item.afterImage}
                title={item.title}
              />
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFE6DA]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                {item.badge && (
                  <span className="absolute right-3 top-3 rounded-full bg-[#2A211C]/85 px-3 py-1 text-xs font-bold text-[#D4AF7A] backdrop-blur-xs">
                    {item.badge}
                  </span>
                )}
              </div>
            )}

            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#F3ECE1] px-3 py-1 text-xs font-bold text-[#8A6234]">
                  {item.category}
                </span>
                <span className="text-xs text-[#7B6B60]">{item.duration}</span>
              </div>
              <h2 className="text-xl font-bold text-[#2A211C]">{item.title}</h2>
              <p className="text-sm leading-7 text-[#594A42]">{item.description}</p>
              <p className="rounded-xl bg-[#FBF8F3] px-3.5 py-2 text-xs font-medium text-[#7A5935]">
                نکته سلامت مو: {item.hairHealthNote}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl({ service: item.title })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2A211C] px-4 py-2.5 text-xs font-bold text-[#FBF8F3] transition hover:bg-[#3F312A]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D4AF7A]" />
                  <span>درخواست مدل مشابه در واتساپ</span>
                </a>
                <Link
                  to={`/booking?service=${encodeURIComponent(item.title)}`}
                  className="inline-flex items-center rounded-xl border border-[#E7DCCE] px-4 py-2.5 text-xs font-bold text-[#2A211C] hover:bg-[#F3ECE1]"
                >
                  رزرو نوبت
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

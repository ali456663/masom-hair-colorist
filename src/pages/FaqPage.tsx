import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { faqItems } from '../data/faq';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export function FaqPage() {
  usePageMeta(
    'سوالات متداول رنگ و لایت مو',
    'پاسخ به پرتکرارترین سوالات درباره رنگ مو، لایت، دکلره، بیعانه، رزرو نوبت و مراقبت پس از رنگ در MASOM HAIR COLORIST دماوند و ابسرد.',
  );

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">پاسخ به پرسش‌های شما</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          سوالات متداول
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          مهم‌ترین سوالاتی که مراجعین عزیز پیش از رزرو نوبت رنگ، لایت، بالیاژ و امبره می‌پرسند.
        </p>
      </div>

      <div className="mt-10 space-y-3">
        {faqItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="overflow-hidden rounded-2xl border border-[#E7DCCE] bg-white transition"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-[#2A211C] hover:bg-[#FBF8F3] sm:text-base"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#9A7142] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#F3ECE1] bg-[#FBF8F3]/60 px-5 py-4 text-sm leading-8 text-[#594A42]">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-3xl bg-[#2A211C] p-6 text-[#FBF8F3] sm:flex-row sm:p-8">
        <div>
          <h2 className="text-lg font-bold">پاسخ سوال خود را پیدا نکردید؟</h2>
          <p className="mt-1 text-sm text-[#D9CEC2]">
            در واتساپ پیام بدهید تا به‌صورت تخصصی راهنمایی‌تان کنیم.
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-[#14281D] hover:bg-[#31DF72]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>پرسش در واتساپ</span>
          </a>
          <Link
            to="/booking"
            className="inline-flex items-center rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
          >
            رزرو نوبت
          </Link>
        </div>
      </div>
    </div>
  );
}

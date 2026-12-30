import { MessageCircle, Phone } from 'lucide-react';
import { buildPhoneUrl, buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingActions() {
  return (
    <>
      {/* Mobile sticky bottom action bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E7DCCE] bg-[#FBF8F3]/95 p-3 shadow-[0_-8px_24px_rgba(42,33,28,0.08)] backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F8A4C] px-4 py-3 text-sm font-bold text-white shadow-sm transition active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>رزرو واتساپ</span>
          </a>
          <a
            href={buildPhoneUrl()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2A211C] px-4 py-3 text-sm font-bold text-[#FBF8F3] shadow-sm transition active:scale-[0.98]"
          >
            <Phone className="h-4 w-4 text-[#D4AF7A]" />
            <span>تماس تلفنی</span>
          </a>
        </div>
      </div>

      {/* Desktop floating WhatsApp button */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="رزرو نوبت در واتساپ"
        className="fixed bottom-4 left-4 z-50 hidden items-center gap-2 rounded-full bg-[#1F8A4C] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#19723E] md:inline-flex"
      >
        <MessageCircle className="h-4 w-4" />
        <span>رزرو در واتساپ</span>
      </a>
    </>
  );
}

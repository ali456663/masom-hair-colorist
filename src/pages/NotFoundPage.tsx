import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('صفحه پیدا نشد');

  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-brand text-6xl font-bold text-[#B68B56]" dir="ltr">
        404
      </p>
      <h1 className="mt-4 text-2xl font-extrabold text-[#2A211C]">صفحه مورد نظر پیدا نشد</h1>
      <p className="mt-2 text-sm text-[#594A42]">
        آدرسی که وارد کرده‌اید وجود ندارد یا منتقل شده است.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-full bg-[#2A211C] px-6 py-3 text-sm font-bold text-[#FBF8F3] hover:bg-[#3F312A]"
      >
        بازگشت به صفحه اصلی
      </Link>
    </div>
  );
}

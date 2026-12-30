import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Tag } from 'lucide-react';
import { blogPosts } from '../data/blog';
import { usePageMeta } from '../hooks/usePageMeta';

export function BlogPage() {
  usePageMeta(
    'وبلاگ و مقالات تخصصی رنگ و لایت مو',
    'مقالات آموزشی و راهنمای رنگ مو در دماوند، لایت مو در ابسرد، بالیاژ، امبره و مراقبت از سلامت مو.',
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">وبلاگ و راهنمای تخصصی</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          مقالات رنگ، لایت و سلامت مو
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          نکات کاربردی برای انتخاب بهترین تکنیک رنگ و لایت در دماوند و ابسرد و حفظ درخشندگی موهای
          رنگ‌شده.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between rounded-3xl border border-[#E7DCCE] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#D4AF7A]"
          >
            <div>
              <div className="flex items-center gap-4 text-xs text-[#7B6B60]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#9A7142]" />
                  {post.date}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-[#9A7142]" />
                  {post.readTime}
                </span>
              </div>

              <h2 className="mt-3 text-lg font-bold leading-8 text-[#2A211C]">
                <Link to={`/blog/${post.slug}`} className="hover:text-[#8A6234]">
                  {post.title}
                </Link>
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#594A42]">{post.excerpt}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F3ECE1] px-2.5 py-1 text-[11px] font-medium text-[#7A5935]"
                  >
                    <Tag className="h-3 w-3" />
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[#F3ECE1] pt-4">
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8A6234] hover:text-[#2A211C]"
              >
                <span>مطالعه مقاله</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

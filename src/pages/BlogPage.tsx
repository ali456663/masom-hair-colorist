import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Tag, BookOpen, User } from 'lucide-react';
import { blogPosts, type BlogPost } from '../data/blog';
import { usePageMeta } from '../hooks/usePageMeta';

const categories: ('همه' | BlogPost['category'])[] = [
  'همه',
  'آموزش تخصصی',
  'سلامت و مراقبت مو',
  'راهنمای سئو محلی',
];

export function BlogPage() {
  usePageMeta(
    'وبلاگ، آموزش دکلره و سلامت مو',
    'آموزش جامع شناخت پایه‌های دکلره از صفر تا صد، رازهای مراقبت از مو بعد از رنگ و دکلره و مقالات تخصصی رنگ مو در دماوند و ابسرد.',
  );

  const [selected, setSelected] = useState<'همه' | BlogPost['category']>('همه');

  const filtered =
    selected === 'همه'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selected);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-bold text-[#9A7142]">وبلاگ، آموزش تخصصی و سلامت مو</p>
        <h1 className="text-3xl font-extrabold text-[#2A211C] sm:text-4xl">
          آموزش رنگ و لایت، شناخت پایه‌های دکلره و مراقبت از مو
        </h1>
        <p className="text-base leading-8 text-[#594A42]">
          مقالات آموزشی تألیف‌شده توسط معصومه (MASOM HAIR COLORIST) برای آشنایی دقیق با پایه‌های
          دکلره، خنثی‌سازی زردی و مراقبت اصولی پس از رنگ و لایت.
        </p>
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

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E7DCCE] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#D4AF7A]"
          >
            <div>
              {post.coverImage && (
                <Link to={`/blog/${post.slug}`} className="block overflow-hidden bg-[#F3ECE1]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-500 hover:scale-[1.03]"
                  />
                </Link>
              )}

              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#7B6B60]">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#2A211C] px-3 py-1 text-[11px] font-bold text-[#D4AF7A]">
                    <BookOpen className="h-3 w-3" />
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#9A7142]" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#9A7142]" />
                    {post.readTime}
                  </span>
                </div>

                <h2 className="mt-3 text-xl font-extrabold leading-9 text-[#2A211C]">
                  <Link to={`/blog/${post.slug}`} className="hover:text-[#8A6234]">
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#8A6234]">
                  <User className="h-3.5 w-3.5" />
                  <span>نویسنده: {post.author}</span>
                </p>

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
            </div>

            <div className="border-t border-[#F3ECE1] px-6 py-4">
              <Link
                to={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#8A6234] hover:text-[#2A211C]"
              >
                <span>مطالعه کامل مقاله</span>
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

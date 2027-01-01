import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Clock,
  MessageCircle,
  User,
  CheckCircle2,
  Info,
  HelpCircle,
} from 'lucide-react';
import { blogPosts } from '../data/blog';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { usePageMeta } from '../hooks/usePageMeta';

export function BlogPostPage() {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.slug === slug);

  usePageMeta(post?.title ?? 'مقاله پیدا نشد', post?.excerpt);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#2A211C]">مقاله مورد نظر پیدا نشد</h1>
        <Link
          to="/blog"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#8A6234] underline"
        >
          بازگشت به وبلاگ
        </Link>
      </div>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        to="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#8A6234] hover:text-[#2A211C]"
      >
        <ArrowRight className="h-4 w-4" />
        <span>بازگشت به همه مقالات</span>
      </Link>

      <header className="mt-5 space-y-4 border-b border-[#E7DCCE] pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-[#7B6B60]">
          <span className="rounded-full bg-[#2A211C] px-3 py-1 font-bold text-[#D4AF7A]">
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

        <h1 className="text-2xl font-extrabold leading-10 text-[#2A211C] sm:text-3xl">
          {post.title}
        </h1>

        <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#8A6234]">
          <User className="h-4 w-4" />
          <span>نویسنده: {post.author}</span>
        </p>

        <p className="text-base leading-8 text-[#594A42]">{post.excerpt}</p>

        {post.coverImage && (
          <div className="overflow-hidden rounded-3xl border border-[#E7DCCE] bg-white shadow-xs">
            <img
              src={post.coverImage}
              alt={post.title}
              className="w-full object-cover"
            />
          </div>
        )}
      </header>

      <div className="mt-8 space-y-9">
        {post.sections.map((section) => (
          <section key={section.heading} className="space-y-3.5">
            <h2 className="text-xl font-extrabold text-[#2A211C]">{section.heading}</h2>

            {section.body && (
              <p className="text-base leading-8 text-[#4B3D35]">{section.body}</p>
            )}

            {section.table && (
              <div className="overflow-hidden rounded-2xl border border-[#E7DCCE] bg-white shadow-xs">
                <table className="w-full text-right text-sm">
                  <thead className="bg-[#2A211C] text-[#FBF8F3]">
                    <tr>
                      <th className="px-4 py-3 font-bold">{section.table.headers[0]}</th>
                      <th className="px-4 py-3 font-bold">{section.table.headers[1]}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0E6D8]">
                    {section.table.rows.map((row) => (
                      <tr key={row.level} className="hover:bg-[#FBF8F3]">
                        <td className="px-4 py-3 font-bold text-[#2A211C]">{row.level}</td>
                        <td className="px-4 py-3 text-[#4B3D35]">
                          <span className="inline-flex items-center gap-2.5">
                            <span
                              className="inline-block h-4 w-4 shrink-0 rounded-full border border-[#2A211C]/20 shadow-xs"
                              style={{ backgroundColor: row.swatchHex }}
                              aria-hidden="true"
                            />
                            <span>{row.color}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {section.bullets && (
              <ul className="space-y-2.5 rounded-2xl border border-[#F0E6D8] bg-white p-5">
                {section.bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-[#4B3D35]">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#B68B56]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {section.note && (
              <div className="flex items-start gap-2.5 rounded-2xl border border-[#D4AF7A]/70 bg-[#F3ECE1] p-4 text-sm leading-7 text-[#4B3D35]">
                <Info className="mt-1 h-4 w-4 shrink-0 text-[#9A7142]" />
                <span>{section.note}</span>
              </div>
            )}
          </section>
        ))}

        {/* Article FAQs */}
        {post.faqs && post.faqs.length > 0 && (
          <section className="space-y-4 rounded-3xl border border-[#E7DCCE] bg-white p-6">
            <div className="flex items-center gap-2 text-[#2A211C]">
              <HelpCircle className="h-5 w-5 text-[#9A7142]" />
              <h2 className="text-xl font-extrabold">سؤالات متداول این آموزش</h2>
            </div>
            <div className="space-y-4">
              {post.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-[#FBF8F3] p-4"
                >
                  <h3 className="text-sm font-bold text-[#2A211C]">{faq.question}</h3>
                  <p className="mt-1.5 text-sm leading-7 text-[#594A42]">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {post.signOff && (
          <blockquote className="rounded-3xl bg-[#2A211C] px-6 py-6 text-center text-[#FBF8F3]">
            <p className="font-brand text-xs tracking-[0.2em] text-[#D4AF7A] uppercase" dir="ltr">
              MASOM HAIR COLORIST
            </p>
            <p className="mt-2 text-base font-bold text-white">{post.signOff}</p>
          </blockquote>
        )}
      </div>

      <div className="mt-12 rounded-3xl bg-[#F3ECE1] p-6 sm:p-8">
        <h2 className="text-lg font-bold text-[#2A211C]">
          نیاز به مشاوره تخصصی برای موهای خودتان دارید؟
        </h2>
        <p className="mt-2 text-sm leading-7 text-[#594A42]">
          برای دریافت مشاوره رایگان و رزرو نوبت رنگ، لایت و اصلاح رنگ در دماوند و ابسرد در واتساپ
          پیام بدهید.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppUrl({ service: post.title })}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1F8A4C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#19723E]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>مشاوره در واتساپ</span>
          </a>
          <Link
            to="/booking"
            className="inline-flex items-center rounded-full bg-[#2A211C] px-5 py-2.5 text-sm font-bold text-[#FBF8F3] hover:bg-[#3F312A]"
          >
            رزرو نوبت آنلاین
          </Link>
        </div>
      </div>
    </article>
  );
}

# Masom Hair Colorist | ماسوم هیر کالریست

رنگ و لایت تخصصی در دماوند و ابسرد — ساخته شده با **React + TypeScript + Vite + Tailwind CSS**، تست خودکار **Vitest** و پایپ‌لاین **GitHub Actions**.

## ویژگی‌ها
- طراحی اختصاصی راست‌به‌چپ (RTL) با فونت فارسی `Vazirmatn` و فونت برند `Cormorant Garamond`
- ۱۰ صفحه کامل: خانه، درباره ماسوم، خدمات رنگ و لایت (۴۱ تکنیک در ۵ دسته)، گالری قبل و بعد تعاملی، تعرفه و پیشنهادهای مناسبتی، رزرو نوبت متصل به واتساپ، قوانین رزرو و کنسلی، تماس و آدرس (نقشه گوگل دماوند/ابسرد)، سوالات متداول، وبلاگ سئو محلی
- دکمه‌های شناور واتساپ و تماس در موبایل
- اسکیمای استاندارد `LocalBusiness / HairSalon` (JSON-LD)، `robots.txt` و `sitemap.xml`
- GitHub Actions برای CI (`lint`, `typecheck`, `test`, `build`) و انتشار خودکار روی GitHub Pages

## شخصی‌سازی سریع (شماره تماس، واتساپ و آدرس)
تمام اطلاعات کسب‌وکار در یک فایل مرکزی قرار دارند:
- `src/config/siteConfig.ts`

## اجرا در VS Code
1. پوشه `D:\Projects\masom-hair-colorist` را در VS Code باز کنید.
2. دستورات زیر را اجرا کنید:
   ```bash
   npm install
   npm run dev
   ```
3. دستورات تست و بیلد:
   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```

export interface GalleryItem {
  id: string;
  title: string;
  category: 'بالیاژ' | 'سامبره' | 'لایت و بابی‌لایت' | 'اصلاح رنگ';
  beforeImage: string;
  afterImage: string;
  duration: string;
  hairHealthNote: string;
  description: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'balayage-honey-caramel',
    title: 'بالیاژ عسلی و کاراملی طبیعی',
    category: 'بالیاژ',
    beforeImage: './images/gallery-before-natural.jpg',
    afterImage: './images/hero-balayage.jpg',
    duration: 'حدود ۴ تا ۵ ساعت',
    hairHealthNote: 'انجام‌شده همراه با مشاوره، تست ساقه و پلکس محافظت‌کننده',
    description:
      'ایجاد بُعد و درخشندگی گرم بدون خط ریشه، مناسب برای مشتریانی که رشد طبیعی و نگهداری آسان می‌خواهند.',
  },
  {
    id: 'sombre-caramel',
    title: 'سامبره کارامل با محوشدگی لطیف',
    category: 'سامبره',
    beforeImage: './images/gallery-before-natural.jpg',
    afterImage: './images/gallery-sombre-caramel.jpg',
    duration: 'حدود ۴ ساعت',
    hairHealthNote: 'با حداقل آسیب ممکن و گلاس براق‌کننده نهایی',
    description:
      'تبدیل رنگ کدر و یکنواخت قبلی به سامبره کارامل درخشان و ابریشمی با حفظ کامل نرمی ساقه مو.',
  },
  {
    id: 'ash-blonde-babylights',
    title: 'بابی‌لایت و بلوند دودی خنک',
    category: 'لایت و بابی‌لایت',
    beforeImage: './images/gallery-before-natural.jpg',
    afterImage: './images/gallery-ash-blonde.jpg',
    duration: 'حدود ۵ ساعت',
    hairHealthNote: 'خنثی‌سازی کامل زردی و نارنجی با تونر خاکستری تخصصی',
    description:
      'رفع کامل رفله‌های نارنجی و اجرای بابی‌لایت ظریف و یکدست در تناژ بلوند دودی و سرد.',
  },
  {
    id: 'color-correction-brass',
    title: 'اصلاح زردی و یکدست‌سازی رنگ',
    category: 'اصلاح رنگ',
    beforeImage: './images/gallery-before-natural.jpg',
    afterImage: './images/hero-balayage.jpg',
    duration: 'حدود ۳ تا ۴ ساعت',
    hairHealthNote: 'بازسازی پیگمنت و احیای درخشندگی ساقه مو',
    description:
      'اصلاح دوگانگی رنگ و رفله‌های ناخواسته با تکنیک بالیاژ معکوس و تونر تخصصی.',
  },
];

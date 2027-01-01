export interface GalleryItem {
  id: string;
  title: string;
  category: 'بالیاژ' | 'سامبره' | 'لایت و بابی‌لایت' | 'رنگ‌های خاص' | 'اصلاح رنگ';
  mode: 'photo' | 'slider';
  image?: string;
  beforeImage?: string;
  afterImage?: string;
  badge?: string;
  duration: string;
  hairHealthNote: string;
  description: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'real-beige-ash-balayage',
    title: 'بالیاژ و لایت بژ دودی (قبل و بعد واقعی)',
    category: 'بالیاژ',
    mode: 'photo',
    image: './images/work-balayage-beige-ba.jpg',
    badge: 'قبل و بعد واقعی',
    duration: 'حدود ۴ تا ۵ ساعت',
    hairHealthNote: 'انجام‌شده همراه با مشاوره، تست ساقه و تونر خنثی‌کننده زردی',
    description:
      'تبدیل رنگ یکنواخت و کدر قبلی به بالیاژ بژ دودی چندبُعدی و ابریشمی با حفظ کامل سلامت و درخشندگی مو.',
  },
  {
    id: 'real-honey-caramel-balayage',
    title: 'بالیاژ عسلی و کاراملی گرم (قبل و بعد واقعی)',
    category: 'بالیاژ',
    mode: 'photo',
    image: './images/work-balayage-honey-ba.jpg',
    badge: 'قبل و بعد واقعی',
    duration: 'حدود ۴ تا ۵ ساعت',
    hairHealthNote: 'روشن‌سازی اصولی با حداقل آسیب ممکن و گلاس براق‌کننده',
    description:
      'ایجاد بُعد، حجم بصری و روشنایی گرم و طبیعی روی پایه مسی-قهوه‌ای بدون خط ریشه.',
  },
  {
    id: 'real-silver-pixie',
    title: 'رنگ خاص سیلور و خاکستری دودی روی مدل پیکسی',
    category: 'رنگ‌های خاص',
    mode: 'photo',
    image: './images/work-silver-pixie.jpg',
    badge: 'نمونه‌کار واقعی',
    duration: 'حدود ۴ ساعت',
    hairHealthNote: 'رسیدن ایمن به پایه روشن و خنثی‌سازی دقیق زردی با پیگمنت بنفش و دودی',
    description:
      'اجرای رنگ سیلور شفاف و دودی یکدست روی موی کوتاه پیکسی با حفظ لطافت و بافت سالم مو.',
  },
  {
    id: 'real-platinum-ice-blonde',
    title: 'بلوند پلاتینه و یخی یکدست (پایه ۱۰)',
    category: 'رنگ‌های خاص',
    mode: 'photo',
    image: './images/work-platinum-blonde.jpg',
    badge: 'نمونه‌کار واقعی',
    duration: 'حدود ۵ ساعت',
    hairHealthNote: 'دکلره کنترل‌شده با ارزیابی مقاومت ساقه و احیای رنگ نهایی',
    description:
      'بلوند بسیار روشن و یکدست از ریشه تا نوک مو با درخشندگی آینه‌ای و بدون رفله زردی.',
  },
  {
    id: 'slider-sombre-caramel',
    title: 'مقایسه تعاملی: سامبره کارامل با محوشدگی لطیف',
    category: 'سامبره',
    mode: 'slider',
    beforeImage: './images/gallery-before-natural.jpg',
    afterImage: './images/gallery-sombre-caramel.jpg',
    badge: 'اسلایدر قبل و بعد',
    duration: 'حدود ۴ ساعت',
    hairHealthNote: 'با حداقل آسیب ممکن و گلاس براق‌کننده نهایی',
    description:
      'تبدیل رنگ کدر قبلی به سامبره کارامل درخشان و ابریشمی با حفظ کامل نرمی ساقه مو.',
  },
  {
    id: 'slider-ash-blonde-babylights',
    title: 'مقایسه تعاملی: بابی‌لایت و بلوند دودی خنک',
    category: 'لایت و بابی‌لایت',
    mode: 'slider',
    beforeImage: './images/gallery-before-natural.jpg',
    afterImage: './images/gallery-ash-blonde.jpg',
    badge: 'اسلایدر قبل و بعد',
    duration: 'حدود ۵ ساعت',
    hairHealthNote: 'خنثی‌سازی کامل زردی و نارنجی با تونر خاکستری تخصصی',
    description:
      'رفع کامل رفله‌های نارنجی و اجرای بابی‌لایت ظریف و یکدست در تناژ بلوند دودی و سرد.',
  },
];

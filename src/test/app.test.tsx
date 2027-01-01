import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { serviceCategories, BLEACH_SAFETY_NOTE } from '../data/services';

function renderAt(route: string) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('WhatsApp booking helpers', () => {
  it('formats the exact Persian pre-filled message with service, date, and time', () => {
    const msg = buildWhatsAppMessage({
      service: 'بالیاژ',
      date: 'پنج‌شنبه ۱۵ بهمن',
      time: '۱۱:۰۰',
      name: 'سارا',
      phone: '09121234567',
    });

    expect(msg).toContain(
      'سلام، برای خدمت بالیاژ در تاریخ پنج‌شنبه ۱۵ بهمن ساعت ۱۱:۰۰ درخواست نوبت دارم.',
    );
    expect(msg).toContain('نام: سارا');
    expect(msg).toContain('شماره تماس: 09121234567');
  });

  it('produces a valid wa.me URL', () => {
    const url = buildWhatsAppUrl({ service: 'سامبره کارامل', date: 'شنبه', time: '۱۴:۰۰' });
    expect(url.startsWith('https://wa.me/')).toBe(true);
    expect(decodeURIComponent(url)).toContain('سامبره کارامل');
  });
});

describe('Services catalog completeness', () => {
  it('contains all 5 categories and 41 required techniques', () => {
    expect(serviceCategories).toHaveLength(5);
    const total = serviceCategories.reduce((sum, cat) => sum + cat.items.length, 0);
    expect(total).toBe(41);

    const names = serviceCategories.flatMap((c) => c.items.map((i) => i.name));
    expect(names).toContain('رنگ بدون آمونیاک');
    expect(names).toContain('مانی‌پیکس');
    expect(names).toContain('سامبره کارامل');
    expect(names).toContain('خاکستری دودی');
    expect(names).toContain('اصلاح زردی و نارنجی');
  });
});

describe('Pages and user flows', () => {
  it('renders HomePage with English-only brand identity, slogan, and Damavand/Absard location', () => {
    renderAt('/');
    expect(screen.getAllByText(/MASOM HAIR COLORIST/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/ماسوم هیر کالریست/i)).not.toBeInTheDocument();
    expect(
      screen.getAllByText(/رنگ و لایت تخصصی، با اولویت سلامت و زیبایی موی شما/i).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByText(/دماوند، ابسرد/i).length).toBeGreaterThan(0);
  });

  it('renders ServicesPage with bleach safety note and working search filter', async () => {
    const user = userEvent.setup();
    renderAt('/services');

    expect(screen.getAllByText(new RegExp(BLEACH_SAFETY_NOTE)).length).toBeGreaterThan(0);

    const searchInput = screen.getByPlaceholderText(/جستجوی تکنیک/i);
    await user.type(searchInput, 'سامبره کارامل');

    expect(screen.getByText('سامبره کارامل')).toBeInTheDocument();
    expect(screen.queryByText('رنگ گیاهی')).not.toBeInTheDocument();
  });

  it('updates live WhatsApp preview and opens WhatsApp on BookingPage submission', async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    renderAt('/booking');

    await user.type(screen.getByLabelText(/نام و نام خانوادگی/i), 'نگار رضایی');
    await user.type(screen.getByLabelText(/شماره موبایل/i), '09120001122');
    await user.type(screen.getByLabelText(/نوع خدمت/i), 'بالیاژ');
    await user.type(screen.getByLabelText(/تاریخ پیشنهادی/i), 'یکشنبه ۲۰ بهمن');
    await user.type(screen.getByLabelText(/ساعت پیشنهادی/i), '۱۲:۰۰');

    expect(
      screen.getByText(
        /سلام، برای خدمت بالیاژ در تاریخ یکشنبه ۲۰ بهمن ساعت ۱۲:۰۰ درخواست نوبت دارم\./,
      ),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /ارسال درخواست نوبت در واتساپ/i }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(openSpy.mock.calls[0]?.[0]).toMatch(/^https:\/\/wa\.me\//);
    openSpy.mockRestore();
  });

  it('renders PoliciesPage with respectful deposit & cancellation wording', () => {
    renderAt('/policies');
    expect(
      screen.getByText(/برای رزرو نوبت، بیعانه دریافت می‌شود/i),
    ).toBeInTheDocument();
  });

  it('renders PricingPage seasonal discount text without hardcoded percentage', () => {
    renderAt('/pricing');
    expect(
      screen.getByText(
        /در برخی مناسبت‌ها تخفیف‌های محدود اعلام می‌شود\. برای اطلاع از درصد تخفیف و شرایط، از طریق واتساپ یا اینستاگرام پیام بدهید\./,
      ),
    ).toBeInTheDocument();
  });

  it('displays the GDPR privacy consent banner and hides it once accepted', async () => {
    localStorage.clear();
    const user = userEvent.setup();
    renderAt('/');

    const dialog = screen.getByRole('dialog', { name: /اعلان حریم خصوصی و کوکی‌ها/i });
    expect(dialog).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'پذیرش' }));
    expect(
      screen.queryByRole('dialog', { name: /اعلان حریم خصوصی و کوکی‌ها/i }),
    ).not.toBeInTheDocument();
  });

  it('renders the full Bleach Levels Guide article with its 10-level table and FAQs', () => {
    renderAt('/blog/bleach-levels-guide');
    expect(
      screen.getByRole('heading', { name: /آموزش جامع شناخت پایه‌های دکلره مو از صفر تا صد/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('پایه ۱')).toBeInTheDocument();
    expect(screen.getByText('پایه ۱۰')).toBeInTheDocument();
    expect(screen.getByText('بلوند خیلی خیلی روشن')).toBeInTheDocument();
    expect(screen.getByText(/آیا پایه ۹ برای رنگ کرمی مناسب است؟/i)).toBeInTheDocument();
  });

  it('renders the Post-Color Hair Care article with all 8 care tips', () => {
    renderAt('/blog/post-color-hair-care');
    expect(
      screen.getByRole('heading', { name: /رازهای مراقبت از مو بعد از رنگ و دکلره/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/۱\. از شامپوی مناسب موهای رنگ‌شده استفاده کنید/i)).toBeInTheDocument();
    expect(screen.getByText(/۸\. نوک موهای آسیب‌دیده را مرتب کوتاه کنید/i)).toBeInTheDocument();
  });

  it('renders real portfolio items on GalleryPage', () => {
    renderAt('/gallery');
    expect(screen.getByText(/رنگ خاص سیلور و خاکستری دودی روی مدل پیکسی/i)).toBeInTheDocument();
    expect(screen.getByText(/بلوند پلاتینه و یخی یکدست/i)).toBeInTheDocument();
  });
});

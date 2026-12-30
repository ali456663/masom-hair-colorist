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
  it('renders HomePage with brand identity, slogan, and Damavand/Absard location', () => {
    renderAt('/');
    expect(screen.getAllByText(/ماسوم هیر کالریست/i).length).toBeGreaterThan(0);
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
});

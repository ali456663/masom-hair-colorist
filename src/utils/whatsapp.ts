import { siteConfig } from '../config/siteConfig';

export interface BookingMessageParams {
  service?: string;
  date?: string;
  time?: string;
  name?: string;
  phone?: string;
  notes?: string;
}

/**
 * Builds the exact Persian WhatsApp booking message requested in the spec:
 * «سلام، برای خدمت [نوع خدمت] در تاریخ [تاریخ] ساعت [ساعت] درخواست نوبت دارم.»
 */
export function buildWhatsAppMessage(params: BookingMessageParams = {}): string {
  const service = params.service?.trim() || '[نوع خدمت]';
  const date = params.date?.trim() || '[تاریخ]';
  const time = params.time?.trim() || '[ساعت]';

  const lines: string[] = [
    `سلام، برای خدمت ${service} در تاریخ ${date} ساعت ${time} درخواست نوبت دارم.`,
  ];

  if (params.name?.trim()) {
    lines.push(`نام: ${params.name.trim()}`);
  }
  if (params.phone?.trim()) {
    lines.push(`شماره تماس: ${params.phone.trim()}`);
  }
  if (params.notes?.trim()) {
    lines.push(`توضیحات: ${params.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(params?: BookingMessageParams): string {
  const message = params
    ? buildWhatsAppMessage(params)
    : 'سلام، برای مشاوره و رزرو نوبت رنگ و لایت در MASOM HAIR COLORIST پیام می‌دهم.';
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneUrl(): string {
  return `tel:${siteConfig.phoneHref}`;
}

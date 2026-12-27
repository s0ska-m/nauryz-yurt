/**
 * ЕДИНЫЙ КОНФИГ КОНТАКТОВ И БРЕНДА NAURYZ YURT
 * Поменяйте данные здесь — они автоматически обновятся на всех страницах (RU и KZ).
 */
export const SITE = {
  brandName: 'Nauryz Yurt',
  domain: 'https://nauryz-yurt.kz',

  // TODO: Заменить на реальный номер телефона и WhatsApp перед запуском
  phoneDisplay: '+7 (700) 000-00-00',
  phoneHref: '+77000000000',
  whatsappNumber: '77000000000',

  // TODO: Заменить на реальный Instagram и почту перед запуском
  instagramHandle: '@nauryz.yurt.kz',
  instagramUrl: 'https://instagram.com/nauryz.yurt.kz',
  email: 'info@nauryz-yurt.kz',

  // TODO: Уточнить адрес склада / шоурума
  address: {
    ru: 'Казахстан, отгрузка со складов в Алматы и Астане',
    kz: 'Қазақстан, Алматы және Астана қоймаларынан жөнелту',
  },
  workingHours: {
    ru: 'Ежедневно с 09:00 до 21:00',
    kz: 'Күн сайын 09:00 – 21:00',
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

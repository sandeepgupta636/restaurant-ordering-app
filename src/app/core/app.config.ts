/** Single place to rebrand or change pricing rules. */
export const APP_CONFIG = {
  name: 'Himal Kitchen',
  tagline: 'Momo, pizza & more, made fresh',
  address: 'Jhamsikhel, Lalitpur',
  phone: '+977 9819965775',
  hours: '10:00 AM – 10:00 PM, every day',
  currency: 'Rs.',
  taxRate: 0.13,
  deliveryFee: 100,
  freeDeliveryAbove: 1500,
  maxQuantity: 20,
  pickupMinutes: 20,
  deliveryMinutes: 40,
} as const;

export type Fulfillment = 'pickup' | 'delivery';
export type Offer = {
  title: string;
  detail: string;
  kind: 'percent' | 'pair' | 'delivery';
  value: number;
};

const DELIVERY_FEE = 12;

function seasonalLabel(month: number): string {
  if (month === 12) return 'Christmas';
  if (month === 2) return 'February favourites';
  if (month === 5) return 'Autumn gifting';
  if (month >= 9 && month <= 11) return 'Spring blooms';
  if (month >= 6 && month <= 8) return 'Winter warmth';
  return 'Summer blooms';
}

export function dailyOffer(date = new Date()): Offer {
  const season = seasonalLabel(date.getMonth() + 1);
  const offers: Offer[] = [
    {
      title: season + ' · 10% off',
      detail: 'Save 10% on flower selections today.',
      kind: 'percent',
      value: 10,
    },
    {
      title: season + ' · Perfect pair',
      detail: 'Save A$8 for every two bouquets.',
      kind: 'pair',
      value: 8,
    },
    {
      title: season + ' · Delivery treat',
      detail: 'Free demo delivery on flower orders of A$80 or more.',
      kind: 'delivery',
      value: 80,
    },
  ];

  return offers[(date.getDate() - 1) % offers.length];
}

function roundMoney(amount: number): number {
  return Math.round(amount * 100) / 100;
}

function offerDiscount(subtotal: number, count: number, offer: Offer): number {
  switch (offer.kind) {
    case 'percent':
      return subtotal * offer.value / 100;
    case 'pair':
      return Math.floor(count / 2) * offer.value;
    default:
      return 0;
  }
}

function deliveryFee(
  subtotal: number,
  count: number,
  method: Fulfillment,
  offer: Offer,
): number {
  const qualifiesForFreeDelivery = offer.kind === 'delivery' && subtotal >= offer.value;
  return count === 0 || method === 'pickup' || qualifiesForFreeDelivery ? 0 : DELIVERY_FEE;
}

export function checkoutTotals(
  subtotal: number,
  count: number,
  method: Fulfillment,
  offer: Offer,
) {
  const discount = roundMoney(Math.min(subtotal, offerDiscount(subtotal, count, offer)));
  const fee = deliveryFee(subtotal, count, method, offer);

  return { subtotal, discount, fee, total: roundMoney(subtotal - discount + fee) };
}

export const eventServices = [
  { name: 'Weddings', description: 'Bridal bouquets, ceremony flowers and reception arrangements.' },
  { name: 'Corporate flowers', description: 'Office arrangements, client gifts and recurring floral displays.' },
  { name: 'Team & community events', description: 'Group celebrations, workshops and event styling.' },
  { name: 'Private celebrations', description: 'Birthdays, anniversaries and bespoke floral arrangements.' },
];

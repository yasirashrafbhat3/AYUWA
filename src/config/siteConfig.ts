export const siteConfig = {
  brand: {
    name: 'AYUWA',
    tagline: 'Rooted in Kashmir. Made for the World.',
    domain: 'https://ayuwa.in',
    email: 'ayuwaofficial@gmail.com',
    instagramHandle: '@ayuwa.in',
    instagramUrl: 'https://www.instagram.com/ayuwa.in/',
    origin: 'Kashmir, India',
    currentBase: 'Bengaluru, Karnataka, India',
    establishedYear: 2025,
  },
  kitchen: {
    isOrderingEnabled: false,
    ownlyUrl: '',
    serviceAreas: ['RT Nagar', 'Hebbal'],
    city: 'Bengaluru, Karnataka',
    currencySymbol: '₹',
  },
};

export function isKitchenOrderLive(): boolean {
  return siteConfig.kitchen.isOrderingEnabled && siteConfig.kitchen.ownlyUrl.startsWith('https://');
}

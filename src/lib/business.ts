// Single source of truth for Sukker Barber's contact details and links.
export const BUSINESS = {
  name: "Sukker Barber",
  nameAr: "صالون حلاقة عربي ..Men barber",
  nameTr: "Berber dükkanı",
  address: "Şehit Muhtar, Taksim Yağhanesi Sk. No:2, 34421 Beyoğlu/İstanbul, Türkiye",
  phoneDisplay: "+90 538 565 43 67",
  phoneLocal: "0538 565 43 67",
  phoneE164: "+905385654367",
  whatsappNumber: "905385654367",
  instagramHandle: "@sukker_barber",
  instagramUrl: "https://www.instagram.com/sukker_barber/",
  // Position looked up from Google for the shop's listing on 2026-12-10.
  placeId: "ChIJlTtDH9y3yhQRnN_szRYZZbM",
  lat: 41.0377868,
  lng: 28.9823541,
  rating: 5.0,
  reviewCount: 1234,
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${BUSINESS.lat},${BUSINESS.lng}&destination_place_id=${BUSINESS.placeId}`;

export const REVIEWS_URL = `https://search.google.com/local/reviews?placeid=${BUSINESS.placeId}`;

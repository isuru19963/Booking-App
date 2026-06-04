/** Verified Unsplash URLs (HTTP 200) — single source for salon & service photos */

const u = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const SERVICE_IMAGES: Record<string, string> = {
  'svc-1': u('1522337360788-8b13dee7a37e'), // haircut
  'svc-2': u('1544161515-4ab6ce6db874'), // massage
  'svc-3': u('1570172619644-dfd03ed5d881'), // facial
  'svc-4': u('1604654894610-df63bc536371'), // manicure
  'svc-5': u('1632345031435-8727f6897d53'), // gel nails
  'svc-6': u('1544367567-0f2fcb009e0b'), // wellness
  'svc-7': u('1519699047748-de8e457a634e'), // scalp / hair care
  'svc-8': u('1519415387722-a1c3bbef716c'), // aromatherapy / spa
};

export const SALON_IMAGES: Record<string, string> = {
  'salon-1': u('1521590832167-7bcbfaa6381f'), // studio interior
  'salon-2': u('1519415387722-a1c3bbef716c'), // spa lounge
  'salon-3': u('1516975080664-ed2fc6a32937'), // nail bar
  'salon-4': u('1522337360788-8b13dee7a37e'), // hair / beauty
  'salon-5': u('1595476108010-b4d1f102b1b1'), // wellness
};

export const CATEGORY_IMAGES: Record<string, string> = {
  hair: u('1522337360788-8b13dee7a37e', 400),
  spa: u('1544161515-4ab6ce6db874', 400),
  nails: u('1604654894610-df63bc536371', 400),
  wellness: u('1544367567-0f2fcb009e0b', 400),
};

export const BUSINESS_HERO = SALON_IMAGES['salon-1'];
export const OFFER_PHOTO = SERVICE_IMAGES['svc-3'];

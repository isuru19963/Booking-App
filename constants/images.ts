import { BUSINESS_HERO, OFFER_PHOTO } from '@/constants/media';
import { SALONS } from '@/utils/salons';

/** Shared marketing / hero assets */
export const IMAGES = {
  businessHero: BUSINESS_HERO,
  offerPhoto: OFFER_PHOTO,
  /** @deprecated Use SALONS from utils/salons */
  salons: SALONS,
} as const;

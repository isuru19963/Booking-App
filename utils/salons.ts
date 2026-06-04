import salonsData from '@/data/salons.json';
import { SALON_IMAGES } from '@/constants/media';
import type { Salon } from '@/types';

function withSalonImages(salons: Salon[]): Salon[] {
  return salons.map((s) => ({
    ...s,
    image: SALON_IMAGES[s.id] ?? s.image,
  }));
}

export const SALONS = withSalonImages(salonsData as Salon[]);

export function getSalonById(id: string): Salon | undefined {
  return SALONS.find((s) => s.id === id);
}

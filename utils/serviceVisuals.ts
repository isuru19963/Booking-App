import { brand } from '@/constants/theme';

const CATEGORY_COLORS: Record<string, [string, string]> = {
  hair: ['#C4B5FD', '#8B5CF6'],
  spa: ['#FBCFE8', '#EC4899'],
  nails: ['#FDE68A', '#F59E0B'],
  wellness: ['#A7F3D0', '#10B981'],
};

export function getServiceColors(categoryId: string): [string, string] {
  return CATEGORY_COLORS[categoryId] ?? [brand.primaryLight, brand.primary];
}

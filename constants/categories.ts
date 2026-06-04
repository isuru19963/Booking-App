import type { Category } from '@/types';
import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { CATEGORY_IMAGES } from '@/constants/media';

export type CategoryIconName = ComponentProps<typeof Ionicons>['name'];

export const CATEGORIES: (Category & {
  iconName: CategoryIconName;
  image: string;
})[] = [
  {
    id: 'hair',
    name: 'Hair',
    icon: 'hair',
    iconName: 'cut-outline',
    image: CATEGORY_IMAGES.hair,
  },
  {
    id: 'spa',
    name: 'Spa',
    icon: 'spa',
    iconName: 'water-outline',
    image: CATEGORY_IMAGES.spa,
  },
  {
    id: 'nails',
    name: 'Nails',
    icon: 'nails',
    iconName: 'hand-left-outline',
    image: CATEGORY_IMAGES.nails,
  },
  {
    id: 'wellness',
    name: 'Wellness',
    icon: 'wellness',
    iconName: 'leaf-outline',
    image: CATEGORY_IMAGES.wellness,
  },
];

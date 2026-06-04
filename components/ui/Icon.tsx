import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';

type IoniconsName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  name: IoniconsName;
  size?: number;
  color: string;
};

export function Icon({ name, size = 22, color }: Props) {
  return <Ionicons name={name} size={size} color={color} />;
}

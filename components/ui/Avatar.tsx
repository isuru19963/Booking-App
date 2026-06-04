import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { radius } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { getServiceColors } from '@/utils/serviceVisuals';

type Props = {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  circle?: boolean;
  categoryId?: string;
};

function initials(label: string): string {
  const parts = label.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return label.slice(0, 2).toUpperCase();
}

const SIZES = { sm: 48, md: 56, lg: 72 };
const FONTS = { sm: 16, md: 18, lg: 22 };

export function Avatar({ label, size = 'md', circle, categoryId }: Props) {
  const { colors } = useAppTheme();
  const dim = SIZES[size];
  const [c1, c2] = categoryId ? getServiceColors(categoryId) : [colors.primaryMuted, colors.primary];

  return (
    <LinearGradient
      colors={[c1, c2]}
      style={[
        styles.wrap,
        {
          width: dim,
          height: dim,
          borderRadius: circle ? dim / 2 : radius.md,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize: FONTS[size] }]}>{initials(label)}</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { color: '#FFFFFF', fontWeight: '700', letterSpacing: 0.5 },
});

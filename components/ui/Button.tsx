import { Pressable, StyleSheet, Text, type ViewStyle } from 'react-native';
import { radius, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  disabled?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  style,
  fullWidth,
}: Props) {
  const { colors } = useAppTheme();

  const bg = disabled
    ? colors.disabled
    : variant === 'primary'
      ? colors.primary
      : variant === 'secondary'
        ? colors.primaryMuted
        : 'transparent';
  const textColor = disabled
    ? colors.textMuted
    : variant === 'primary'
      ? '#FFFFFF'
      : variant === 'outline' || variant === 'ghost'
        ? colors.primary
        : colors.text;
  const borderWidth = variant === 'outline' ? 1 : 0;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        fullWidth && styles.fullWidth,
        {
          backgroundColor: bg,
          borderColor: colors.border,
          borderWidth,
          opacity: pressed && !disabled ? 0.9 : 1,
        },
        style,
      ]}
    >
      <Text style={[styles.text, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    paddingVertical: 15,
    paddingHorizontal: 24,
    borderRadius: radius.xl,
    alignItems: 'center',
  },
  fullWidth: { width: '100%' },
  text: {
    ...typography.bodyMedium,
    fontWeight: '600',
    fontSize: 16,
  },
});

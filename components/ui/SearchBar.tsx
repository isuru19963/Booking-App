import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Icon } from '@/components/ui/Icon';
import { radius, spacing } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  /** Home-style elevated search field */
  elevated?: boolean;
};

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search salon, spa...',
  elevated,
}: Props) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.wrap,
        elevated && styles.wrapElevated,
        {
          backgroundColor: colors.surface,
          borderColor: elevated ? 'transparent' : colors.border,
        },
      ]}
    >
      <View style={[styles.searchIcon, { backgroundColor: colors.primaryMuted }]}>
        <Icon name="search" size={18} color={colors.primary} />
      </View>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text }]}
      />
      {value.length > 0 ? (
        <Pressable onPress={() => onChangeText('')} hitSlop={8}>
          <Icon name="close-circle" size={20} color={colors.textMuted} />
        </Pressable>
      ) : (
        <Icon name="options-outline" size={20} color={colors.textMuted} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 10,
    gap: spacing.sm,
    flex: 1,
  },
  wrapElevated: {
    paddingVertical: 12,
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 5,
  },
  searchIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    flex: 1,
    fontSize: 15,
    padding: 0,
    fontWeight: '500',
  },
});

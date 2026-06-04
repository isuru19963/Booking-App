import { StyleSheet, Text, TextInput, View } from 'react-native';
import { radius, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  keyboardType?: 'default' | 'phone-pad' | 'email-address';
  multiline?: boolean;
};

export function Input({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  required,
  keyboardType = 'default',
  multiline,
}: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrap}>
      <Text style={[styles.label, { color: colors.textSecondary }]}>
        {label}
        {required ? ' *' : ''}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        keyboardType={keyboardType}
        multiline={multiline}
        style={[
          styles.input,
          multiline && styles.multiline,
          {
            backgroundColor: colors.surface,
            borderColor: error ? '#DC2626' : colors.border,
            color: colors.text,
          },
        ]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  label: { ...typography.label, marginBottom: 6, textTransform: 'none' },
  input: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  multiline: { minHeight: 88, textAlignVertical: 'top' },
  error: { color: '#DC2626', fontSize: 12, marginTop: 4 },
});

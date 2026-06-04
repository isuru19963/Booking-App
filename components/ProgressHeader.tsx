import { StyleSheet, Text, View } from 'react-native';
import { typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

const STEPS = ['Booking', 'Expert', 'Schedule', 'Confirm'];

type Props = {
  currentStep: number;
};

export function ProgressHeader({ currentStep }: Props) {
  const { colors } = useAppTheme();

  return (
    <View style={styles.wrap}>
      <View style={styles.track}>
        {STEPS.map((label, i) => {
          const step = i + 1;
          const active = step === currentStep;
          const done = step < currentStep;
          const isLast = i === STEPS.length - 1;
          return (
            <View key={label} style={styles.stepCol}>
              <View style={styles.stepRow}>
                <View
                  style={[
                    styles.dot,
                    {
                      backgroundColor: done || active ? colors.primary : colors.surface,
                      borderColor: done || active ? colors.primary : colors.border,
                    },
                  ]}
                >
                  {done ? (
                    <Text style={styles.check}>✓</Text>
                  ) : (
                    <View
                      style={[
                        styles.innerDot,
                        { backgroundColor: active ? '#FFF' : colors.border },
                      ]}
                    />
                  )}
                </View>
                {!isLast && (
                  <View
                    style={[
                      styles.line,
                      { backgroundColor: done ? colors.primary : colors.border },
                    ]}
                  />
                )}
              </View>
              <Text
                style={[
                  styles.stepLabel,
                  { color: active || done ? colors.primary : colors.textMuted },
                ]}
                numberOfLines={1}
              >
                {label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 20 },
  track: { flexDirection: 'row', alignItems: 'flex-start' },
  stepCol: { flex: 1, alignItems: 'center' },
  stepRow: { flexDirection: 'row', alignItems: 'center', width: '100%' },
  dot: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  innerDot: { width: 8, height: 8, borderRadius: 4 },
  line: { flex: 1, height: 2, marginHorizontal: 4 },
  check: { color: '#FFF', fontSize: 10, fontWeight: '700' },
  stepLabel: { ...typography.caption, fontSize: 10, marginTop: 8, fontWeight: '600' },
});

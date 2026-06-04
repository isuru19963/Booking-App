import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, shadow, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { toISODate } from '@/utils/format';

type Props = {
  selectedDate: string | null;
  onSelectDate: (iso: string) => void;
  daysAhead?: number;
};

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export function MonthCalendar({ selectedDate, onSelectDate, daysAhead = 14 }: Props) {
  const { colors } = useAppTheme();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, viewMonth] = (() => {
    const base = selectedDate ? new Date(selectedDate + 'T12:00:00') : today;
    return [base.getFullYear(), base.getMonth()];
  })();

  const firstDay = new Date(viewYear, viewMonth, 1);
  const startPad = firstDay.getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const maxDate = new Date(today);
  maxDate.setDate(today.getDate() + daysAhead - 1);

  const cells: (number | null)[] = [];
  for (let i = 0; i < startPad; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const monthLabel = firstDay.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <View
      style={[
        styles.wrap,
        shadow.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.month, { color: colors.text }]}>{monthLabel}</Text>
      <View style={styles.weekRow}>
        {WEEKDAYS.map((w, idx) => (
          <Text key={`${w}-${idx}`} style={[styles.weekday, { color: colors.textMuted }]}>
            {w}
          </Text>
        ))}
      </View>
      <View style={styles.grid}>
        {cells.map((day, idx) => {
          if (day === null) return <View key={`e-${idx}`} style={styles.cell} />;

          const date = new Date(viewYear, viewMonth, day);
          const iso = toISODate(date);
          const isPast = date < today;
          const isBeyond = date > maxDate;
          const disabled = isPast || isBeyond;
          const selected = selectedDate === iso;

          return (
            <Pressable
              key={iso}
              disabled={disabled}
              onPress={() => onSelectDate(iso)}
              style={styles.cell}
            >
              <View
                style={[
                  styles.day,
                  selected && styles.daySelected,
                  selected && { backgroundColor: colors.primary },
                  disabled && { opacity: 0.3 },
                ]}
              >
                <Text
                  style={[
                    styles.dayText,
                    { color: selected ? '#FFF' : colors.text },
                  ]}
                >
                  {day}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: 16,
    marginBottom: 16,
  },
  month: { ...typography.headline, marginBottom: 14, textAlign: 'center' },
  weekRow: { flexDirection: 'row', marginBottom: 8 },
  weekday: { flex: 1, textAlign: 'center', ...typography.label, textTransform: 'none' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center' },
  day: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  daySelected: {
    borderRadius: 18,
  },
  dayText: { ...typography.caption, fontWeight: '600' },
});

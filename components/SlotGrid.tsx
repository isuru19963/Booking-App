import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import type { TimeSlot } from '@/types';
import { formatTime12 } from '@/utils/format';

type Props = {
  slots: TimeSlot[];
  selectedTime: string | null;
  onSelect: (time: string) => void;
};

export function SlotGrid({ slots, selectedTime, onSelect }: Props) {
  const { colors } = useAppTheme();

  if (slots.length === 0) {
    return (
      <Text style={[styles.empty, { color: colors.textSecondary }]}>
        No slots available for this date.
      </Text>
    );
  }

  return (
    <View style={styles.grid}>
      {slots.map((slot) => {
        const selected = selectedTime === slot.time;
        const disabled = !slot.available;
        return (
          <Pressable
            key={slot.time}
            disabled={disabled}
            onPress={() => onSelect(slot.time)}
            style={[
              styles.slot,
              {
                backgroundColor: disabled
                  ? colors.slotBooked
                  : selected
                    ? colors.primary
                    : colors.surface,
                borderColor: selected ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.time,
                {
                  color: disabled
                    ? colors.disabled
                    : selected
                      ? '#FFFFFF'
                      : colors.text,
                },
              ]}
            >
              {formatTime12(slot.time)}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  slot: {
    width: '31%',
    paddingVertical: 11,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
  },
  time: { ...typography.caption, fontWeight: '600' },
  empty: { ...typography.body, textAlign: 'center', paddingVertical: 24 },
});

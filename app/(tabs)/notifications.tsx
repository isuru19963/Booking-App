import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Icon } from '@/components/ui/Icon';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';

const MOCK = [
  { id: '1', title: 'Booking confirmed', body: 'Your Signature Haircut is confirmed for tomorrow.', time: '2h ago' },
  { id: '2', title: 'Reminder', body: 'Glow Facial appointment in 24 hours.', time: '1d ago' },
  { id: '3', title: 'Special offer', body: '20% off spa packages this week at Studio One.', time: '2d ago' },
];

export default function NotificationsScreen() {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={styles.pad}>
        {MOCK.map((n) => (
          <View
            key={n.id}
            style={[styles.card, shadow.soft, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <View style={[styles.icon, { backgroundColor: colors.primaryMuted }]}>
              <Icon name="notifications" size={20} color={colors.primary} />
            </View>
            <View style={styles.body}>
              <Text style={[styles.title, { color: colors.text }]}>{n.title}</Text>
              <Text style={[styles.bodyText, { color: colors.textSecondary }]}>{n.body}</Text>
              <Text style={[styles.time, { color: colors.textMuted }]}>{n.time}</Text>
            </View>
          </View>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  pad: { padding: spacing.md },
  card: {
    flexDirection: 'row',
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    marginBottom: spacing.sm,
    gap: spacing.md,
  },
  icon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1 },
  title: { ...typography.bodyMedium, fontWeight: '600' },
  bodyText: { ...typography.caption, marginTop: 4 },
  time: { fontSize: 11, marginTop: 6 },
});

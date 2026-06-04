import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Icon } from '@/components/ui/Icon';
import { SearchBar } from '@/components/ui/SearchBar';
import { brand } from '@/constants/theme';
import { radius, shadow, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useProfileStore } from '@/store/profileStore';

type Props = {
  query: string;
  onChangeQuery: (q: string) => void;
  onNotifications?: () => void;
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0]?.[0] ?? 'G').toUpperCase();
}

export function HomeHeader({ query, onChangeQuery, onNotifications }: Props) {
  const { colors } = useAppTheme();
  const name = useProfileStore((s) => s.profile.name);
  const displayName = name.trim() || 'Guest';

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good Morning' : hour < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View style={styles.wrap}>
      <View style={styles.topRow}>
        <LinearGradient
          colors={[brand.gradientStart, brand.gradientEnd]}
          style={styles.avatarRing}
        >
          <View style={[styles.avatar, { backgroundColor: colors.card }]}>
            <Text style={[styles.avatarText, { color: colors.primary }]}>
              {initials(displayName)}
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.greeting}>
          <Text style={[styles.hello, { color: colors.textSecondary }]}>
            Hello, {displayName.split(' ')[0]}
          </Text>
          <Text style={[styles.greetingText, { color: colors.text }]}>{greeting}</Text>
          <View style={styles.locationRow}>
            <Icon name="location" size={13} color={colors.primary} />
            <Text style={[styles.location, { color: colors.textMuted }]}>
              San Francisco, CA
            </Text>
          </View>
        </View>

        <Pressable
          onPress={onNotifications}
          style={[styles.bell, shadow.soft, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <Icon name="notifications-outline" size={22} color={colors.primary} />
          <View style={[styles.bellDot, { backgroundColor: brand.error }]} />
        </Pressable>
      </View>

      <View style={shadow.soft}>
        <SearchBar
          value={query}
          onChangeText={onChangeQuery}
          placeholder="Find salon, spa, or service..."
          elevated
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  avatarRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    padding: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 17, fontWeight: '700' },
  greeting: { flex: 1 },
  hello: { ...typography.caption, marginBottom: 2 },
  greetingText: { fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  location: { fontSize: 12, fontWeight: '500' },
  bell: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellDot: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#FFF',
  },
});

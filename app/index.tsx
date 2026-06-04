import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { brand } from '@/constants/theme';
import { radius, spacing, typography } from '@/constants/typography';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useOnboardingStore } from '@/store/onboardingStore';

export default function WelcomeScreen() {
  const { colors } = useAppTheme();
  const { onboarded, hydrated, setOnboarded } = useOnboardingStore();

  useEffect(() => {
    if (hydrated && onboarded) {
      router.replace('/(tabs)/explore');
    }
  }, [hydrated, onboarded]);

  const continueGuest = async () => {
    try {
      await setOnboarded();
      router.replace('/(tabs)/explore');
    } catch {
      router.replace('/(tabs)/explore');
    }
  };

  if (!hydrated || onboarded) {
    return (
      <View style={[styles.loader, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={brand.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        <LinearGradient colors={[brand.gradientStart, brand.gradientEnd]} style={styles.logoMark}>
          <Text style={styles.logoText}>BE</Text>
        </LinearGradient>
        <Text style={[styles.title, { color: colors.text }]}>BookEasy</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Book beauty & wellness in under 60 seconds
        </Text>
        <Text style={[styles.desc, { color: colors.textMuted }]}>
          Discover salons, choose experts, and confirm appointments with a simple, elegant experience.
        </Text>
      </View>
      <View style={styles.footer}>
        <Button title="Get Started" onPress={continueGuest} fullWidth />
        <Text style={[styles.hint, { color: colors.textMuted }]}>
          Continue as guest · No sign-up required
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  loader: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: spacing.lg },
  logoMark: {
    width: 72,
    height: 72,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  logoText: { color: '#FFF', fontSize: 26, fontWeight: '800' },
  title: { ...typography.display, fontSize: 32, marginBottom: spacing.sm },
  subtitle: { ...typography.bodyMedium, marginBottom: spacing.md },
  desc: { ...typography.body },
  footer: { padding: spacing.lg },
  hint: { ...typography.caption, textAlign: 'center', marginTop: spacing.md },
});

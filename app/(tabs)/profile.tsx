import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/SectionHeader';
import { radius, spacing, typography } from '@/constants/typography';
import { BUSINESS } from '@/constants/business';
import { useAppTheme } from '@/hooks/useAppTheme';
import { useProfileStore } from '@/store/profileStore';
import { useThemeStore } from '@/store/themeStore';
import type { ThemeMode } from '@/types';

export default function ProfileScreen() {
  const { colors, isDark } = useAppTheme();
  const { profile, notifications, updateProfile, updateNotifications } = useProfileStore();
  const { mode, setMode } = useThemeStore();
  const [name, setName] = useState(profile.name);
  const [phone, setPhone] = useState(profile.phone);
  const [email, setEmail] = useState(profile.email);

  useEffect(() => {
    setName(profile.name);
    setPhone(profile.phone);
    setEmail(profile.email);
  }, [profile.name, profile.phone, profile.email]);

  const cycleTheme = async () => {
    const order: ThemeMode[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(mode) + 1) % order.length];
    await setMode(next);
  };

  const saveProfile = async () => {
    await updateProfile({ name, phone, email });
    Alert.alert('Saved', 'Your profile has been updated.');
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.pageTitle, { color: colors.text }]}>Profile</Text>

        <SectionHeader title="Personal info" subtitle="Update your contact details" />
        <Input label="Name" value={name} onChangeText={setName} />
        <Input label="Phone" value={phone} onChangeText={setPhone} keyboardType="phone-pad" />
        <Input label="Email" value={email} onChangeText={setEmail} keyboardType="email-address" />
        <Button title="Save changes" onPress={saveProfile} fullWidth />

        <SectionHeader title="Notifications" subtitle="Alerts & reminders" />
        <View style={[styles.group, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.row, { borderColor: colors.border }]}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Booking reminders</Text>
            <Switch
              value={notifications.bookingReminders}
              onValueChange={(v) => updateNotifications({ bookingReminders: v })}
              trackColor={{ true: colors.primary }}
            />
          </View>
          <View style={[styles.row, { borderColor: colors.border }]}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>Promotions</Text>
            <Switch
              value={notifications.promotions}
              onValueChange={(v) => updateNotifications({ promotions: v })}
              trackColor={{ true: colors.primary }}
            />
          </View>
          <View style={[styles.row, { borderColor: colors.border }]}>
            <Text style={[styles.rowLabel, { color: colors.text }]}>SMS updates</Text>
            <Switch
              value={notifications.smsUpdates}
              onValueChange={(v) => updateNotifications({ smsUpdates: v })}
              trackColor={{ true: colors.primary }}
            />
          </View>
        </View>

        <SectionHeader title="Appearance" />
        <Pressable
          onPress={cycleTheme}
          style={[styles.group, styles.row, { borderColor: colors.border, backgroundColor: colors.card }]}
        >
          <Text style={[styles.rowLabel, { color: colors.text }]}>Theme</Text>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>
            {mode === 'system' ? `System (${isDark ? 'Dark' : 'Light'})` : mode}
          </Text>
        </Pressable>

        <SectionHeader title="Support" />
        <Pressable onPress={() => router.push('/business')} style={styles.link}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>About Studio One</Text>
        </Pressable>
        <Pressable onPress={() => Linking.openURL(`tel:${BUSINESS.phone}`)} style={styles.link}>
          <Text style={{ color: colors.primary, fontWeight: '600' }}>Contact us</Text>
        </Pressable>
        <Text style={[styles.version, { color: colors.textMuted }]}>BookEasy v1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: spacing.md, paddingBottom: spacing.xxl },
  pageTitle: { ...typography.title, marginBottom: spacing.lg },
  group: {
    borderRadius: radius.lg,
    borderWidth: 1,
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
  },
  rowLabel: { ...typography.body },
  link: { paddingVertical: 12 },
  version: { ...typography.caption, textAlign: 'center', marginTop: spacing.xl },
});

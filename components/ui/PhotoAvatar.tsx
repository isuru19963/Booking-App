import { StyleSheet, Text, View } from 'react-native';
import { AppImage } from '@/components/ui/AppImage';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  uri: string;
  name: string;
  size?: number;
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function PhotoAvatar({ uri, name, size = 56 }: Props) {
  const { colors } = useAppTheme();
  const hasPhoto = uri?.startsWith('http');

  return (
    <View style={[styles.wrap, { width: size, height: size, borderRadius: size / 2 }]}>
      {hasPhoto ? (
        <AppImage uri={uri} style={{ width: size, height: size, borderRadius: size / 2 }} />
      ) : (
        <View style={[styles.fallback, { backgroundColor: colors.primaryMuted, borderRadius: size / 2 }]}>
          <Text style={[styles.initials, { color: colors.primary, fontSize: size * 0.3 }]}>
            {initials(name)}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { overflow: 'hidden' },
  fallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: { fontWeight: '700' },
});

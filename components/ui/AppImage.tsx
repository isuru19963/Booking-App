import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, type ImageStyle, type StyleProp } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';

type Props = {
  uri: string;
  style?: StyleProp<ImageStyle>;
  contentFit?: 'cover' | 'contain' | 'fill';
  fallbackLabel?: string;
};

export function AppImage({ uri, style, contentFit = 'cover', fallbackLabel }: Props) {
  const { colors } = useAppTheme();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [uri]);

  const flat = StyleSheet.flatten(style) ?? {};
  const hasPhoto = uri?.startsWith('http') && !failed;

  if (!hasPhoto) {
    return (
      <View style={[styles.fallback, flat, { backgroundColor: colors.primaryMuted }]}>
        {fallbackLabel ? (
          <Text style={[styles.fallbackText, { color: colors.primary }]}>{fallbackLabel}</Text>
        ) : null}
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={flat}
      contentFit={contentFit}
      transition={200}
      cachePolicy="memory-disk"
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    minWidth: 48,
  },
  fallbackText: { fontSize: 24, fontWeight: '700' },
});

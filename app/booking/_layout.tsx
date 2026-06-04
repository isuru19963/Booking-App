import { Stack, router } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { useAppTheme } from '@/hooks/useAppTheme';

export default function BookingLayout() {
  const { colors } = useAppTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        headerShadowVisible: false,
        headerBackVisible: false,
        contentStyle: { backgroundColor: colors.background },
        headerLeft: () => (
          <Pressable onPress={() => router.back()} style={{ paddingRight: 12 }}>
            <Text style={{ color: colors.primary, fontSize: 16 }}>Back</Text>
          </Pressable>
        ),
        headerRight: () => null,
      }}
    >
      <Stack.Screen name="service" options={{ title: 'Book' }} />
      <Stack.Screen name="professional" options={{ title: 'Book' }} />
      <Stack.Screen name="datetime" options={{ title: 'Book' }} />
      <Stack.Screen name="confirm" options={{ title: 'Book' }} />
      <Stack.Screen name="success" options={{ headerShown: false }} />
    </Stack>
  );
}

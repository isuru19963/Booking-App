import {
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { radius as radiusTokens, shadow } from '@/constants/typography';

export type ShadowLevel = 'soft' | 'card' | 'lifted';

type Props = {
  children: React.ReactNode;
  shadow?: ShadowLevel;
  radius?: number;
  outerStyle?: StyleProp<ViewStyle>;
  innerStyle?: StyleProp<ViewStyle>;
  onPress?: PressableProps['onPress'];
  disabled?: boolean;
};

/**
 * Outer shell renders shadow; inner clips content (overflow hidden).
 * Never put overflow:hidden on the same view as shadow styles.
 */
export function CardShell({
  children,
  shadow: level = 'soft',
  radius: r = radiusTokens.lg,
  outerStyle,
  innerStyle,
  onPress,
  disabled,
}: Props) {
  const shell = [{ borderRadius: r }, shadow[level], outerStyle];

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [...shell, pressed && styles.pressed]}
      >
        <View style={[{ borderRadius: r, overflow: 'hidden' }, innerStyle]}>{children}</View>
      </Pressable>
    );
  }

  return (
    <View style={shell}>
      <View style={[{ borderRadius: r, overflow: 'hidden' }, innerStyle]}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: { opacity: 0.94, transform: [{ scale: 0.985 }] },
});

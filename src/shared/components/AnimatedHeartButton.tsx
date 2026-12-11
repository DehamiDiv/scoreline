import React from 'react';
import { Pressable, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useAppTheme } from '../hooks/reduxHooks';
import { AppIcon } from './AppIcon';

interface AnimatedHeartButtonProps {
  isFavourite: boolean;
  onPress: () => void;
  inactiveColor?: string;
  style?: StyleProp<ViewStyle>;
}

/** Favourite toggle button with a smooth Reanimated spring scale interaction. */
export function AnimatedHeartButton({
  isFavourite,
  onPress,
  inactiveColor,
  style,
}: AnimatedHeartButtonProps) {
  const theme = useAppTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSequence(
      withSpring(1.35, { damping: 10, stiffness: 250 }),
      withSpring(1, { damping: 12, stiffness: 200 }),
    );
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={
        isFavourite ? 'Remove from favourites' : 'Add to favourites'
      }
      style={[
        styles.button,
        {
          minWidth: theme.touchTarget.minSize,
          minHeight: theme.touchTarget.minSize,
        },
        style,
      ]}
    >
      <Animated.View style={animatedStyle}>
        <AppIcon
          name="heart"
          size={20}
          color={
            isFavourite
              ? theme.colors.favourite
              : inactiveColor ?? theme.colors.textSecondary
          }
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

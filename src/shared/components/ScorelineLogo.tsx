import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useAppTheme } from '../hooks/reduxHooks';

interface ScorelineLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: { box: 42, radius: 12 },
  md: { box: 72, radius: 18 },
  lg: { box: 92, radius: 22 },
} as const;

const logoSource = require('../assets/scoreline-logo.jpg');

/** Scoreline brand emblem rendering the custom app logo asset. */
export function ScorelineLogo({ size = 'md' }: ScorelineLogoProps) {
  const theme = useAppTheme();
  const dims = SIZE_MAP[size];

  return (
    <View
      style={[
        styles.container,
        {
          width: dims.box,
          height: dims.box,
          borderRadius: dims.radius,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <Image
        source={logoSource}
        style={styles.image}
        resizeMode="cover"
        accessibilityLabel="Scoreline logo"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
    borderWidth: 1,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});

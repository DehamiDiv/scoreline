import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/reduxHooks';
import { AppIcon } from './AppIcon';

interface OfflineBannerProps {
  visible: boolean;
}

/** Displays a dismissible offline warning banner when network connectivity is lost. */
export function OfflineBanner({ visible }: OfflineBannerProps) {
  const theme = useAppTheme();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (!visible) {
      setDismissed(false);
    }
  }, [visible]);

  if (!visible || dismissed) {
    return null;
  }

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: theme.colors.bannerBg,
          borderRadius: theme.borderRadius.md,
          marginHorizontal: theme.spacing.md,
          marginBottom: theme.spacing.sm + 4,
          paddingLeft: theme.spacing.md,
          paddingRight: theme.spacing.xs,
        },
      ]}
    >
      <AppIcon name="wifi-off" size={18} color={theme.colors.bannerText} />
      <Text
        style={[
          theme.typography.bodySmall,
          styles.message,
          { color: theme.colors.bannerText, marginLeft: theme.spacing.sm },
        ]}
      >
        You are offline. Showing cached data.
      </Text>
      <Pressable
        onPress={() => setDismissed(true)}
        accessibilityLabel="Dismiss offline banner"
        style={[
          styles.closeButton,
          {
            minWidth: theme.touchTarget.minSize,
            minHeight: theme.touchTarget.minSize,
          },
        ]}
      >
        <AppIcon name="x" size={18} color={theme.colors.bannerText} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  message: {
    flex: 1,
    fontWeight: '500',
  },
  closeButton: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

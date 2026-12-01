import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/reduxHooks';
import { AppIcon } from './AppIcon';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  const theme = useAppTheme();

  return (
    <View style={[styles.container, { padding: theme.spacing.xl }]}>
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: theme.colors.surfaceElevated },
        ]}
      >
        <AppIcon name="alert-circle" size={28} color={theme.colors.error} />
      </View>
      <Text
        style={[
          theme.typography.h3,
          styles.centeredText,
          { color: theme.colors.textPrimary, marginTop: theme.spacing.md },
        ]}
      >
        Something went wrong
      </Text>
      <Text
        style={[
          theme.typography.bodySmall,
          styles.centeredText,
          { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
        ]}
      >
        {message}
      </Text>

      <Pressable
        onPress={onRetry}
        style={[
          styles.retryButton,
          {
            backgroundColor: theme.colors.primary,
            borderRadius: theme.borderRadius.md,
            minHeight: theme.touchTarget.minSize,
            paddingHorizontal: theme.spacing.lg,
            marginTop: theme.spacing.lg,
          },
        ]}
      >
        <AppIcon
          name="refresh-cw"
          size={16}
          color={theme.colors.primaryContrast}
        />
        <Text
          style={[
            theme.typography.button,
            {
              color: theme.colors.primaryContrast,
              marginLeft: theme.spacing.sm,
            },
          ]}
        >
          Retry
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centeredText: {
    textAlign: 'center',
  },
  retryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '../hooks/reduxHooks';
import { AppIcon } from './AppIcon';

interface EmptyStateProps {
  iconName?: string;
  title: string;
  subtitle: string;
}

export function EmptyState({
  iconName = 'inbox',
  title,
  subtitle,
}: EmptyStateProps) {
  const theme = useAppTheme();

  return (
    <View style={[styles.container, { padding: theme.spacing.xl }]}>
      <View
        style={[
          styles.iconCircle,
          { backgroundColor: theme.colors.surfaceElevated },
        ]}
      >
        <AppIcon
          name={iconName}
          size={28}
          color={theme.colors.textSecondary}
        />
      </View>
      <Text
        style={[
          theme.typography.h3,
          styles.centeredText,
          { color: theme.colors.textPrimary, marginTop: theme.spacing.md },
        ]}
      >
        {title}
      </Text>
      <Text
        style={[
          theme.typography.bodySmall,
          styles.centeredText,
          { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
        ]}
      >
        {subtitle}
      </Text>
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
});

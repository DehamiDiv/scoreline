import React from 'react';
import Feather from 'react-native-vector-icons/Feather';
import { useAppTheme } from '../hooks/reduxHooks';

interface AppIconProps {
  name: string;
  size?: number;
  color?: string;
}

/** Wrapper around Feather icons so all app icons follow a consistent icon set and theme. */
export function AppIcon({ name, size = 22, color }: AppIconProps) {
  const theme = useAppTheme();
  return <Feather name={name} size={size} color={color ?? theme.colors.textPrimary} />;
}

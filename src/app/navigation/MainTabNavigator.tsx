import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from './types';
import { HomeNavigator } from './HomeNavigator';
import { FavouritesScreen } from '../../features/favourites/screens/FavouritesScreen';
import { AppIcon } from '../../shared/components/AppIcon';
import { useAppTheme } from '../../shared/hooks/reduxHooks';

const Tab = createBottomTabNavigator<MainTabParamList>();

function renderHomeIcon({ color, size }: { color: string; size: number }) {
  return <AppIcon name="home" size={size} color={color} />;
}

function renderFavouritesIcon({ color, size }: { color: string; size: number }) {
  return <AppIcon name="heart" size={size} color={color} />;
}

export function MainTabNavigator() {
  const theme = useAppTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textSecondary,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
        },
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.textPrimary,
        headerShadowVisible: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: renderHomeIcon,
        }}
      />
      <Tab.Screen
        name="FavouritesTab"
        component={FavouritesScreen}
        options={{
          title: 'Favourites',
          tabBarIcon: renderFavouritesIcon,
        }}
      />
    </Tab.Navigator>
  );
}

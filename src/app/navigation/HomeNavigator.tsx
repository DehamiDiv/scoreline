import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from './types';
import { HomeScreen } from '../../features/sports/screens/HomeScreen';
import { DetailsScreen } from '../../features/sports/screens/DetailsScreen';
import { useAppTheme } from '../../shared/hooks/reduxHooks';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export function HomeNavigator() {
  const theme = useAppTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.colors.surface },
        headerTintColor: theme.colors.textPrimary,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="HomeList"
        component={HomeScreen}
        options={{ title: 'Scoreline' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Team Details' }}
      />
    </Stack.Navigator>
  );
}

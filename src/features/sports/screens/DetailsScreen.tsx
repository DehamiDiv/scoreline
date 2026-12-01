import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../app/navigation/types';
import { useAppTheme } from '../../../shared/hooks/reduxHooks';

type Props = NativeStackScreenProps<HomeStackParamList, 'Details'>;

export function DetailsScreen({ route }: Props) {
  const { itemId } = route.params;
  const theme = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: theme.colors.background, padding: theme.spacing.lg },
      ]}
    >
      <Text style={[theme.typography.h2, { color: theme.colors.textPrimary }]}>
        Item Details
      </Text>
      <Text
        style={[
          theme.typography.body,
          { color: theme.colors.textSecondary, marginTop: theme.spacing.sm },
        ]}
      >
        Loaded item ID: {itemId}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});

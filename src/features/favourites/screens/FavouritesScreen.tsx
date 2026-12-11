import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { MainTabParamList } from '../../../app/navigation/types';
import { AppIcon } from '../../../shared/components/AppIcon';
import { EmptyState } from '../../../shared/components/EmptyState';
import {
  useAppDispatch,
  useAppSelector,
  useAppTheme,
} from '../../../shared/hooks/reduxHooks';
import { TeamCard } from '../../sports/components/TeamCard';
import type { TeamItem } from '../../sports/types';
import { toggleFavouriteThunk } from '../favouritesSlice';

type Props = BottomTabScreenProps<MainTabParamList, 'FavouritesTab'>;

export function FavouritesScreen({ navigation }: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const favourites = useAppSelector(state => state.favourites.items);

  const renderItem = useCallback(
    ({ item }: { item: TeamItem }) => (
      <TeamCard
        team={item}
        isFavourite
        onPress={() =>
          navigation.navigate('HomeTab', {
            screen: 'Details',
            params: { itemId: item.idTeam },
          })
        }
        onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
      />
    ),
    [dispatch, navigation],
  );

  const countLabel =
    favourites.length === 1
      ? '1 saved team'
      : `${favourites.length} saved teams`;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.background,
          paddingTop: insets.top,
        },
      ]}
    >
      <View
        style={[
          styles.header,
          {
            paddingHorizontal: theme.spacing.md,
            paddingVertical: theme.spacing.md,
          },
        ]}
      >
        <View style={styles.titleRow}>
          <AppIcon name="heart" size={22} color={theme.colors.favourite} />
          <Text
            style={[
              theme.typography.h2,
              { color: theme.colors.textPrimary, marginLeft: theme.spacing.sm },
            ]}
          >
            Favourites
          </Text>
        </View>
        <Text
          style={[
            theme.typography.bodySmall,
            { color: theme.colors.textSecondary, marginTop: theme.spacing.xs },
          ]}
        >
          {countLabel}
        </Text>
      </View>

      {favourites.length === 0 ? (
        <EmptyState
          iconName="heart"
          title="No saved teams yet"
          subtitle="Tap the heart icon on any team to save it to your favourites."
        />
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={item => item.idTeam}
          renderItem={renderItem}
          contentContainerStyle={{
            paddingHorizontal: theme.spacing.md,
            paddingBottom: theme.spacing.lg,
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {},
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

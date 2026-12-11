import React, { useCallback, useEffect, useRef } from 'react';
import {
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../app/navigation/types';
import { AppIcon } from '../../../shared/components/AppIcon';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingState } from '../../../shared/components/LoadingState';
import { OfflineBanner } from '../../../shared/components/OfflineBanner';
import { ScorelineLogo } from '../../../shared/components/ScorelineLogo';
import {
  useAppDispatch,
  useAppSelector,
  useAppTheme,
} from '../../../shared/hooks/reduxHooks';
import { useNetworkStatus } from '../../../shared/hooks/useNetworkStatus';
import { toggleAndPersistTheme } from '../../../shared/theme/themeSlice';
import { logoutThunk } from '../../auth/authSlice';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { TeamCard } from '../components/TeamCard';
import { fetchTeamsThunk, loadCachedTeamsThunk } from '../sportsSlice';
import type { TeamItem } from '../types';

type Props = NativeStackScreenProps<HomeStackParamList, 'HomeList'>;

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) {
    return 'Good morning';
  }
  if (hour < 18) {
    return 'Good afternoon';
  }
  return 'Good evening';
}

export function HomeScreen({ navigation }: Props) {
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const { isOffline } = useNetworkStatus();
  const wasOfflineRef = useRef(false);

  const user = useAppSelector(state => state.auth.user);
  const { teams, isLoading, isRefreshing, error } = useAppSelector(
    state => state.sports,
  );
  const favouriteItems = useAppSelector(state => state.favourites.items);

  useEffect(() => {
    dispatch(loadCachedTeamsThunk()).then(() => {
      if (!isOffline) {
        dispatch(fetchTeamsThunk());
      }
    });
    // Only run initial load on mount; reconnect refresh is handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch]);

  useEffect(() => {
    if (wasOfflineRef.current && !isOffline) {
      dispatch(fetchTeamsThunk({ isRefresh: true }));
    }
    wasOfflineRef.current = isOffline;
  }, [dispatch, isOffline]);

  const handleRefresh = useCallback(() => {
    dispatch(fetchTeamsThunk({ isRefresh: true }));
  }, [dispatch]);

  const handleRetry = useCallback(() => {
    dispatch(fetchTeamsThunk());
  }, [dispatch]);

  const renderTeam = useCallback(
    ({ item }: { item: TeamItem }) => {
      const isFav = favouriteItems.some(fav => fav.idTeam === item.idTeam);
      return (
        <TeamCard
          team={item}
          isFavourite={isFav}
          onPress={() =>
            navigation.navigate('Details', { itemId: item.idTeam })
          }
          onToggleFavourite={() => dispatch(toggleFavouriteThunk(item))}
        />
      );
    },
    [dispatch, favouriteItems, navigation],
  );

  const renderContent = () => {
    if (isLoading && teams.length === 0) {
      return <LoadingState message="Loading Premier League teams..." />;
    }

    if (error && teams.length === 0) {
      return <ErrorState message={error} onRetry={handleRetry} />;
    }

    if (teams.length === 0) {
      return (
        <EmptyState
          iconName="shield"
          title="No teams available"
          subtitle="Pull down to refresh and load the latest teams."
        />
      );
    }

    return (
      <FlatList
        data={teams}
        keyExtractor={item => item.idTeam}
        renderItem={renderTeam}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.md,
          paddingBottom: theme.spacing.lg,
        }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      />
    );
  };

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
        <View style={styles.headerLeft}>
          <ScorelineLogo size="sm" />
          <View style={[styles.greetingContainer, { marginLeft: theme.spacing.sm + 4 }]}>
            <Text
              style={[
                theme.typography.caption,
                { color: theme.colors.textSecondary },
              ]}
            >
              {getGreeting()}
            </Text>
            <Text
              numberOfLines={1}
              style={[theme.typography.h3, { color: theme.colors.textPrimary }]}
            >
              Hi, {user?.firstName ?? user?.username ?? 'Player'} 👋
            </Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <Pressable
            onPress={() => dispatch(toggleAndPersistTheme(!theme.isDark))}
            accessibilityLabel="Toggle dark mode"
            style={[
              styles.headerButton,
              {
                minWidth: theme.touchTarget.minSize,
                minHeight: theme.touchTarget.minSize,
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.full,
                borderColor: theme.colors.border,
              },
            ]}
          >
            <AppIcon
              name={theme.isDark ? 'sun' : 'moon'}
              size={20}
              color={theme.colors.textPrimary}
            />
          </Pressable>

          <Pressable
            onPress={() => dispatch(logoutThunk())}
            accessibilityLabel="Log out"
            style={[
              styles.headerButton,
              {
                minWidth: theme.touchTarget.minSize,
                minHeight: theme.touchTarget.minSize,
                backgroundColor: theme.colors.surface,
                borderRadius: theme.borderRadius.full,
                borderColor: theme.colors.border,
                marginLeft: theme.spacing.sm,
              },
            ]}
          >
            <AppIcon
              name="log-out"
              size={20}
              color={theme.colors.textPrimary}
            />
          </Pressable>
        </View>
      </View>

      <OfflineBanner visible={isOffline} />

      <View
        style={[
          styles.sectionBar,
          {
            paddingHorizontal: theme.spacing.md,
            marginBottom: theme.spacing.sm,
          },
        ]}
      >
        <Text
          style={[
            theme.typography.bodySmall,
            styles.sectionTitle,
            { color: theme.colors.textSecondary },
          ]}
        >
          Premier League · {teams.length} teams
        </Text>
        <View
          style={[
            styles.statusPill,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.full,
              paddingHorizontal: theme.spacing.sm + 2,
            },
          ]}
        >
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: isOffline
                  ? theme.colors.warning
                  : theme.colors.success,
              },
            ]}
          />
          <Text
            style={[
              theme.typography.caption,
              styles.statusText,
              { color: theme.colors.textSecondary },
            ]}
          >
            {isOffline ? 'Cached' : 'Live'}
          </Text>
        </View>
      </View>

      {renderContent()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingContainer: {
    flex: 1,
    paddingRight: 8,
  },
  sectionBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontWeight: '600',
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    paddingVertical: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    marginLeft: 6,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerButton: {
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
});

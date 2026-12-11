import React, { useCallback, useEffect, useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../app/navigation/types';
import { AnimatedHeartButton } from '../../../shared/components/AnimatedHeartButton';
import { AppIcon } from '../../../shared/components/AppIcon';
import { ErrorState } from '../../../shared/components/ErrorState';
import { LoadingState } from '../../../shared/components/LoadingState';
import {
  useAppDispatch,
  useAppSelector,
  useAppTheme,
} from '../../../shared/hooks/reduxHooks';
import { toggleFavouriteThunk } from '../../favourites/favouritesSlice';
import { clearSelectedTeam, fetchTeamDetailsThunk } from '../sportsSlice';

type Props = NativeStackScreenProps<HomeStackParamList, 'Details'>;
type DetailsTab = 'about' | 'stats';

interface StatCardProps {
  iconName: string;
  label: string;
  value: string;
}

function StatCard({ iconName, label, value }: StatCardProps) {
  const theme = useAppTheme();

  return (
    <View
      style={[
        styles.statCard,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.md,
        },
      ]}
    >
      <View style={styles.statHeader}>
        <AppIcon
          name={iconName}
          size={14}
          color={theme.colors.textSecondary}
        />
        <Text
          style={[
            theme.typography.caption,
            { color: theme.colors.textSecondary, marginLeft: theme.spacing.xs },
          ]}
        >
          {label}
        </Text>
      </View>
      <Text
        numberOfLines={2}
        style={[
          theme.typography.bodySmall,
          styles.statValue,
          { color: theme.colors.textPrimary, marginTop: theme.spacing.xs },
        ]}
      >
        {value}
      </Text>
    </View>
  );
}

export function DetailsScreen({ route, navigation }: Props) {
  const { itemId } = route.params;
  const theme = useAppTheme();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const [imageFailed, setImageFailed] = useState(false);
  const [bannerFailed, setBannerFailed] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailsTab>('about');

  const { selectedTeam, teams, isDetailsLoading, detailsError } =
    useAppSelector(state => state.sports);
  const favouriteItems = useAppSelector(state => state.favourites.items);

  const loadDetails = useCallback(() => {
    dispatch(fetchTeamDetailsThunk(itemId));
  }, [dispatch, itemId]);

  useEffect(() => {
    setImageFailed(false);
    setBannerFailed(false);
    loadDetails();
    return () => {
      dispatch(clearSelectedTeam());
    };
  }, [dispatch, loadDetails]);

  const cachedMatch = teams.find(item => item.idTeam === itemId);
  const team =
    selectedTeam?.idTeam === itemId ? selectedTeam : cachedMatch ?? null;

  if (isDetailsLoading && !team) {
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
        <LoadingState message="Loading team details..." />
      </View>
    );
  }

  if (detailsError && !team) {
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
        <ErrorState message={detailsError} onRetry={loadDetails} />
      </View>
    );
  }

  if (!team) {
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
        <ErrorState message="Team not found." onRetry={loadDetails} />
      </View>
    );
  }

  const initials = (
    team.strTeamShort || team.strTeam.slice(0, 3)
  ).toUpperCase();
  const isFavourite = favouriteItems.some(fav => fav.idTeam === team.idTeam);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={{
        paddingTop: insets.top + theme.spacing.sm,
        paddingHorizontal: theme.spacing.md,
        paddingBottom: theme.spacing.xl,
      }}
    >
      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: theme.colors.primary,
            borderRadius: theme.borderRadius.lg,
            padding: theme.spacing.lg,
          },
        ]}
      >
        <View style={styles.heroTopRow}>
          <Pressable
            onPress={() => navigation.goBack()}
            accessibilityLabel="Go back"
            style={[
              styles.heroIconBtn,
              {
                minWidth: theme.touchTarget.minSize,
                minHeight: theme.touchTarget.minSize,
              },
            ]}
          >
            <AppIcon
              name="arrow-left"
              size={20}
              color={theme.colors.primaryContrast}
            />
          </Pressable>

          <AnimatedHeartButton
            isFavourite={isFavourite}
            onPress={() => dispatch(toggleFavouriteThunk(team))}
            inactiveColor={theme.colors.primaryContrast}
            style={styles.heroIconBtn}
          />
        </View>

        <View style={styles.heroCenter}>
          <View style={styles.heroBadgeBox}>
            {team.strBadge && !imageFailed ? (
              <Image
                source={{ uri: team.strBadge }}
                style={styles.heroBadgeImage}
                resizeMode="contain"
                onError={() => setImageFailed(true)}
              />
            ) : (
              <Text
                style={[
                  theme.typography.h3,
                  { color: theme.colors.primaryContrast },
                ]}
              >
                {initials}
              </Text>
            )}
          </View>

          <Text
            style={[
              theme.typography.h2,
              styles.heroTitle,
              {
                color: theme.colors.primaryContrast,
                marginTop: theme.spacing.md,
              },
            ]}
          >
            {team.strTeam}
          </Text>

          <Text
            style={[
              theme.typography.bodySmall,
              styles.heroSubtitle,
              {
                color: theme.colors.primaryContrast,
                marginTop: theme.spacing.xs,
              },
            ]}
          >
            {[team.strLeague, team.strCountry].filter(Boolean).join(' · ')}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.tabRow,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.borderRadius.full,
            marginTop: theme.spacing.md,
          },
        ]}
      >
        <Pressable
          onPress={() => setActiveTab('about')}
          style={[
            styles.tabPill,
            activeTab === 'about'
              ? { backgroundColor: theme.colors.primary }
              : styles.tabPillInactive,
            {
              minHeight: theme.touchTarget.minSize,
              borderRadius: theme.borderRadius.full,
            },
          ]}
        >
          <Text
            style={[
              theme.typography.bodySmall,
              styles.tabText,
              {
                color:
                  activeTab === 'about'
                    ? theme.colors.primaryContrast
                    : theme.colors.textSecondary,
              },
            ]}
          >
            About
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('stats')}
          style={[
            styles.tabPill,
            activeTab === 'stats'
              ? { backgroundColor: theme.colors.primary }
              : styles.tabPillInactive,
            {
              minHeight: theme.touchTarget.minSize,
              borderRadius: theme.borderRadius.full,
            },
          ]}
        >
          <Text
            style={[
              theme.typography.bodySmall,
              styles.tabText,
              {
                color:
                  activeTab === 'stats'
                    ? theme.colors.primaryContrast
                    : theme.colors.textSecondary,
              },
            ]}
          >
            Club Info
          </Text>
        </Pressable>
      </View>

      {activeTab === 'about' ? (
        <View
          style={[
            styles.aboutCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.borderRadius.lg,
              padding: theme.spacing.md,
              marginTop: theme.spacing.md,
            },
          ]}
        >
          {team.strBanner && !bannerFailed ? (
            <Image
              source={{ uri: team.strBanner }}
              style={[
                styles.bannerImage,
                {
                  borderRadius: theme.borderRadius.md,
                  marginBottom: theme.spacing.md,
                },
              ]}
              resizeMode="cover"
              onError={() => setBannerFailed(true)}
            />
          ) : null}

          <View style={styles.aboutHeader}>
            <AppIcon name="info" size={18} color={theme.colors.primary} />
            <Text
              style={[
                theme.typography.h3,
                { color: theme.colors.textPrimary, marginLeft: theme.spacing.sm },
              ]}
            >
              About {team.strTeam}
            </Text>
          </View>
          <Text
            style={[
              theme.typography.bodySmall,
              styles.aboutText,
              {
                color: theme.colors.textSecondary,
                marginTop: theme.spacing.sm,
              },
            ]}
          >
            {team.strDescriptionEN?.trim() ||
              'No description available for this team.'}
          </Text>
        </View>
      ) : (
        <View style={[styles.statsGrid, { marginTop: theme.spacing.md }]}>
          <StatCard
            iconName="flag"
            label="Country"
            value={team.strCountry || 'N/A'}
          />
          <StatCard
            iconName="calendar"
            label="Formed"
            value={team.intFormedYear || 'N/A'}
          />
          <StatCard
            iconName="map-pin"
            label="Stadium"
            value={team.strStadium || 'N/A'}
          />
          <StatCard
            iconName="users"
            label="Capacity"
            value={
              team.intStadiumCapacity
                ? Number(team.intStadiumCapacity).toLocaleString()
                : 'N/A'
            }
          />
        </View>
      )}

      <Pressable
        onPress={() => dispatch(toggleFavouriteThunk(team))}
        style={[
          styles.favCtaButton,
          {
            backgroundColor: isFavourite
              ? theme.colors.surface
              : theme.colors.primary,
            borderColor: isFavourite
              ? theme.colors.favourite
              : theme.colors.primary,
            borderRadius: theme.borderRadius.md,
            minHeight: theme.touchTarget.minSize,
            marginTop: theme.spacing.md,
          },
        ]}
      >
        <AppIcon
          name="heart"
          size={18}
          color={
            isFavourite ? theme.colors.favourite : theme.colors.primaryContrast
          }
        />
        <Text
          style={[
            theme.typography.button,
            {
              color: isFavourite
                ? theme.colors.favourite
                : theme.colors.primaryContrast,
              marginLeft: theme.spacing.sm,
            },
          ]}
        >
          {isFavourite ? 'Saved in Favourites' : 'Add to Favourites'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroCard: {
    overflow: 'hidden',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroIconBtn: {
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroCenter: {
    alignItems: 'center',
    marginTop: 8,
  },
  heroBadgeBox: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  heroBadgeImage: {
    width: '100%',
    height: '100%',
  },
  heroTitle: {
    textAlign: 'center',
  },
  heroSubtitle: {
    textAlign: 'center',
    opacity: 0.9,
  },
  tabRow: {
    flexDirection: 'row',
    borderWidth: 1,
    padding: 4,
  },
  tabPill: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabPillInactive: {
    backgroundColor: 'transparent',
  },
  tabText: {
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  statCard: {
    width: '48%',
    borderWidth: 1,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statValue: {
    fontWeight: '700',
  },
  aboutCard: {
    borderWidth: 1,
  },
  bannerImage: {
    width: '100%',
    height: 110,
  },
  aboutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aboutText: {
    lineHeight: 22,
  },
  favCtaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
});

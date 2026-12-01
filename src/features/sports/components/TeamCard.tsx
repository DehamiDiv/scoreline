import React, { useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { AppIcon } from '../../../shared/components/AppIcon';
import { useAppTheme } from '../../../shared/hooks/reduxHooks';
import type { TeamItem } from '../types';

interface TeamCardProps {
  team: TeamItem;
  isFavourite: boolean;
  onPress: () => void;
  onToggleFavourite?: () => void;
}

export function TeamCard({
  team,
  isFavourite,
  onPress,
  onToggleFavourite,
}: TeamCardProps) {
  const theme = useAppTheme();
  const [imageFailed, setImageFailed] = useState(false);

  const initials = (
    team.strTeamShort || team.strTeam.slice(0, 3)
  ).toUpperCase();

  const subtitle = [team.strLeague, team.strCountry].filter(Boolean).join(' · ');
  const meta = [
    team.strStadium,
    team.intFormedYear ? `Est. ${team.intFormedYear}` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.borderRadius.lg,
          padding: theme.spacing.md,
          marginBottom: theme.spacing.sm + 4,
        },
      ]}
    >
      <View
        style={[
          styles.badgeContainer,
          { backgroundColor: theme.colors.surfaceElevated },
        ]}
      >
        {team.strBadge && !imageFailed ? (
          <Image
            source={{ uri: team.strBadge }}
            style={styles.badgeImage}
            resizeMode="contain"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <Text
            style={[theme.typography.caption, { color: theme.colors.primary }]}
          >
            {initials}
          </Text>
        )}
      </View>

      <View style={[styles.infoContainer, { marginLeft: theme.spacing.md }]}>
        <Text
          numberOfLines={1}
          style={[
            theme.typography.h3,
            { color: theme.colors.textPrimary },
          ]}
        >
          {team.strTeam}
        </Text>

        {subtitle ? (
          <Text
            numberOfLines={1}
            style={[
              theme.typography.bodySmall,
              styles.subtitle,
              { color: theme.colors.textSecondary },
            ]}
          >
            {subtitle}
          </Text>
        ) : null}

        {meta ? (
          <View style={[styles.metaRow, { marginTop: theme.spacing.xs }]}>
            <AppIcon
              name="map-pin"
              size={12}
              color={theme.colors.textSecondary}
            />
            <Text
              numberOfLines={1}
              style={[
                theme.typography.caption,
                styles.metaText,
                {
                  color: theme.colors.textSecondary,
                  marginLeft: theme.spacing.xs,
                },
              ]}
            >
              {meta}
            </Text>
          </View>
        ) : null}
      </View>

      {onToggleFavourite ? (
        <Pressable
          onPress={onToggleFavourite}
          accessibilityLabel={
            isFavourite ? 'Remove from favourites' : 'Add to favourites'
          }
          style={[
            styles.heartButton,
            {
              minWidth: theme.touchTarget.minSize,
              minHeight: theme.touchTarget.minSize,
            },
          ]}
        >
          <AppIcon
            name="heart"
            size={20}
            color={
              isFavourite ? theme.colors.favourite : theme.colors.textSecondary
            }
          />
        </Pressable>
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  badgeContainer: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    padding: 6,
  },
  badgeImage: {
    width: '100%',
    height: '100%',
  },
  infoContainer: {
    flex: 1,
  },
  subtitle: {
    marginTop: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    flex: 1,
  },
  heartButton: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: -8,
  },
});

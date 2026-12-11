import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { store } from '../src/app/store';
import { TeamCard } from '../src/features/sports/components/TeamCard';
import type { TeamItem } from '../src/features/sports/types';
import { ErrorState } from '../src/shared/components/ErrorState';
import { OfflineBanner } from '../src/shared/components/OfflineBanner';

const mockTeam: TeamItem = {
  idTeam: '133604',
  strTeam: 'Arsenal',
  strTeamShort: 'ARS',
  strLeague: 'English Premier League',
  strCountry: 'England',
  strStadium: 'Emirates Stadium',
  intStadiumCapacity: '60704',
  intFormedYear: '1886',
  strDescriptionEN: 'North London football club.',
  strBadge: null,
  strBanner: null,
};

function renderWithStore(ui: React.ReactElement) {
  return render(<Provider store={store}>{ui}</Provider>);
}

describe('Component tests (React Native Testing Library)', () => {
  test('TeamCard displays team details and triggers press and favourite handlers', async () => {
    const onPress = jest.fn();
    const onToggleFavourite = jest.fn();

    await renderWithStore(
      <TeamCard
        team={mockTeam}
        isFavourite={false}
        onPress={onPress}
        onToggleFavourite={onToggleFavourite}
      />,
    );

    expect(screen.getByText('Arsenal')).toBeTruthy();
    expect(screen.getByText('English Premier League · England')).toBeTruthy();
    expect(screen.getByText('Emirates Stadium · Est. 1886')).toBeTruthy();

    await fireEvent.press(screen.getByText('Arsenal'));
    expect(onPress).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByLabelText('Add to favourites'));
    expect(onToggleFavourite).toHaveBeenCalledTimes(1);
  });

  test('OfflineBanner renders when visible and can be dismissed', async () => {
    await renderWithStore(<OfflineBanner visible />);

    expect(
      screen.getByText('You are offline. Showing cached data.'),
    ).toBeTruthy();

    await fireEvent.press(screen.getByLabelText('Dismiss offline banner'));
    expect(
      screen.queryByText('You are offline. Showing cached data.'),
    ).toBeNull();
  });

  test('ErrorState renders message and invokes onRetry when Retry is pressed', async () => {
    const onRetry = jest.fn();

    await renderWithStore(
      <ErrorState message="Network error occurred" onRetry={onRetry} />,
    );

    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.getByText('Network error occurred')).toBeTruthy();

    await fireEvent.press(screen.getByText('Retry'));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});

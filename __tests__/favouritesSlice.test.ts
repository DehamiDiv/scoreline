import favouritesReducer, {
  clearFavourites,
  toggleFavourite,
} from '../src/features/favourites/favouritesSlice';
import type { TeamItem } from '../src/features/sports/types';

const sampleTeam: TeamItem = {
  idTeam: '133604',
  strTeam: 'Arsenal',
  strTeamShort: 'ARS',
  strLeague: 'English Premier League',
  strCountry: 'England',
  strStadium: 'Emirates Stadium',
  intStadiumCapacity: '60704',
  intFormedYear: '1886',
  strDescriptionEN: 'North London club.',
  strBadge: 'https://example.com/arsenal.png',
  strBanner: null,
};

describe('favouritesSlice reducer', () => {
  test('adds a team when not already favourited and removes it on second toggle', () => {
    const initialState = { items: [], isLoaded: true };

    const afterAdd = favouritesReducer(
      initialState,
      toggleFavourite(sampleTeam),
    );
    expect(afterAdd.items).toHaveLength(1);
    expect(afterAdd.items[0].idTeam).toBe('133604');

    const afterRemove = favouritesReducer(
      afterAdd,
      toggleFavourite(sampleTeam),
    );
    expect(afterRemove.items).toHaveLength(0);
  });

  test('clearFavourites empties all saved items', () => {
    const populated = { items: [sampleTeam], isLoaded: true };
    const cleared = favouritesReducer(populated, clearFavourites());
    expect(cleared.items).toEqual([]);
  });
});

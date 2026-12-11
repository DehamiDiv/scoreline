# Scoreline — Offline-First Sports Discovery App

> **IN3210 Mobile Applications Development · Assignment 2**  
> **Index Number:** `234059B` · **Domain:** Sports (`9`) · **Twist:** Offline-First (`5`) · **Bonus:** Persisted Dark Mode Toggle

Scoreline is a cross-platform React Native (TypeScript) discovery app where users authenticate via DummyJSON, browse Premier League teams from **TheSportsDB**, view team details, save favourites, and continue using the app seamlessly without an internet connection.

---

## Features

- **Authentication & Validation:** Login and Registration powered by DummyJSON (`POST /auth/login` and `POST /users/add`) with `react-hook-form` + `zod` schema validation. Auth tokens are stored securely in **Keychain / Keystore** via `react-native-keychain`.
- **Typed Navigation:** React Navigation with separate Auth and Main flows, Bottom Tabs (`Home` and `Favourites`), and a `Home → Details` stack passing only `itemId`.
- **Sports Discovery (TheSportsDB):** Team cards with badges, league/country, stadium, and formed year; Loading, Error (with Retry), and Empty states; dedicated Details screen fetching by `itemId`.
- **Favourites Persistence:** Add/remove favourites from both Home and Details screens, persisted across app restarts using `AsyncStorage`.
- **Offline-First Twist:**
  - Caches the last loaded teams list and all favourites locally.
  - Displays a dismissible **Offline Banner** (`You are offline. Showing cached data.`) via `@react-native-community/netinfo`.
  - Automatically refreshes data when connectivity is restored.
- **Bonus Features (All 3 Implemented):**
  - **Persisted Dark Mode Toggle:** Light/Dark theme switch using centralized theme tokens (`colors`, `spacing`, `typography`) and Feather icons (`react-native-vector-icons/Feather`).
  - **Smooth Reanimated Interaction:** `AnimatedHeartButton` (`react-native-reanimated`) with a spring scale bounce animation when toggling favourites on Home and Details screens.
  - **Component Tests:** Additional UI component tests (`__tests__/components.test.tsx`) written with `@testing-library/react-native` alongside the required Jest unit tests.

---

## Screenshots

> Add your captured device/emulator screenshots to `docs/screenshots/` using the filenames below.

| Login | Home (Light) | Offline Banner |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Offline](docs/screenshots/offline.png) |

| Team Details | Favourites | Dark Mode |
| :---: | :---: | :---: |
| ![Details](docs/screenshots/details.png) | ![Favourites](docs/screenshots/favourites.png) | ![Dark Mode](docs/screenshots/dark-mode.png) |

---

## Architecture Overview

The codebase uses a **feature-based folder structure** that keeps API clients, state management, validation, and UI components decoupled:

```text
src/
├── app/
│   ├── navigation/       # Typed Root, Auth, MainTabs, and Home navigators
│   └── store.ts          # Redux Toolkit store configuration
├── features/
│   ├── auth/             # DummyJSON API, Zod schemas, Keychain helper, authSlice, screens
│   ├── sports/           # TheSportsDB API, offline cache, sportsSlice, TeamCard, screens
│   └── favourites/       # favouritesSlice + AsyncStorage persistence, FavouritesScreen
└── shared/
    ├── components/       # AppIcon (Feather), FormInput, OfflineBanner, Loading/Error/Empty states
    ├── hooks/            # Typed Redux hooks (useAppDispatch, useAppSelector, useAppTheme), useNetworkStatus
    └── theme/            # Light/Dark colors, spacing, touchTarget (48dp), typography, themeSlice
```

### State Management Choice

Scoreline uses **Redux Toolkit** with **`createAsyncThunk`** for async logic (authentication, fetching teams/details, and hydrating/persisting favourites, cache, and theme preferences). Using `createAsyncThunk` keeps all async side effects testable and predictable while allowing explicit fallback to `AsyncStorage` cached data when the device is offline.

---

## Key Decisions

1. **Redux Toolkit + `createAsyncThunk` over RTK Query or Redux-Saga:**  
   `createAsyncThunk` was chosen because the Offline-First twist requires fine-grained control over caching responses into `AsyncStorage`, falling back to cached team lists/details when offline, and coordinating `react-native-keychain` session restoration—all without the boilerplate of Redux-Saga.
2. **Feature-Based Folder Structure & Decoupled Layers:**  
   Grouping files by feature (`auth`, `sports`, `favourites`) rather than file type (`screens/`, `reducers/`) keeps related API clients, slices, schemas, and UI together. Shared primitives (theme tokens, Feather icon wrapper, state views, network hook) live in `src/shared/` for reuse across features.
3. **Offline-First Caching & Secure Token Separation:**  
   Auth tokens are stored exclusively in **Keychain/Keystore** (`react-native-keychain`) for security, whereas non-sensitive offline data (last loaded teams, favourites, dark mode preference) is persisted in `AsyncStorage`. `useNetworkStatus` (`NetInfo`) monitors connectivity to show the offline banner and trigger an automatic refresh on reconnection.

---

## Setup & Running Locally

### Prerequisites
- Node.js `>= 22.11`
- Android Studio / Android SDK (`ANDROID_HOME` and `platform-tools` configured)
- JDK 17+

### Installation & Run
```powershell
git clone https://github.com/DehamiDiv/scoreline.git
cd scoreline
npm install
npx react-native run-android
```

### Verification Commands
```powershell
# TypeScript type check
npx tsc --noEmit

# ESLint check
npm run lint

# Jest unit tests
npm test
```

### Demo Credentials (DummyJSON)
- **Username:** `emilys`
- **Password:** `emilyspass`
*(A quick "Fill Demo Account" button is also provided on the Login screen for testing.)*

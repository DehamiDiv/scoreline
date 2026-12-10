# AI Usage Disclosure

## Tools Used
- **Lovable:** Used to generate an initial visual UI mockup and color/layout reference for the Login, Register, Home, Details, and Favourites screens.
- **AI Coding Assistant:** Used to help scaffold the feature-based TypeScript folder structure, set up typed React Navigation stacks/tabs, implement Redux Toolkit slices/thunks, and write Jest unit tests.

## How AI Output Was Reviewed & Corrected

1. **React Native 0.88 / React 19 Type Compatibility (`LoginScreen.tsx`, `RegisterScreen.tsx`, `App.tsx`):**
   - **AI output:** Initially passed `handleSubmit(onSubmit)` directly to `<Pressable onPress={...} />` and passed `backgroundColor` to `<StatusBar />`.
   - **Correction:** Running `npx tsc --noEmit` flagged type incompatibilities in React Native 0.88 (`StatusBar` no longer accepts `backgroundColor` in its TypeScript props, and `Pressable`'s `onPress` signature does not match `react-hook-form`'s `BaseSyntheticEvent` handler directly). We removed `backgroundColor` from `StatusBar` and wrapped form submission as `onPress={() => handleSubmit(onSubmit)()}` so TypeScript passed with 0 errors.

2. **Jest Native Module Mocks (`jest.setup.js`):**
   - **AI output:** The initial `react-native-safe-area-context` mock only provided `SafeAreaProvider` and `useSafeAreaInsets`, and omitted ESLint environment comments.
   - **Correction:** Running `npm test` failed on `App.test.tsx` because `@react-navigation/elements` reads `SafeAreaInsetsContext` directly via `useContext`, and `npm run lint` reported `no-undef` errors for `jest`. We updated `jest.setup.js` to export `SafeAreaInsetsContext` and `SafeAreaFrameContext` and added `/* eslint-env jest */`, resulting in all 5 test suites (10 tests) and ESLint passing with 0 errors.

3. **ESLint Inline Style Warnings (`TeamCard.tsx`, `DetailsScreen.tsx`, Auth Screens):**
   - **AI output:** Placed minor layout styles (`flex: 1`, `marginTop: 2`, `lineHeight: 22`, `opacity`) inline.
   - **Correction:** Moved these styles into `StyleSheet.create` blocks so `npm run lint` passes cleanly with 0 errors and 0 warnings.

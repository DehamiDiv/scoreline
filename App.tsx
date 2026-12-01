import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { RootNavigator } from './src/app/navigation/RootNavigator';
import { store } from './src/app/store';
import { useAppDispatch, useAppTheme } from './src/shared/hooks/reduxHooks';
import { loadPersistedTheme } from './src/shared/theme/themeSlice';

function AppRoot() {
  const dispatch = useAppDispatch();
  const theme = useAppTheme();

  useEffect(() => {
    dispatch(loadPersistedTheme());
  }, [dispatch]);

  return (
    <>
      <StatusBar
        barStyle={theme.isDark ? 'light-content' : 'dark-content'}
      />
      <RootNavigator />
    </>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <AppRoot />
      </SafeAreaProvider>
    </Provider>
  );
}

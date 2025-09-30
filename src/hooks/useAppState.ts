import { useEffect, useState } from 'react';
import { AppState, AppStateStatus } from 'react-native';

/**
 * Hook to track app state changes (foreground/background)
 */
export const useAppState = () => {
  const [appState, setAppState] = useState<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      setAppState(nextAppState);
    });

    return () => subscription?.remove();
  }, []);

  return appState;
};

/**
 * Hook to check if app is in foreground
 */
export const useIsAppActive = () => {
  const appState = useAppState();
  return appState === 'active';
};


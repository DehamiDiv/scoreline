import { useEffect, useState } from 'react';
import NetInfo, { NetInfoState } from '@react-native-community/netinfo';

export interface NetworkStatus {
  isConnected: boolean;
  isInternetReachable: boolean | null;
  isOffline: boolean;
}

function mapNetInfoState(state: NetInfoState): NetworkStatus {
  const isConnected = state.isConnected ?? true;
  const isInternetReachable = state.isInternetReachable ?? null;
  const isOffline = !isConnected || isInternetReachable === false;
  return { isConnected, isInternetReachable, isOffline };
}

/** Subscribes to device connectivity changes via NetInfo. */
export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>({
    isConnected: true,
    isInternetReachable: true,
    isOffline: false,
  });

  useEffect(() => {
    NetInfo.fetch().then(initial => {
      setStatus(mapNetInfoState(initial));
    });

    const unsubscribe = NetInfo.addEventListener(nextState => {
      setStatus(mapNetInfoState(nextState));
    });

    return unsubscribe;
  }, []);

  return status;
}

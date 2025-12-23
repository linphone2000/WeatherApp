import { useState, useCallback } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { Platform, PermissionsAndroid } from 'react-native';
import { LocationError } from '@/utils/errors';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

export function useLocation() {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestPermission = useCallback(async (): Promise<boolean> => {
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs access to your location to show weather data.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          setError('Location permission denied');
          return false;
        }
      }
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to request location permission';
      setError(message);
      throw new LocationError(message);
    }
  }, []);

  const getCurrentLocation = useCallback(async (): Promise<LocationCoords> => {
    setLoading(true);
    setError(null);

    try {
      const hasPermission = await requestPermission();
      if (!hasPermission) {
        throw new LocationError('Location permission is required');
      }

      return new Promise<LocationCoords>((resolve, reject) => {
        Geolocation.getCurrentPosition(
          (position) => {
            const coords: LocationCoords = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            };
            setLocation(coords);
            setLoading(false);
            resolve(coords);
          },
          (err) => {
            const message = err.message || 'Failed to get current location';
            setError(message);
            setLoading(false);
            reject(new LocationError(message));
          },
          {
            enableHighAccuracy: false,
            timeout: 15000,
            maximumAge: 10000,
          }
        );
      });
    } catch (err) {
      const message =
        err instanceof LocationError
          ? err.message
          : err instanceof Error
          ? err.message
          : 'Failed to get current location';
      setError(message);
      setLoading(false);
      throw new LocationError(message);
    }
  }, [requestPermission]);

  return {
    location,
    loading,
    error,
    requestPermission,
    getCurrentLocation,
  };
}


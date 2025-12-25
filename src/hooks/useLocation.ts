import { useState } from 'react';
import Geolocation from '@react-native-community/geolocation';
import { Platform, PermissionsAndroid } from 'react-native';

interface LocationCoords {
  latitude: number;
  longitude: number;
}

export function useLocation() {
  const [location, setLocation] = useState<LocationCoords | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Requesting android permission
  const requestAndroidPermission = async (): Promise<boolean> => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: 'Location Permission',
        message:
          'This app needs access to your location to provide weather data.',
        buttonNeutral: 'Ask Me Later',
        buttonNegative: 'Cancel',
        buttonPositive: 'OK',
      },
    );
    return granted === PermissionsAndroid.RESULTS.GRANTED;
  };

  // Returns lat long
  const getMyLocation = async (): Promise<LocationCoords> => {
    setLoading(true);
    setError(null);

    try {
      if (Platform.OS === 'android' && !(await requestAndroidPermission())) {
        throw new Error('Location permission denied');
      }

      const coords = await new Promise<LocationCoords>((resolve, reject) => {
        Geolocation.getCurrentPosition(
          position =>
            resolve({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            }),
          err => reject(new Error(err.message)),
          { enableHighAccuracy: false, timeout: 15000, maximumAge: 10000 },
        );
      });
      setLocation(coords);
      return coords;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to get location';
      setError(message);
      throw err instanceof Error ? err : new Error(message);
    } finally {
      setLoading(false);
    }
  };

  return {
    location,
    loading,
    error,
    getMyLocation,
  };
}

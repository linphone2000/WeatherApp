import { useState, useEffect } from 'react';
import { weatherService } from '@/services/weatherService';
import {
  WeatherData,
  TemperatureUnit,
  APIProviderName,
} from '@/types/weather.types';
import { useLocation } from './useLocation';

// Temp conversion
const convertTemp = (temp: number, unit: TemperatureUnit): number => {
  return unit === 'F' ? Math.round((temp * 9) / 5 + 32) : temp;
};

// For specific error to display
const getErrorMessage = (err: unknown): string => {
  if (err instanceof Error) {
    const msg = err.message;

    if (
      msg.includes('Location permission denied') ||
      msg.includes('location')
    ) {
      return 'Location permission denied. Please enable location access or search for a city.';
    }
    if (
      msg.includes('internet') ||
      msg.includes('network') ||
      msg.includes('fetch')
    ) {
      return 'Please check your internet connection';
    }
    if (msg.includes('not found')) {
      return 'City not found. Please check the spelling and try again.';
    }
    return msg;
  }
  return 'Failed to fetch weather';
};

export function useWeather(
  preferredAPI: APIProviderName,
  unit: TemperatureUnit,
) {
  const { location, getMyLocation } = useLocation();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [currentCity, setCurrentCity] = useState<string | null>(null);
  const [actualProvider, setActualProvider] = useState<APIProviderName | null>(
    null,
  ); // for fallback display

  // By coords (pressing location icon)
  const fetchCurrentLocation = async () => {
    setLoading(true);
    setError(null);
    try {
      const coords = await getMyLocation();
      const result = await weatherService.fetchByLocation(
        coords.latitude,
        coords.longitude,
        preferredAPI,
      );
      setWeather(result.data);
      setActualProvider(result.provider as APIProviderName);
      setCurrentCity(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // By city (typing in search bar)
  const fetchByCity = async (city: string) => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await weatherService.fetchByCity(
        city.trim(),
        preferredAPI,
      );
      setWeather(result.data);
      setActualProvider(result.provider as APIProviderName);
      setCurrentCity(city.trim());
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Pull to refresh
  const handleRefresh = async () => {
    setRefreshing(true);
    setError(null);
    try {
      if (currentCity) {
        await fetchByCity(currentCity);
      } else if (location) {
        await fetchCurrentLocation();
      }
    } catch (err) {
      console.error('Refresh error:', err);
    } finally {
      setRefreshing(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    console.log('Initial effect');
    fetchCurrentLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Refetch when user change api
  useEffect(() => {
    console.log('Refetch effect');
    if (!preferredAPI) return;

    const updateAndRefetch = async () => {
      try {
        if (weather) {
          if (currentCity) {
            await fetchByCity(currentCity);
          } else if (location) {
            await fetchCurrentLocation();
          }
        }
      } catch (err) {
        console.error('Failed to update API preference:', err);
      }
    };

    updateAndRefetch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preferredAPI]);

  return {
    weather: weather
      ? {
          ...weather,
          temperature: convertTemp(weather.temperature, unit),
          minTemp: weather.minTemp
            ? convertTemp(weather.minTemp, unit)
            : undefined,
          maxTemp: weather.maxTemp
            ? convertTemp(weather.maxTemp, unit)
            : undefined,
        }
      : null,
    loading,
    error,
    refreshing,
    currentCity,
    actualProvider,
    fetchCurrentLocation,
    fetchByCity,
    handleRefresh,
  };
}

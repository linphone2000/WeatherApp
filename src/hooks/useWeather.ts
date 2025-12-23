import { useState, useCallback, useEffect, useMemo } from 'react';
import { weatherService } from '@/services/weatherService';
import { WeatherData, TemperatureUnit } from '@/types/weather.types';
import { useLocation } from './useLocation';
import { usePreferences } from './usePreferences';
import { WeatherError, NetworkError, LocationError } from '@/utils/errors';

export function useWeather() {
  const { location, getCurrentLocation, error: locationError } = useLocation();
  const { unit, preferredAPI, setUnit } = usePreferences();
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [currentCity, setCurrentCity] = useState<string | null>(null);

  const fetchCurrentLocation = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const coords = await getCurrentLocation();
      const data = await weatherService.fetchByLocation(coords.latitude, coords.longitude);
      setWeather(data);
      setCurrentCity(null);
    } catch (err) {
      let errorMessage = 'Failed to fetch weather';
      
      if (err instanceof LocationError) {
        errorMessage = 'Location permission denied. Please enable location access or search for a city.';
      } else if (err instanceof NetworkError) {
        errorMessage = 'Please check your internet connection';
      } else if (err instanceof WeatherError) {
        errorMessage = err.message;
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [getCurrentLocation]);

  const fetchByCity = useCallback(async (city: string) => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = await weatherService.fetchByCity(city.trim());
      setWeather(data);
      setCurrentCity(city.trim());
    } catch (err) {
      let errorMessage = 'Failed to fetch weather';
      
      if (err instanceof NetworkError) {
        errorMessage = 'Please check your internet connection';
      } else if (err instanceof WeatherError) {
        if (err.message.includes('not found')) {
          errorMessage = 'City not found. Please check the spelling and try again.';
        } else {
          errorMessage = err.message;
        }
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleRefresh = useCallback(async () => {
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
  }, [currentCity, location, fetchByCity, fetchCurrentLocation]);

  const toggleUnit = useCallback(() => {
    const newUnit: TemperatureUnit = unit === 'C' ? 'F' : 'C';
    setUnit(newUnit);
  }, [unit, setUnit]);

  // Convert temp
  const convertedTemperature = useMemo(() => {
    if (!weather) return null;
    if (unit === 'F') {
      return Math.round((weather.temperature * 9) / 5 + 32);
    }
    return weather.temperature;
  }, [weather, unit]);

  const convertedMinTemp = useMemo(() => {
    if (!weather?.minTemp) return null;
    if (unit === 'F') {
      return Math.round((weather.minTemp * 9) / 5 + 32);
    }
    return weather.minTemp;
  }, [weather?.minTemp, unit]);

  const convertedMaxTemp = useMemo(() => {
    if (!weather?.maxTemp) return null;
    if (unit === 'F') {
      return Math.round((weather.maxTemp * 9) / 5 + 32);
    }
    return weather.maxTemp;
  }, [weather?.maxTemp, unit]);

  // Auto-fetch current location on mount
  useEffect(() => {
    fetchCurrentLocation();
  }, [fetchCurrentLocation]);

  useEffect(() => {
    if (preferredAPI) {
      weatherService.setPreferredAPI(preferredAPI).catch(console.error);
    }
  }, [preferredAPI]);

  return {
    weather: weather
      ? {
          ...weather,
          temperature: convertedTemperature ?? weather.temperature,
          minTemp: convertedMinTemp ?? weather.minTemp,
          maxTemp: convertedMaxTemp ?? weather.maxTemp,
        }
      : null,
    loading,
    error: error || locationError,
    refreshing,
    currentCity,
    unit,
    fetchCurrentLocation,
    fetchByCity,
    handleRefresh,
    toggleUnit,
  };
}


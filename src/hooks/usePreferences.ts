import { useState, useEffect, useCallback } from 'react';
import { Storage } from '@/utils/storage';
import { TemperatureUnit, APIProviderName } from '@/types/weather.types';

export function usePreferences() {
  const [unit, setUnitState] = useState<TemperatureUnit>('C');
  const [preferredAPI, setPreferredAPIState] = useState<APIProviderName>('OpenWeatherMap');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const savedUnit = await Storage.load('temperatureUnit');
        const savedAPI = await Storage.load('preferredAPI');

        if (savedUnit === 'C' || savedUnit === 'F') {
          setUnitState(savedUnit);
        }

        if (savedAPI === 'OpenWeatherMap' || savedAPI === 'Weatherstack' || savedAPI === 'Climacell') {
          setPreferredAPIState(savedAPI);
        }
      } catch (error) {
        console.error('Error loading preferences:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPreferences();
  }, []);

  const setUnit = useCallback(async (newUnit: TemperatureUnit) => {
    try {
      setUnitState(newUnit);
      await Storage.save('temperatureUnit', newUnit);
    } catch (error) {
      console.error('Error saving unit preference:', error);
    }
  }, []);

  const setPreferredAPI = useCallback(async (api: APIProviderName) => {
    try {
      setPreferredAPIState(api);
      await Storage.save('preferredAPI', api);
    } catch (error) {
      console.error('Error saving API preference:', error);
    }
  }, []);

  return {
    unit,
    preferredAPI,
    loading,
    setUnit,
    setPreferredAPI,
  };
}


import Config from 'react-native-config';
import { WeatherData } from '@/types/weather.types';

type Provider = {
  name: string;
  getKey: () => string | undefined;
  buildLocationUrl: (lat: number, lon: number, key: string) => string;
  buildCityUrl: (city: string, key: string) => string;
  parse: (raw: any) => WeatherData;
};

// List of weather api provider
const providers: Provider[] = [
  {
    name: 'OpenWeatherMap',
    getKey: () => Config.OPENWEATHER_API_KEY,
    buildLocationUrl: (lat, lon, key) =>
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}&units=metric`,
    buildCityUrl: (city, key) =>
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        city,
      )}&appid=${key}&units=metric`,
    parse: data => ({
      temperature: Math.round(data.main.temp),
      city: data.name,
      description: data.weather?.[0]?.description ?? 'Unknown',
      minTemp: Math.round(data.main.temp_min),
      maxTemp: Math.round(data.main.temp_max),
      humidity: data.main.humidity,
      windSpeed: data.wind?.speed,
    }),
  },
  {
    name: 'Weatherstack',
    getKey: () => Config.WEATHERSTACK_API_KEY,
    buildLocationUrl: (lat, lon, key) =>
      `https://api.weatherstack.com/current?access_key=${key}&query=${lat},${lon}&units=m`,
    buildCityUrl: (city, key) =>
      `https://api.weatherstack.com/current?access_key=${key}&query=${encodeURIComponent(
        city,
      )}&units=m`,
    parse: data => ({
      temperature: Math.round(data.current?.temperature ?? 0),
      city: data.location?.name ?? 'Unknown',
      description: data.current?.weather_descriptions?.[0] ?? 'Unknown',
      minTemp: data.current?.temperature
        ? Math.round(data.current.temperature - 5)
        : undefined,
      maxTemp: data.current?.temperature
        ? Math.round(data.current.temperature + 5)
        : undefined,
      humidity: data.current?.humidity,
      windSpeed: data.current?.wind_speed,
    }),
  },
  {
    name: 'VisualCrossing',
    getKey: () => Config.VISUALCROSSING_API_KEY,
    buildLocationUrl: (lat, lon, key) =>
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${lat},${lon}?unitGroup=metric&key=${key}`,
    buildCityUrl: (city, key) =>
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${encodeURIComponent(
        city,
      )}?unitGroup=metric&key=${key}`,
    parse: data => {
      const currentConditions =
        data.currentConditions || data.days?.[0]?.hours?.[0] || data.days?.[0];
      const today = data.days?.[0];

      return {
        temperature: Math.round(
          currentConditions?.temp ?? currentConditions?.tempmax ?? 0,
        ),
        city: data.resolvedAddress || data.address || 'Unknown',
        description:
          currentConditions?.conditions ||
          today?.conditions ||
          data.description ||
          'Unknown',
        minTemp: today?.tempmin ? Math.round(today.tempmin) : undefined,
        maxTemp: today?.tempmax ? Math.round(today.tempmax) : undefined,
        humidity: currentConditions?.humidity ?? today?.humidity,
        windSpeed: currentConditions?.windspeed ?? today?.windspeed,
      };
    },
  },
];

// if user chose api1, then api2 and 3 will be fallback
const getOrder = (preferred?: string) => {
  if (!preferred) return providers;

  // Put choosen one first then others
  const provider = providers.find(item => item.name === preferred);
  if (!provider) return providers;

  return [provider, ...providers.filter(x => x.name !== preferred)];
};

// Fetch
const doFetch = async (url: string, providerName: string) => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      if (res.status === 401)
        throw new Error(`Invalid API key for ${providerName}`);
      if (res.status === 404) throw new Error('Location not found');
      throw new Error(`${providerName} API error: ${res.statusText}`);
    }
    const json = await res.json();
    return json;
  } catch (err) {
    if (err instanceof TypeError && err.message.includes('fetch')) {
      throw new Error('Please check your internet connection');
    }
    throw err;
  }
};

// Fetch by location (lat, lon)
const fetchByLocation = async (
  lat: number,
  lon: number,
  preferredAPI?: string,
): Promise<{ data: WeatherData; provider: string }> => {
  const ordered = getOrder(preferredAPI);
  for (const provider of ordered) {
    const key = provider.getKey();
    if (!key) {
      console.warn(`${provider.name} API key not configured`);
      continue;
    }
    try {
      const url = provider.buildLocationUrl(lat, lon, key);
      const raw = await doFetch(url, provider.name);
      return { data: provider.parse(raw), provider: provider.name };
    } catch (err) {
      console.warn(
        `${provider.name} failed:`,
        err instanceof Error ? err.message : err,
      );
      if (
        err instanceof Error &&
        err.message.includes('not found') &&
        provider === ordered[ordered.length - 1]
      ) {
        throw err;
      }
    }
  }
  throw new Error(
    'Unable to fetch weather data. All providers failed. Please try again later.',
  );
};

// Fetch by city (Eg: Yangon)
const fetchByCity = async (
  city: string,
  preferredAPI?: string,
): Promise<{ data: WeatherData; provider: string }> => {
  const ordered = getOrder(preferredAPI);
  for (const provider of ordered) {
    const key = provider.getKey();
    if (!key) {
      console.warn(`${provider.name} API key not configured`);
      continue;
    }
    try {
      const url = provider.buildCityUrl(city, key);
      const raw = await doFetch(url, provider.name);
      return { data: provider.parse(raw), provider: provider.name };
    } catch (err) {
      console.warn(
        `${provider.name} failed:`,
        err instanceof Error ? err.message : err,
      );
    }
  }
  throw new Error(
    'Unable to fetch weather data. All providers failed. Please try again later.',
  );
};

export const weatherService = { fetchByLocation, fetchByCity };

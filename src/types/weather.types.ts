export interface WeatherData {
  temperature: number;
  city: string;
  description: string;
  minTemp?: number;
  maxTemp?: number;
  humidity?: number;
  windSpeed?: number;
}

export interface WeatherAPIProvider {
  name: string;
  fetchByLocation: (lat: number, lon: number) => Promise<WeatherData>;
  fetchByCity: (city: string) => Promise<WeatherData>;
}

export type TemperatureUnit = 'C' | 'F';

export type APIProviderName =
  | 'OpenWeatherMap'
  | 'Weatherstack'
  | 'VisualCrossing';

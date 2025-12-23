import { WeatherData, WeatherAPIProvider } from '@/types/weather.types';
import { Storage } from '@/utils/storage';
import { WeatherError, NetworkError } from '@/utils/errors';
import { openWeatherMapAPI } from './weatherApis/openWeatherMap';
import { weatherstackAPI } from './weatherApis/weatherstack';

const API_PROVIDERS: WeatherAPIProvider[] = [
  openWeatherMapAPI,
  weatherstackAPI,
];

export class WeatherService {
  private async getPreferredAPI(): Promise<WeatherAPIProvider> {
    const preferred = await Storage.load('preferredAPI');
    if (preferred) {
      const provider = API_PROVIDERS.find(p => p.name === preferred);
      if (provider) return provider;
    }
    return API_PROVIDERS[0];
  }

  private async getProviderOrder(): Promise<WeatherAPIProvider[]> {
    const preferred = await this.getPreferredAPI();
    const others = API_PROVIDERS.filter(p => p.name !== preferred.name);
    return [preferred, ...others];
  }

  async fetchByLocation(lat: number, lon: number): Promise<WeatherData> {
    const providers = await this.getProviderOrder();

    for (const provider of providers) {
      try {
        const data = await provider.fetchByLocation(lat, lon);
        return data;
      } catch (error) {
        if (error instanceof NetworkError) {
          // If network error, try next
          console.warn(`${provider.name} network error:`, error.message);
          continue;
        }
        if (error instanceof WeatherError) {
          // If API error, try next
          console.warn(`${provider.name} failed:`, error.message);
          continue;
        }
        console.warn(`${provider.name} failed:`, error);
      }
    }

    throw new WeatherError('Unable to fetch weather data. All APIs failed. Please try again later.');
  }

  async fetchByCity(city: string): Promise<WeatherData> {
    const providers = await this.getProviderOrder();

    for (const provider of providers) {
      try {
        const data = await provider.fetchByCity(city);
        return data;
      } catch (error) {
        if (error instanceof NetworkError) {
          // If network error, try next
          console.warn(`${provider.name} network error:`, error.message);
          continue;
        }
        if (error instanceof WeatherError) {
          // If API error, try next
          if (error.message.includes('not found') && provider === providers[providers.length - 1]) {
            throw error;
          }
          console.warn(`${provider.name} failed:`, error.message);
          continue;
        }
        console.warn(`${provider.name} failed:`, error);
      }
    }

    throw new WeatherError('Unable to fetch weather data. All APIs failed. Please try again later.');
  }

  async setPreferredAPI(apiName: string): Promise<void> {
    await Storage.save('preferredAPI', apiName);
  }

  getAvailableAPIs(): string[] {
    return API_PROVIDERS.map(p => p.name);
  }
}

export const weatherService = new WeatherService();


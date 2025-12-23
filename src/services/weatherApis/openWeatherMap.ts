import { WeatherAPIProvider, WeatherData } from "@/types/weather.types";
import { NetworkError, WeatherError } from "@/utils/errors";
import Config from "react-native-config";

const API_KEY = Config.OPENWEATHER_API_KEY;

export const openWeatherMapAPI: WeatherAPIProvider = {
  name: "OpenWeatherMap",

  async fetchByLocation(lat: number, lon: number): Promise<WeatherData> {
    if (!API_KEY) {
      throw new WeatherError("OpenWeatherMap API key is not configured");
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 401) {
          throw new WeatherError("Invalid API key for OpenWeatherMap");
        }
        if (response.status === 404) {
          throw new WeatherError("Location not found");
        }
        throw new WeatherError(
          `OpenWeatherMap API error: ${response.statusText}`
        );
      }

      const data = await response.json();

      return {
        temperature: Math.round(data.main.temp),
        city: data.name,
        description: data.weather[0]?.description || "Unknown",
        minTemp: Math.round(data.main.temp_min),
        maxTemp: Math.round(data.main.temp_max),
        humidity: data.main.humidity,
        windSpeed: data.wind?.speed,
      };
    } catch (error) {
      if (error instanceof WeatherError) {
        throw error;
      }
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new NetworkError("Please check your internet connection");
      }
      throw new WeatherError(
        `Failed to fetch weather: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  },

  async fetchByCity(city: string): Promise<WeatherData> {
    if (!API_KEY) {
      throw new WeatherError("OpenWeatherMap API key is not configured");
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
      city
    )}&appid=${API_KEY}&units=metric`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        if (response.status === 401) {
          throw new WeatherError("Invalid API key for OpenWeatherMap");
        }
        if (response.status === 404) {
          throw new WeatherError("City not found");
        }
        throw new WeatherError(
          `OpenWeatherMap API error: ${response.statusText}`
        );
      }

      const data = await response.json();

      return {
        temperature: Math.round(data.main.temp),
        city: data.name,
        description: data.weather[0]?.description || "Unknown",
        minTemp: Math.round(data.main.temp_min),
        maxTemp: Math.round(data.main.temp_max),
        humidity: data.main.humidity,
        windSpeed: data.wind?.speed,
      };
    } catch (error) {
      if (error instanceof WeatherError) {
        throw error;
      }
      if (error instanceof TypeError && error.message.includes("fetch")) {
        throw new NetworkError("Please check your internet connection");
      }
      throw new WeatherError(
        `Failed to fetch weather: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    }
  },
};

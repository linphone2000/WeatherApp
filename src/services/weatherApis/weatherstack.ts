import { WeatherAPIProvider, WeatherData } from "@/types/weather.types";
import { NetworkError, WeatherError } from "@/utils/errors";
import Config from "react-native-config";

const API_KEY = Config.WEATHERSTACK_API_KEY;

export const weatherstackAPI: WeatherAPIProvider = {
  name: "Weatherstack",

  async fetchByLocation(lat: number, lon: number): Promise<WeatherData> {
    if (!API_KEY) {
      throw new WeatherError("Weatherstack API key is not configured");
    }

    const url = `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${lat},${lon}&units=m`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new WeatherError(
          `Weatherstack API error: ${response.statusText}`
        );
      }

      const data = await response.json();

      if (data.error) {
        if (data.error.code === 101) {
          throw new WeatherError("Invalid API key for Weatherstack");
        }
        throw new WeatherError(data.error.info || "Weatherstack API error");
      }

      return {
        temperature: Math.round(data.current?.temperature || 0),
        city: data.location?.name || "Unknown",
        description: data.current?.weather_descriptions?.[0] || "Unknown",
        minTemp: data.current?.temperature
          ? Math.round(data.current.temperature - 5)
          : undefined,
        maxTemp: data.current?.temperature
          ? Math.round(data.current.temperature + 5)
          : undefined,
        humidity: data.current?.humidity,
        windSpeed: data.current?.wind_speed,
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
      throw new WeatherError("Weatherstack API key is not configured");
    }

    const url = `http://api.weatherstack.com/current?access_key=${API_KEY}&query=${encodeURIComponent(
      city
    )}&units=m`;

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new WeatherError(
          `Weatherstack API error: ${response.statusText}`
        );
      }

      const data = await response.json();

      if (data.error) {
        if (data.error.code === 101) {
          throw new WeatherError("Invalid API key for Weatherstack");
        }
        if (data.error.code === 615) {
          throw new WeatherError("City not found");
        }
        throw new WeatherError(data.error.info || "Weatherstack API error");
      }

      return {
        temperature: Math.round(data.current?.temperature || 0),
        city: data.location?.name || "Unknown",
        description: data.current?.weather_descriptions?.[0] || "Unknown",
        minTemp: data.current?.temperature
          ? Math.round(data.current.temperature - 5)
          : undefined,
        maxTemp: data.current?.temperature
          ? Math.round(data.current.temperature + 5)
          : undefined,
        humidity: data.current?.humidity,
        windSpeed: data.current?.wind_speed,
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

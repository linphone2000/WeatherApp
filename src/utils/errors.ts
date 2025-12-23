export class WeatherError extends Error {
  constructor(message: string, public code?: string) {
    super(message);
    this.name = 'WeatherError';
  }
}

export class NetworkError extends Error {
  constructor(message: string = 'Network request failed') {
    super(message);
    this.name = 'NetworkError';
  }
}

export class LocationError extends Error {
  constructor(message: string = 'Location access failed') {
    super(message);
    this.name = 'LocationError';
  }
}


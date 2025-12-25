# Weather App

A React Native weather application that displays current location weather and allows searching for weather in any city. The app supports multiple weather APIs with automatic fallback and temperature unit switching.

## Setup

### Prerequisites

- Node.js >= 20
- React Native development environment set up for iOS and/or Android

### Installation

1. Install dependencies:

```sh
npm install
```

2. For iOS, install CocoaPods dependencies:

```sh
cd ios && pod install && cd ..
```

3. Create a `.env` file in the root directory with your API keys (they are in .env.example):

```
OPENWEATHER_API_KEY=api-key
WEATHERSTACK_API_KEY=api-key
VISUALCROSSING_API_KEY=api-key
```

4. Start Metro bundler:

```sh
npm start
```

5. Run the app:

```sh
# iOS
npm run ios

# Android
npm run android
```

## Features

- Automatic current location detection and weather display
- City search functionality
- Support for multiple weather APIs (OpenWeatherMap, Weatherstack, VisualCrossing)
- Automatic API fallback if the selected API fails
- Temperature unit toggle (Celsius/Fahrenheit) by tapping the temperature
- Pull to refresh weather data
- Location button to fetch current location weather

## Project Structure

The app is organized with a focus on separation of concerns:

- `src/hooks/` - Custom hooks for weather data and location management
- `src/services/` - Weather API service with multi-provider support
- `src/components/` - Reusable UI components
- `src/screens/` - Screen components
- `src/types/` - TypeScript type definitions

## Approach

I focused on keeping the architecture clean and the app simple.

- Logic: I moved business logic and API calls into custom hooks (useWeather, useLocation) to keep the UI components simple and reusable.
- Reliability: I implemented a "fallback" strategy for the APIs as stated. If the preferred weather provider fails, the app automatically switches to the next available one without bothering the user.
- Performance: I used useCallback to prevent unnecessary re-renders and made sure there were no unnecessary re-renders and duplicate API calls.
- Polish: Codes are strictly typed with TypeScript, passing linters and formatted with prettier.

## Packages

I used standard packages to handle functionality that isn't built into React Native:

- @react-native-community/geolocation: To handle GPS coordinates across both iOS and Android.
- react-native-config: To safely manage API keys using a simple .env file.

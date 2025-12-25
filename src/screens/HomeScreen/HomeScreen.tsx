import { lightColors } from '@/constants/colors';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWeather } from '@/hooks/useWeather';
import { APIProviderName, TemperatureUnit } from '@/types/weather.types';
import { AnimatedWeatherContainer } from '@/components/AnimatedWeatherContainer';
import { SearchBar } from '@/components/SearchBar';
import { ApiDropdown } from '@/components/ApiDropdown';
import { styles } from './HomeScreen.styles';

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');
  const [preferredAPI, setPreferredAPI] =
    useState<APIProviderName>('OpenWeatherMap');
  const [unit, setUnit] = useState<TemperatureUnit>('C');

  const {
    weather,
    loading,
    error,
    refreshing,
    currentCity,
    actualProvider,
    fetchByCity,
    fetchCurrentLocation,
    handleRefresh,
  } = useWeather(preferredAPI, unit);

  const handleSearch = useCallback(() => {
    if (searchText.trim()) {
      fetchByCity(searchText.trim());
      setSearchText('');
    }
  }, [searchText, fetchByCity]);

  const handleLocationPress = useCallback(() => {
    if (searchText.trim().length === 0) {
      fetchCurrentLocation();
      setSearchText('');
    }
  }, [searchText, fetchCurrentLocation]);

  const handleApiSelect = useCallback((api: APIProviderName) => {
    setPreferredAPI(api);
  }, []);

  const apiProviders: { name: APIProviderName; subtitle: string }[] = [
    {
      name: 'OpenWeatherMap',
      subtitle: 'GLOBAL INDUSTRY FEED',
    },
    {
      name: 'Weatherstack',
      subtitle: 'REAL-TIME PRECISE METRICS',
    },
    {
      name: 'VisualCrossing',
      subtitle: 'REAL-TIME PRECISE METRICS',
    },
  ];

  const toggleUnit = () => {
    setUnit(prev => (prev === 'C' ? 'F' : 'C'));
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search bar */}
      <SearchBar
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onSearch={handleSearch}
        onLocationPress={handleLocationPress}
        loading={loading}
        currentCity={currentCity}
      />

      {/* API Dropdown */}
      <ApiDropdown
        preferredAPI={preferredAPI}
        actualProvider={actualProvider}
        onApiSelect={handleApiSelect}
        apiProviders={apiProviders}
      />

      {/* Main Weather */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {loading && !refreshing ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={lightColors.primary} />
            <Text style={styles.loadingText}>Loading weather...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
            <TouchableOpacity
              onPress={() => {
                if (searchText.trim()) {
                  handleSearch();
                } else {
                  fetchCurrentLocation();
                }
              }}
              style={styles.retryButton}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : weather ? (
          <AnimatedWeatherContainer
            key={`${preferredAPI}-${unit}`}
            weather={weather}
            unit={unit}
            onToggleUnit={toggleUnit}
            loading={loading}
          />
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

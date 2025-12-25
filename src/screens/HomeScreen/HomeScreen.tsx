import { lightColors } from '../../constants/colors';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { useWeather } from '@/hooks/useWeather';
import { APIProviderName, TemperatureUnit } from '@/types/weather.types';
import { styles } from './HomeScreen.styles';

export default function HomeScreen() {
  const [searchText, setSearchText] = useState('');
  const [showApiDropdown, setShowApiDropdown] = useState(false);
  const [preferredAPI, setPreferredAPI] =
    useState<APIProviderName>('OpenWeatherMap');
  const [unit, setUnit] = useState<TemperatureUnit>('C');

  const toggleUnit = useCallback(() => {
    setUnit(prev => (prev === 'C' ? 'F' : 'C'));
  }, []);

  const {
    weather,
    loading,
    error,
    refreshing,
    currentCity,
    fetchByCity,
    fetchCurrentLocation,
    handleRefresh,
  } = useWeather(preferredAPI, unit);

  // Animated values using React Native Animated API
  const temperatureOpacity = useRef(new Animated.Value(1)).current;
  const temperatureScale = useRef(new Animated.Value(1)).current;
  const minMaxOpacity = useRef(new Animated.Value(1)).current;
  const minMaxScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    console.log('HomeScreen effect');
    // Reset animation values
    temperatureOpacity.setValue(0);
    temperatureScale.setValue(0.8);
    minMaxOpacity.setValue(0);
    minMaxScale.setValue(0.9);

    // Animate temperature
    Animated.parallel([
      Animated.timing(temperatureOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(temperatureScale, {
        toValue: 1,
        damping: 15,
        stiffness: 150,
        useNativeDriver: true,
      }),
    ]).start();

    // Animate min/max cards
    Animated.parallel([
      Animated.timing(minMaxOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(minMaxScale, {
        toValue: 1,
        damping: 15,
        stiffness: 150,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  const animatedTemperatureRowStyle = {
    opacity: temperatureOpacity,
    transform: [{ scale: temperatureScale }],
  };

  const animatedMinMaxCardStyle = {
    opacity: minMaxOpacity,
    transform: [{ scale: minMaxScale }],
  };

  const animatedMinMaxValueStyle = {
    opacity: minMaxOpacity,
    transform: [{ scale: minMaxScale }],
  };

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

  const handleApiSelect = useCallback(
    (api: APIProviderName) => {
      setPreferredAPI(api);
      setShowApiDropdown(false);
    },
    [setPreferredAPI],
  );

  const apiProviders: { name: APIProviderName; subtitle: string }[] = [
    {
      name: 'OpenWeatherMap',
      subtitle: 'GLOBAL INDUSTRY FEED',
    },
    {
      name: 'Weatherstack',
      subtitle: 'REAL-TIME PRECISE METRICS',
    },
  ];

  const currentTemperature = weather?.temperature ?? 0;
  const currentMin = weather?.minTemp ?? null;
  const currentMax = weather?.maxTemp ?? null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search Area */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search city..."
            placeholderTextColor={lightColors.text.secondary}
            value={searchText}
            onChangeText={setSearchText}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
            editable={!loading}
          />
          {searchText.trim().length > 0 && (
            <TouchableOpacity onPress={handleSearch} disabled={loading}>
              <Ionicons
                name="arrow-forward"
                size={20}
                color={lightColors.primary}
              />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={[
            styles.locationButton,
            searchText.trim().length > 0 || currentCity !== null
              ? styles.locationButtonInactive
              : styles.locationButtonActive,
          ]}
          onPress={handleLocationPress}
          disabled={searchText.trim().length > 0 || loading}
        >
          {loading && !searchText.trim().length && currentCity === null ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Ionicons
              name={
                searchText.trim().length > 0 || currentCity !== null
                  ? 'location-outline'
                  : 'location'
              }
              size={20}
              color={
                searchText.trim().length > 0 || currentCity !== null
                  ? lightColors.text.secondary
                  : '#FFFFFF'
              }
            />
          )}
        </TouchableOpacity>
      </View>

      {/* API Selector */}
      <View style={styles.headerContainer}>
        <View style={styles.headerSpacer} />
        <View style={styles.apiSelectorContainer}>
          <TouchableOpacity
            style={styles.apiSelectorButton}
            onPress={() => setShowApiDropdown(!showApiDropdown)}
            activeOpacity={0.7}
          >
            <Text style={styles.apiSelectorText}>{preferredAPI}</Text>
            <Ionicons
              name={showApiDropdown ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={lightColors.text.secondary}
            />
          </TouchableOpacity>
          {showApiDropdown && (
            <View style={styles.apiDropdown}>
              {apiProviders.map(provider => {
                const isSelected = preferredAPI === provider.name;
                return (
                  <TouchableOpacity
                    key={provider.name}
                    style={[
                      styles.apiDropdownItem,
                      isSelected && styles.apiDropdownItemSelected,
                    ]}
                    onPress={() => handleApiSelect(provider.name)}
                  >
                    <View style={styles.apiDropdownItemContent}>
                      <Text
                        style={[
                          styles.apiDropdownItemName,
                          isSelected && styles.apiDropdownItemNameSelected,
                        ]}
                      >
                        {provider.name}
                      </Text>
                      <Text style={styles.apiDropdownItemSubtitle}>
                        {provider.subtitle}
                      </Text>
                    </View>
                    {isSelected && (
                      <View style={styles.checkmarkContainer}>
                        <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}
              <View style={styles.failoverBanner}>
                <Text style={styles.failoverText}>
                  • AUTOMATIC FAILOVER ENABLED
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>

      {/* Main Weather */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
      >
        {loading && !weather ? (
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
          <>
            {/* City */}
            <View style={styles.weatherInfoContainer}>
              <Text style={styles.cityName}>{weather.city}</Text>
              <Text style={styles.weatherCondition}>
                {weather.description.toUpperCase()}
              </Text>
            </View>

            {/* Temperature Container */}
            <View style={styles.temperatureContainer}>
              <TouchableOpacity
                onPress={toggleUnit}
                activeOpacity={0.7}
                disabled={loading}
              >
                <Animated.View
                  style={[styles.temperatureRow, animatedTemperatureRowStyle]}
                >
                  <Text style={styles.temperature}>{currentTemperature}</Text>
                  <Text style={styles.degreeSymbol}>°</Text>
                  <Text style={styles.unitSymbol}>{unit}</Text>
                </Animated.View>
              </TouchableOpacity>
            </View>

            {/* Temps */}
            {(weather.minTemp != null || weather.maxTemp != null) && (
              <View style={styles.minMaxContainer}>
                {currentMin != null && (
                  <Animated.View
                    style={[styles.minMaxCard, animatedMinMaxCardStyle]}
                  >
                    <Text style={styles.minMaxLabel}>MINIMUM</Text>
                    <Animated.View
                      style={[
                        styles.minMaxValueContainer,
                        animatedMinMaxValueStyle,
                      ]}
                    >
                      <Text style={styles.minMaxValue}>{currentMin}</Text>
                      <Text style={styles.minMaxDegreeSymbol}>°</Text>
                      <Text style={styles.minMaxUnitSymbol}>{unit}</Text>
                    </Animated.View>
                  </Animated.View>
                )}
                {currentMax != null && (
                  <Animated.View
                    style={[styles.minMaxCard, animatedMinMaxCardStyle]}
                  >
                    <Text style={styles.minMaxLabel}>MAXIMUM</Text>
                    <Animated.View
                      style={[
                        styles.minMaxValueContainer,
                        animatedMinMaxValueStyle,
                      ]}
                    >
                      <Text style={styles.minMaxValue}>{currentMax}</Text>
                      <Text style={styles.minMaxDegreeSymbol}>°</Text>
                      <Text style={styles.minMaxUnitSymbol}>{unit}</Text>
                    </Animated.View>
                  </Animated.View>
                )}
              </View>
            )}
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

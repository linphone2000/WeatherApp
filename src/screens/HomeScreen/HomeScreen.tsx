import { lightColors } from '../../constants/colors';
import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { styles } from './HomeScreen.styles';

interface HomeScreenProps {
  onNavigateToSettings: () => void;
}

export default function HomeScreen({ onNavigateToSettings }: HomeScreenProps) {
  const [searchText, setSearchText] = useState('');
  const [unit, setUnit] = useState<'C' | 'F'>('C');

  const temperatureCelsius = 32;
  const temperatureFahrenheit = Math.round((temperatureCelsius * 9) / 5 + 32);
  const minCelsius = 26;
  const maxCelsius = 34;
  const minFahrenheit = Math.round((minCelsius * 9) / 5 + 32);
  const maxFahrenheit = Math.round((maxCelsius * 9) / 5 + 32);

  // Animated values using React Native Animated API
  const temperatureOpacity = useRef(new Animated.Value(1)).current;
  const temperatureScale = useRef(new Animated.Value(1)).current;
  const minMaxOpacity = useRef(new Animated.Value(1)).current;
  const minMaxScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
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

  const currentTemperature =
    unit === 'C' ? temperatureCelsius : temperatureFahrenheit;
  const currentMin = unit === 'C' ? minCelsius : minFahrenheit;
  const currentMax = unit === 'C' ? maxCelsius : maxFahrenheit;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons
            name="search-outline"
            size={20}
            color={lightColors.text.secondary}
          />
          <TextInput
            style={styles.searchInput}
            placeholder="Search city..."
            placeholderTextColor={lightColors.text.secondary}
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
        <TouchableOpacity
          style={[
            styles.locationButton,
            searchText.trim().length > 0
              ? styles.locationButtonInactive
              : styles.locationButtonActive,
          ]}
          onPress={() => {
            if (searchText.trim().length === 0) {
              setSearchText('');
            }
          }}
          disabled={searchText.trim().length > 0}
        >
          <Ionicons
            name={
              searchText.trim().length > 0 ? 'location-outline' : 'location'
            }
            size={20}
            color={
              searchText.trim().length > 0
                ? lightColors.text.secondary
                : '#FFFFFF'
            }
          />
        </TouchableOpacity>
      </View>

      {/* Header */}
      <View style={styles.headerContainer}>
        <View style={styles.headerSpacer} />
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={onNavigateToSettings}
          activeOpacity={0.7}
        >
          <Ionicons
            name="settings-outline"
            size={20}
            color={lightColors.text.primary}
          />
        </TouchableOpacity>
      </View>

      {/* Main Content Area */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* City */}
        <View style={styles.weatherInfoContainer}>
          <Text style={styles.cityName}>Yangon</Text>
          <Text style={styles.weatherCondition}>PARTLY CLOUDY</Text>
        </View>

        {/* Temperature Container */}
        <View style={styles.temperatureContainer}>
          <TouchableOpacity
            onPress={() => setUnit(unit === 'C' ? 'F' : 'C')}
            activeOpacity={0.7}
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
        <View style={styles.minMaxContainer}>
          <Animated.View style={[styles.minMaxCard, animatedMinMaxCardStyle]}>
            <Text style={styles.minMaxLabel}>MINIMUM</Text>
            <Animated.View
              style={[styles.minMaxValueContainer, animatedMinMaxValueStyle]}
            >
              <Text style={styles.minMaxValue}>{currentMin}</Text>
              <Text style={styles.minMaxDegreeSymbol}>°</Text>
              <Text style={styles.minMaxUnitSymbol}>{unit}</Text>
            </Animated.View>
          </Animated.View>
          <Animated.View style={[styles.minMaxCard, animatedMinMaxCardStyle]}>
            <Text style={styles.minMaxLabel}>MAXIMUM</Text>
            <Animated.View
              style={[styles.minMaxValueContainer, animatedMinMaxValueStyle]}
            >
              <Text style={styles.minMaxValue}>{currentMax}</Text>
              <Text style={styles.minMaxDegreeSymbol}>°</Text>
              <Text style={styles.minMaxUnitSymbol}>{unit}</Text>
            </Animated.View>
          </Animated.View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

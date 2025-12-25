import { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import { TemperatureUnit, WeatherData } from '@/types/weather.types';
import { styles } from '@/screens/HomeScreen/HomeScreen.styles';

interface AnimatedWeatherContainerProps {
  weather: WeatherData;
  unit: TemperatureUnit;
  onToggleUnit: () => void;
  loading: boolean;
}

export const AnimatedWeatherContainer = ({
  weather,
  unit,
  onToggleUnit,
  loading,
}: AnimatedWeatherContainerProps) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const animatedStyle = {
    opacity: fadeAnim,
    transform: [
      {
        scale: fadeAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.9, 1],
        }),
      },
    ],
  };

  return (
    <View style={styles.weatherContainer}>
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
          onPress={onToggleUnit}
          activeOpacity={0.7}
          disabled={loading}
        >
          <Animated.View style={[animatedStyle, styles.temperatureRow]}>
            <Text style={styles.temperature}>{weather?.temperature}</Text>
            <Text style={styles.degreeSymbol}>°</Text>
            <Text style={styles.unitSymbol}>{unit}</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

      {/* Temps */}
      <View style={styles.minMaxContainer}>
        <View style={styles.minMaxCard}>
          <Text style={styles.minMaxLabel}>MINIMUM</Text>
          <Animated.View style={[animatedStyle, styles.minMaxValueContainer]}>
            <Text style={styles.minMaxValue}>{weather.minTemp}</Text>
            <Text style={styles.minMaxDegreeSymbol}>°</Text>
            <Text style={styles.minMaxUnitSymbol}>{unit}</Text>
          </Animated.View>
        </View>
        <View style={styles.minMaxCard}>
          <Text style={styles.minMaxLabel}>MAXIMUM</Text>
          <Animated.View style={[animatedStyle, styles.minMaxValueContainer]}>
            <Text style={styles.minMaxValue}>{weather.maxTemp}</Text>
            <Text style={styles.minMaxDegreeSymbol}>°</Text>
            <Text style={styles.minMaxUnitSymbol}>{unit}</Text>
          </Animated.View>
        </View>
      </View>
    </View>
  );
};

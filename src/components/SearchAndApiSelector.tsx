import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { lightColors } from '@/constants/colors';
import { APIProviderName } from '@/types/weather.types';
import { StyleSheet } from 'react-native';
import { getTypographyStyle } from '@/constants/typography';

interface SearchAndApiSelectorProps {
  searchText: string;
  onSearchTextChange: (text: string) => void;
  onSearch: () => void;
  onLocationPress: () => void;
  preferredAPI: APIProviderName;
  actualProvider: APIProviderName | null;
  onApiSelect: (api: APIProviderName) => void;
  loading: boolean;
  currentCity: string | null;
  apiProviders: { name: APIProviderName; subtitle: string }[];
}

export const SearchAndApiSelector = ({
  searchText,
  onSearchTextChange,
  onSearch,
  onLocationPress,
  preferredAPI,
  actualProvider,
  onApiSelect,
  loading,
  currentCity,
  apiProviders,
}: SearchAndApiSelectorProps) => {
  const [showApiDropdown, setShowApiDropdown] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (showApiDropdown) {
      // Expand animation
      Animated.parallel([
        Animated.spring(slideAnim, {
          toValue: 1,
          tension: 65,
          friction: 11,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      // Collapse animation
      Animated.parallel([
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [showApiDropdown, slideAnim, opacityAnim]);

  const chevronStyle = {
    transform: [
      {
        rotate: slideAnim.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '180deg'],
        }),
      },
    ],
  };

  const apiDropdownStyle = {
    opacity: opacityAnim,
    transform: [
      {
        scale: slideAnim.interpolate({
          inputRange: [0, 1],
          outputRange: [0.95, 1],
        }),
      },
    ],
  };

  const handleApiSelect = (api: APIProviderName) => {
    onApiSelect(api);
    setShowApiDropdown(false);
  };

  return (
    <>
      {/* Search Area */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          {/* Search bar */}
          <Ionicons name="search" size={20} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search city..."
            placeholderTextColor={lightColors.text.secondary}
            value={searchText}
            onChangeText={onSearchTextChange}
            onSubmitEditing={onSearch}
            returnKeyType="search"
            editable={!loading}
          />
          {searchText.trim().length > 0 && (
            <TouchableOpacity onPress={onSearch} disabled={loading}>
              <Ionicons
                name="arrow-forward"
                size={20}
                color={lightColors.primary}
              />
            </TouchableOpacity>
          )}
        </View>

        {/* Location Icon */}
        <TouchableOpacity
          style={[
            styles.locationButton,
            searchText.trim().length > 0 || currentCity !== null
              ? styles.locationButtonInactive
              : styles.locationButtonActive,
          ]}
          onPress={onLocationPress}
          disabled={searchText.trim().length > 0 || loading}
        >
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
        </TouchableOpacity>
      </View>

      {/* API Selector Dropdown */}
      <View style={styles.headerContainer}>
        <View style={styles.headerSpacer} />
        <View style={styles.apiSelectorContainer}>
          <TouchableOpacity
            style={styles.apiSelectorButton}
            onPress={() => setShowApiDropdown(!showApiDropdown)}
            activeOpacity={0.7}
          >
            {actualProvider && actualProvider !== preferredAPI ? (
              <>
                <Text style={styles.apiSelectorText}>{actualProvider}</Text>
                <View style={styles.fallbackContainer}>
                  <Text style={styles.fallbackText}>Fallback</Text>
                </View>
              </>
            ) : (
              <Text style={styles.apiSelectorText}>{preferredAPI}</Text>
            )}
            <Animated.View style={chevronStyle}>
              <Ionicons
                name="chevron-up"
                size={16}
                color={lightColors.text.secondary}
              />
            </Animated.View>
          </TouchableOpacity>

          {/* API Menu */}
          <Animated.View
            style={[styles.apiDropdown, apiDropdownStyle]}
            pointerEvents={showApiDropdown ? 'auto' : 'none'}
          >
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
                  activeOpacity={0.7}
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

            <View style={styles.divider} />

            <View style={styles.fallBackContainer}>
              <Ionicons
                name="information-circle"
                size={16}
                color={lightColors.primary}
              />
              <Text style={styles.fallBackText}>
                AUTOMATIC FAILOVER ENABLED
              </Text>
            </View>
          </Animated.View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  searchContainer: {
    marginTop: 20,
    paddingHorizontal: 20,
    gap: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: lightColors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: lightColors.border,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    flex: 1,
  },
  searchIcon: {
    color: lightColors.text.secondary,
  },
  searchInput: {
    flex: 1,
    ...getTypographyStyle('base', 'regular', 'normal'),
    color: lightColors.text.primary,
    padding: 0,
    margin: 0,
  },
  locationButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationButtonActive: {
    backgroundColor: lightColors.primary,
  },
  locationButtonInactive: {
    backgroundColor: lightColors.card.background,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  headerSpacer: {
    flex: 1,
  },
  apiSelectorContainer: {
    position: 'relative',
    zIndex: 1000,
  },
  apiSelectorButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: lightColors.card.background,
    borderWidth: 1,
    borderColor: lightColors.border,
  },
  apiSelectorText: {
    ...getTypographyStyle('sm', 'semibold', 'normal'),
    color: lightColors.text.primary,
  },
  apiDropdown: {
    position: 'absolute',
    top: 48,
    right: 0,
    minWidth: 280,
    backgroundColor: lightColors.background,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: lightColors.border,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  apiDropdownItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: lightColors.background,
  },
  apiDropdownItemSelected: {
    backgroundColor: lightColors.card.background,
  },
  apiDropdownItemContent: {
    flex: 1,
  },
  apiDropdownItemName: {
    ...getTypographyStyle('base', 'semibold', 'normal'),
    color: lightColors.text.primary,
    marginBottom: 4,
  },
  apiDropdownItemNameSelected: {
    color: lightColors.primary,
  },
  apiDropdownItemSubtitle: {
    ...getTypographyStyle('xs', 'regular', 'normal'),
    color: lightColors.text.secondary,
  },
  fallbackText: {
    ...getTypographyStyle('2xs', 'bold', 'normal'),
    color: lightColors.background,
  },
  fallbackContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: lightColors.primary,
    borderRadius: 50,
    paddingVertical: 2,
    paddingHorizontal: 4,
  },
  divider: {
    height: 1,
    marginBottom: 16,
    backgroundColor: lightColors.border,
  },
  checkmarkContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: lightColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fallBackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: lightColors.card.background,
    borderRadius: 8,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: lightColors.card.border,
  },
  fallBackText: {
    ...getTypographyStyle('xs', 'medium', 'normal'),
    color: lightColors.primary,
  },
});

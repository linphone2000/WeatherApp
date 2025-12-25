import { TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import { lightColors } from '@/constants/colors';
import { StyleSheet } from 'react-native';
import { getTypographyStyle } from '@/constants/typography';

interface SearchBarProps {
  searchText: string;
  onSearchTextChange: (text: string) => void;
  onSearch: () => void;
  onLocationPress: () => void;
  loading: boolean;
  currentCity: string | null;
}

export const SearchBar = ({
  searchText,
  onSearchTextChange,
  onSearch,
  onLocationPress,
  loading,
  currentCity,
}: SearchBarProps) => {
  return (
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
});

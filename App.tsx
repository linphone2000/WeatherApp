import { useState } from 'react';
import { Modal, Platform, StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import HomeScreen from './src/screens/HomeScreen';
import SettingsScreen from './src/screens/SettingsScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [isSettingsVisible, setIsSettingsVisible] = useState(false);

  const handleNavigateToSettings = () => {
    setIsSettingsVisible(true);
  };

  const handleNavigateBack = () => {
    setIsSettingsVisible(false);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <HomeScreen onNavigateToSettings={handleNavigateToSettings} />
        <Modal
          visible={isSettingsVisible}
          animationType="slide"
          presentationStyle={Platform.OS === 'ios' ? 'formSheet' : 'fullScreen'}
          onRequestClose={handleNavigateBack}
        >
          <SettingsScreen onNavigateBack={handleNavigateBack} />
        </Modal>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;

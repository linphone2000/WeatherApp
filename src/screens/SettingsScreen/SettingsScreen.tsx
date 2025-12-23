import { lightColors } from "../../constants/colors";
import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@react-native-vector-icons/ionicons";
import { styles } from "./SettingsScreen.styles";

interface APIProvider {
  name: string;
  subtitle: string;
}

interface SettingsScreenProps {
  onNavigateBack: () => void;
}

export default function SettingsScreen({ onNavigateBack }: SettingsScreenProps) {
  const [selectedProvider, setSelectedProvider] = useState<string>("OpenWeatherMap");

  const apiProviders: APIProvider[] = [
    {
      name: "OpenWeatherMap",
      subtitle: "GLOBAL INDUSTRY FEED",
    },
    {
      name: "Weatherstack",
      subtitle: "REAL-TIME PRECISE METRICS",
    },
    {
      name: "Climacell",
      subtitle: "HYPERLOCAL INSIGHT",
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Header with Back Button */}
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={onNavigateBack}
          activeOpacity={0.7}
        >
          <Ionicons name="close" size={24} color={lightColors.text.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>CONFIGURATION LAB</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>WEATHER ENGINE</Text>
          <View style={styles.providerList}>
            {apiProviders.map((provider) => {
              const isSelected = selectedProvider === provider.name;
              return (
                <TouchableOpacity
                  key={provider.name}
                  style={styles.providerItem}
                  onPress={() => setSelectedProvider(provider.name)}
                >
                  <View style={styles.providerContent}>
                    <Text
                      style={[
                        styles.providerName,
                        isSelected && styles.providerNameSelected,
                      ]}
                    >
                      {provider.name}
                    </Text>
                    <Text style={styles.providerSubtitle}>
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
          </View>
          <View style={styles.failoverBanner}>
            <Text style={styles.failoverText}>
              • AUTOMATIC FAILOVER ENABLED
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>APPLICATION</Text>
          <TouchableOpacity style={styles.applicationItem}>
            <View style={styles.applicationItemLeft}>
              <Ionicons name="globe-outline" size={20} color={lightColors.text.secondary} />
              <Text style={styles.applicationItemText}>Unit System</Text>
            </View>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={styles.applicationItemValue}>METRIC</Text>
              <Ionicons name="chevron-forward" size={20} color={lightColors.text.secondary} />
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}


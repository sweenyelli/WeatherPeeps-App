import { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, } from "react-native";

import Header from "../components/Header";
import LoadingIndicator from "../components/LoadingIndicator";
import SearchBar from "../components/SearchBar";

export default function HomeScreen({ navigation, setCity, weatherState }) {
  const [recentCities, setRecentCities] = useState([]);

  // Popular cities
  const popularCities = [
    "Calgary",
    "Seoul",
    "Toronto",
    "Vancouver",
    "New York",
    "London",
    "Tokyo",
  ];

  // Search for a city
  const searchCity = (city) => {
    if (!city || !city.trim()) {
      return;
    }

    const formattedCity = city.trim();

    // Update recent searches
    setRecentCities((previous) =>
      [
        formattedCity,
        ...previous.filter(
          (item) => item.toLowerCase() !== formattedCity.toLowerCase(),
        ),
      ].slice(0, 5),
    );

    // Send city name to App.js
    setCity(formattedCity);

    // Navigate to Current Weather screen
    navigation.navigate("CurrentWeather");
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* Application Header */}
      <Header />

      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.heading}>Find Your Weather ☀️</Text>

        <Text style={styles.description}>
          Search for any city around the world and discover its current weather
          conditions.
        </Text>
      </View>

      {/* Search Bar */}
      <SearchBar onSearch={searchCity} />

      {/* Loading Indicator */}
      {weatherState.loading && <LoadingIndicator />}

      {/* Error Message */}
      {weatherState.error && (
        <View style={styles.errorContainer}>
          <Text style={styles.error}>{weatherState.error}</Text>
        </View>
      )}

      {/* Popular Cities */}
      <Text style={styles.sectionTitle}>Popular Cities</Text>

      <View style={styles.cityContainer}>
        {popularCities.map((city) => (
          <TouchableOpacity
            key={city}
            style={styles.cityButton}
            onPress={() => searchCity(city)}
            activeOpacity={0.7}
          >
            <Text style={styles.cityText}>📍 {city}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recent Searches */}
      <Text style={styles.sectionTitle}>Recent Searches</Text>

      {recentCities.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.empty}>No recent searches yet.</Text>

          <Text style={styles.emptySub}>Search for a city to get started!</Text>
        </View>
      ) : (
        <View style={styles.recentContainer}>
          {recentCities.map((city) => (
            <TouchableOpacity
              key={city}
              style={styles.recentButton}
              onPress={() => searchCity(city)}
              activeOpacity={0.7}
            >
              <Text style={styles.recentText}>📍 {city}</Text>

              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Weather Peeps ☀️</Text>

        <Text style={styles.footerSub}>Stay updated. Stay prepared.</Text>
      </View>
    </ScrollView>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    padding: 20,
    flexGrow: 1,
    backgroundColor: "#EFF6FF",
  },

  welcomeSection: {
    marginTop: 15,
    marginBottom: 10,
  },

  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E3A8A",
  },

  description: {
    color: "#64748B",
    marginTop: 8,
    fontSize: 15,
    lineHeight: 22,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#1E40AF",
    marginTop: 25,
    marginBottom: 12,
  },

  cityContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  cityButton: {
    backgroundColor: "#DBEAFE",
    paddingVertical: 13,
    paddingHorizontal: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#BFDBFE",
  },

  cityText: {
    color: "#1E40AF",
    fontWeight: "600",
    fontSize: 14,
  },

  recentContainer: {
    gap: 10,
  },

  recentButton: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 2,
  },

  recentText: {
    fontSize: 16,
    color: "#334155",
    fontWeight: "500",
  },

  arrow: {
    color: "#2563EB",
    fontSize: 20,
    fontWeight: "bold",
  },

  emptyContainer: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },

  empty: {
    color: "#64748B",
    fontSize: 15,
  },

  emptySub: {
    color: "#94A3B8",
    marginTop: 5,
    fontSize: 13,
  },

  errorContainer: {
    backgroundColor: "#FEE2E2",
    padding: 12,
    borderRadius: 10,
    marginTop: 12,
  },

  error: {
    color: "#DC2626",
    fontWeight: "600",
    textAlign: "center",
  },

  footer: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },

  footerText: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 18,
  },

  footerSub: {
    color: "#64748B",
    marginTop: 5,
  },
});

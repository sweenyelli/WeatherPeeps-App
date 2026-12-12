import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import WeatherCard from "../components/WeatherCard";
import LoadingIndicator from "../components/LoadingIndicator";

export default function CurrentWeatherScreen({ navigation, weatherState }) {
  const { weather, loading, error } = weatherState;

  if (loading) {
    return <LoadingIndicator />;
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Home")}
        >
          <Text style={styles.buttonText}>Back to Search</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!weather) {
    return (
      <View style={styles.container}>
        <Text>No weather information available.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Current Weather</Text>

      <WeatherCard weather={weather} />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Forecast")}
      >
        <Text style={styles.buttonText}>View 5-Day Forecast →</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.backText}>← Search Another City</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#1E3A8A",
    textAlign: "center",
    marginTop: 15,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  backButton: {
    padding: 15,
    alignItems: "center",
    marginTop: 10,
  },
  backText: {
    color: "#2563EB",
    fontWeight: "bold",
  },
  error: {
    color: "#DC2626",
    textAlign: "center",
    marginTop: 30,
  },
});

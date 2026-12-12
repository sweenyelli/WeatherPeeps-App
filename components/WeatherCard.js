import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.city}>
        {weather.name}, {weather.sys.country}
      </Text>

      <Text style={styles.icon}>
        {getWeatherIcon(weather.weather[0].main)}
      </Text>

      <Text style={styles.temperature}>
        {Math.round(weather.main.temp)}°C
      </Text>

      <Text style={styles.description}>
        {weather.weather[0].description}
      </Text>

      <View style={styles.details}>
        <View style={styles.detailBox}>
          <Text style={styles.detailIcon}>💧</Text>
          <Text style={styles.detailText}>
            Humidity
          </Text>
          <Text style={styles.value}>
            {weather.main.humidity}%
          </Text>
        </View>

        <View style={styles.detailBox}>
          <Text style={styles.detailIcon}>💨</Text>
          <Text style={styles.detailText}>
            Wind Speed
          </Text>
          <Text style={styles.value}>
            {weather.wind.speed} m/s
          </Text>
        </View>
      </View>
    </View>
  );
}

export function getWeatherIcon(condition) {
  const icons = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Drizzle: "🌦️",
    Thunderstorm: "⛈️",
    Snow: "❄️",
    Mist: "🌫️",
    Fog: "🌫️",
    Haze: "🌫️",
  };

  return icons[condition] || "🌤️";
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 20,
    alignItems: "center",
    elevation: 4,
    marginVertical: 15,
  },
  city: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1E3A8A",
  },
  icon: {
    fontSize: 65,
    marginTop: 15,
  },
  temperature: {
    fontSize: 55,
    fontWeight: "bold",
    color: "#2563EB",
  },
  description: {
    fontSize: 18,
    color: "#64748B",
    textTransform: "capitalize",
  },
  details: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "100%",
    marginTop: 25,
  },
  detailBox: {
    alignItems: "center",
    flex: 1,
  },
  detailIcon: {
    fontSize: 25,
  },
  detailText: {
    color: "#64748B",
    marginTop: 5,
  },
  value: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 5,
    color: "#1E40AF",
  },
});

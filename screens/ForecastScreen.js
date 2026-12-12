import { FlatList, StyleSheet, Text, View } from "react-native";
import LoadingIndicator from "../components/LoadingIndicator";
import { getWeatherIcon } from "../components/WeatherCard";

export default function ForecastScreen({ weatherState }) {
  const { forecast, loading, error } = weatherState;

  if (loading) {
    return <LoadingIndicator />;
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.error}>{error}</Text>
      </View>
    );
  }

  // Select one forecast entry per calendar day.
  //   const dailyForecast = [];

  //   const dates = new Set();

  //   forecast.forEach((item) => {
  //     const date = item.dt_txt.split(" ")[0];

  //     if (!dates.has(date) && dailyForecast.length < 5) {
  //       dates.add(date);
  //       dailyForecast.push(item);
  //     }
  //   });

  const dailyForecast = [];
  const dates = new Set();
  forecast.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    const hour = Number(item.dt_txt.split(" ")[1].slice(0, 2));

    if (
      !dates.has(date) &&
      hour >= 11 &&
      hour <= 14 &&
      dailyForecast.length < 5
    ) {
      dates.add(date);
      dailyForecast.push(item);
    }
  });

  const renderForecast = ({ item }) => {
    const date = new Date(item.dt * 1000);

    return (
      <View style={styles.card}>
        <View style={styles.left}>
          <Text style={styles.day}>
            {date.toLocaleDateString("en-US", {
              weekday: "short",
            })}
          </Text>

          <Text style={styles.date}>
            {date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </Text>
        </View>

        <Text style={styles.icon}>{getWeatherIcon(item.weather[0].main)}</Text>

        <View style={styles.right}>
          <Text style={styles.temperature}>{Math.round(item.main.temp)}°C</Text>

          <Text style={styles.description}>{item.weather[0].description}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>5-Day Weather Forecast</Text>

      <Text style={styles.subtitle}>Weather updates for the upcoming days</Text>

      <FlatList
        data={dailyForecast}
        renderItem={renderForecast}
        keyExtractor={(item) => item.dt.toString()}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.error}>No forecast information available.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
  },
  heading: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#1E3A8A",
    marginBottom: 8,
  },
  subtitle: {
    color: "#64748B",
    marginBottom: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    elevation: 3,
  },
  left: {
    flex: 1,
  },
  day: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1E40AF",
  },
  date: {
    color: "#64748B",
    marginTop: 5,
  },
  icon: {
    fontSize: 35,
    marginHorizontal: 12,
  },
  right: {
    flex: 1,
    alignItems: "flex-end",
  },
  temperature: {
    fontSize: 21,
    fontWeight: "bold",
    color: "#2563EB",
  },
  description: {
    color: "#64748B",
    fontSize: 12,
    textTransform: "capitalize",
    marginTop: 4,
  },
  error: {
    color: "#DC2626",
    textAlign: "center",
    marginTop: 20,
  },
});

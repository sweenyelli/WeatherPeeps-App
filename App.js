import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import axios from "axios";
import { useEffect, useReducer, useState } from "react";

import CurrentWeatherScreen from "./screens/CurrentWeatherScreen";
import ForecastScreen from "./screens/ForecastScreen";
import HomeScreen from "./screens/HomeScreen";

const Stack = createNativeStackNavigator();

const API_KEY = "5cfd0e9032bab03181793fcdd3a3bd1a";

const initialState = {
  weather: null,
  forecast: [],
  loading: false,
  error: null,
};

function weatherReducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "SUCCESS":
      return {
        weather: action.weather,
        forecast: action.forecast,
        loading: false,
        error: null,
      };

    case "ERROR":
      return {
        ...state,
        loading: false,
        error: action.message,
      };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(weatherReducer, initialState);

  const [city, setCity] = useState("");

  useEffect(() => {
    if (!city) return;

    let active = true;

    const fetchWeather = async () => {
      dispatch({ type: "LOADING" });

      try {
        const weatherResponse = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather",
          {
            params: {
              q: city,
              appid: API_KEY,
              units: "metric",
            },
          },
        );

        const forecastResponse = await axios.get(
          "https://api.openweathermap.org/data/2.5/forecast",
          {
            params: {
              q: city,
              appid: API_KEY,
              units: "metric",
            },
          },
        );

        if (active) {
          dispatch({
            type: "SUCCESS",
            weather: weatherResponse.data,
            forecast: forecastResponse.data.list,
          });
        }
      } catch (error) {
        if (active) {
          dispatch({
            type: "ERROR",
            message:
              error.response?.data?.message ||
              "Unable to retrieve weather information.",
          });
        }
      }
    };

    fetchWeather();

    return () => {
      active = false;
    };
  }, [city]);

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: "#2563EB",
          },
          headerTintColor: "#FFFFFF",
          headerTitleStyle: {
            fontWeight: "bold",
          },
          contentStyle: {
            backgroundColor: "#EFF6FF",
          },
        }}
      >
        <Stack.Screen name="Home" options={{ title: "Weather Peeps" }}>
          {(props) => (
            <HomeScreen {...props} setCity={setCity} weatherState={state} />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="CurrentWeather"
          options={{ title: "Current Weather" }}
        >
          {(props) => <CurrentWeatherScreen {...props} weatherState={state} />}
        </Stack.Screen>

        <Stack.Screen name="Forecast" options={{ title: "5-Day Forecast" }}>
          {(props) => <ForecastScreen {...props} weatherState={state} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}

import React from "react";
import { View, Text, ActivityIndicator, StyleSheet, } from "react-native";

export default function LoadingIndicator() {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#2563EB" />
      <Text style={styles.text}>
        Loading weather information...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 30,
  },
  text: {
    marginTop: 10,
    color: "#64748B",
    fontSize: 15,
  },
});

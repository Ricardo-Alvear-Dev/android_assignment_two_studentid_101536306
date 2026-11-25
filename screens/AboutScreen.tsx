
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

export default function MainScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>About</Text>

        <Text style={styles.label}>Application</Text>
        <Text style={styles.value}>Pay Calculator</Text>

        <Text style={styles.label}>Student Name</Text>
        <Text style={styles.value}>Ricardo Alvear</Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.value}>101536306</Text>

        <Text style={styles.label}>Course</Text>
        <Text style={styles.value}>COMP3074</Text>

        <Text style={styles.label}>Assignment</Text>
        <Text style={styles.value}>Assignment 2</Text>

        <Text style={styles.description}>
          This application calculates regular pay,
          overtime pay, total pay, and tax based
          on the user's input.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    padding: 24,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 12,
    elevation: 3,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111827",
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
    marginTop: 14,
  },
  value: {
    fontSize: 18,
    color: "#111827",
    marginTop: 4,
  },
  description: {
    fontSize: 14,
    color: "#6B7280",
    lineHeight: 22,
    marginTop: 24,
    textAlign: "center",
  },
});

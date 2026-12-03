
import React from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";

interface AboutScreenProps {
  onBack: () => void;
}

export default function AboutScreen({
  onBack,
}: AboutScreenProps) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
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

        <Pressable
          style={styles.button}
          onPress={onBack}
        >
          <Text style={styles.buttonText}>
            Back to Main
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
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
  button: {
    backgroundColor: "#2563EB",
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

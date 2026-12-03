
import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
  StyleSheet,
  StatusBar,
} from "react-native";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import MainScreen from "./screens/MainScreen";
import AboutScreen from "./screens/AboutScreen";

type Screen = "Main" | "About";

export default function App() {
  const [screen, setScreen] = useState<Screen>("Main");
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigateTo = (destination: Screen) => {
    setScreen(destination);
    setDrawerOpen(false);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar
          barStyle="light-content"
          backgroundColor="#2563EB"
        />

        <View style={styles.header}>
          <Pressable
            style={styles.menuButton}
            onPress={() => setDrawerOpen(true)}
            accessibilityLabel="Open navigation drawer"
            accessibilityRole="button"
          >
            <Text style={styles.menuIcon}>☰</Text>
          </Pressable>

          <Text style={styles.headerTitle}>
            {screen === "Main" ? "Pay Calculator" : "About"}
          </Text>
        </View>

        <View style={styles.content}>
          <View
            style={[
              styles.screen,
              { display: screen === "Main" ? "flex" : "none" },
            ]}
          >
            <MainScreen />
          </View>

          {screen === "About" && (
            <AboutScreen
              onBack={() => navigateTo("Main")}
            />
          )}
        </View>

        <Modal
          visible={drawerOpen}
          transparent={true}
          animationType="none"
          onRequestClose={() => setDrawerOpen(false)}
        >
          <View style={styles.modalContainer}>
            <SafeAreaView style={styles.drawer}>
              <Text style={styles.drawerTitle}>
                Pay Calculator
              </Text>

              <Pressable
                style={[
                  styles.drawerItem,
                  screen === "Main" && styles.activeItem,
                ]}
                onPress={() => navigateTo("Main")}
              >
                <Text style={styles.drawerText}>Main</Text>
              </Pressable>

              <Pressable
                style={[
                  styles.drawerItem,
                  screen === "About" && styles.activeItem,
                ]}
                onPress={() => navigateTo("About")}
              >
                <Text style={styles.drawerText}>About</Text>
              </Pressable>
            </SafeAreaView>

            <Pressable
              style={styles.overlay}
              onPress={() => setDrawerOpen(false)}
              accessibilityLabel="Close navigation drawer"
            />
          </View>
        </Modal>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2563EB",
  },
  header: {
    height: 60,
    backgroundColor: "#2563EB",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  menuButton: {
    padding: 10,
    marginRight: 12,
  },
  menuIcon: {
    fontSize: 26,
    color: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  content: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  screen: {
    flex: 1,
  },
  modalContainer: {
    flex: 1,
    flexDirection: "row",
  },
  drawer: {
    width: "75%",
    maxWidth: 300,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    paddingTop: 24,
    elevation: 10,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 30,
    paddingHorizontal: 12,
  },
  drawerItem: {
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  activeItem: {
    backgroundColor: "#DBEAFE",
  },
  drawerText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
});

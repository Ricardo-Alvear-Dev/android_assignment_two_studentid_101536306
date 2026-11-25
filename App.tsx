import "react-native-gesture-handler";

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Text, StyleSheet } from "react-native";

import MainScreen from "./screens/MainScreen";
import AboutScreen from "./screens/AboutScreen";

const Drawer = createDrawerNavigator();

function CustomDrawer(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props}>
      <Text style={styles.drawerTitle}>Pay Calculator</Text>

      <DrawerItem
        label="Main"
        focused={props.state.index === 0}
        onPress={() => props.navigation.navigate("Main")}
        activeTintColor="#2563EB"
        inactiveTintColor="#374151"
        activeBackgroundColor="#DBEAFE"
      />

      <DrawerItem
        label="About"
        focused={props.state.index === 1}
        onPress={() => props.navigation.navigate("About")}
        activeTintColor="#2563EB"
        inactiveTintColor="#374151"
        activeBackgroundColor="#DBEAFE"
      />
    </DrawerContentScrollView>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Main"
          drawerContent={(props) => <CustomDrawer {...props} />}
          screenOptions={{
            drawerType: "slide",
            drawerPosition: "left",
            swipeEnabled: false,
            drawerStyle: {
              backgroundColor: "#FFFFFF",
              width: 280,
            },
            headerStyle: {
              backgroundColor: "#2563EB",
            },
            headerTintColor: "#FFFFFF",
          }}
        >
          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{ title: "Pay Calculator" }}
          />

          <Drawer.Screen
            name="About"
            component={AboutScreen}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111827",
    padding: 20,
    marginBottom: 10,
  },
});
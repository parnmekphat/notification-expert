import React, { useState } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../screens/LoginScreen";
import TabNavigator from "./TabNavigator";
import DetailsScreen from "../screens/DetailsScreen";
import NotificationScreen from "../screens/NotificationScreen";
import RegisterScreen from "../screens/RegisterScreen";
import BrochureScreen from "../screens/ฺฺBrochureScreen";
import Brochure2Screen from "../screens/Brochure2Screen";
import TermScreen from "../screens/TermScreen";
import PrivacyScreen from "../screens/PrivacyScreen";
import PermissionScreen from "../screens/PermissionScreen";
import PermissionAdminScreen from "../screens/PermissionAdminScreen";
import MapScreen from "../screens/MapScreen";
import SiteRefScreen from "../screens/SiteRefScreen";
import ServiceScreen from "../screens/ServiceScreen";
import Settings1Screen from "../screens/Settings1Screen";
import ServiceSummaryScreen from "../screens/ServiceSummaryScreen";
import ServiceChat from "../screens/ServiceChat";
import ExpertServiceScreen from "../screens/ExpertServiceScreen";
import RateScreen from "../screens/RateScreen";

const Stack = createStackNavigator();

const StackNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login">{() => <LoginScreen />}</Stack.Screen>
        <Stack.Screen name="Tabs" options={{ gestureEnabled: false }}>
          {() => <TabNavigator />}
        </Stack.Screen>
        <Stack.Screen name="Details" component={DetailsScreen} />
        <Stack.Screen
          name="Notification"
          component={NotificationScreen}
          options={{ headerShown: true }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: true }}
        />
        <Stack.Screen
          name="Brochure"
          component={BrochureScreen}
          options={{ headerShown: true, title: "Brochure" }}
        />
        <Stack.Screen
          name="Terms"
          component={TermScreen}
          options={{ headerShown: true, title: "Terms of Services" }}
        />
        <Stack.Screen
          name="Privacy"
          component={PrivacyScreen}
          options={{ headerShown: true, title: "Privacy Policy" }}
        />
        <Stack.Screen
          name="Permissions"
          component={PermissionScreen}
          options={{ headerShown: true, title: "Manage Permission (Expert)" }}
        />
        <Stack.Screen
          name="PermissionsAdmin"
          component={PermissionAdminScreen}
          options={{ headerShown: true, title: "Manage Permission (Admin)" }}
        />
        <Stack.Screen
          name="Map"
          component={MapScreen}
          options={{ headerShown: true, title: "Map", headerLeft: null }}
        />
        <Stack.Screen
          name="SiteReference"
          component={SiteRefScreen}
          options={{ headerShown: true, title: "Site Reference" }}
        />
        <Stack.Screen
          name="Services"
          component={ServiceScreen}
          options={{ headerShown: true, title: "Services" }}
        />
        <Stack.Screen
          name="Settings1"
          component={Settings1Screen}
          options={{ headerShown: true, title: "Settings" }}
        />
        <Stack.Screen
          name="ServiceSummary"
          component={ServiceSummaryScreen}
          options={{ headerShown: true, title: "Service Summary" }}
        />
        <Stack.Screen
          name="ServiceChat"
          component={ServiceChat}
          options={{ headerShown: true, title: "Service Chat" }}
        />
        <Stack.Screen
          name="ExpertService"
          component={ExpertServiceScreen}
          options={{ headerShown: true, title: "Expert Service" }}
        />
        <Stack.Screen
          name="Rate"
          component={RateScreen}
          options={{ headerShown: true, title: "Rate" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigator;

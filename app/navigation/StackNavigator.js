import React, { useState } from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import LoginScreen from "../screens/LoginScreen";
import TabNavigator from "./TabNavigator";
import DetailsScreen from "../screens/DetailsScreen";
import NotificationScreen from "../screens/NotificationScreen";

const Stack = createStackNavigator();

const StackNavigator = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Tabs" options={{ gestureEnabled: false }}>
            {() => <TabNavigator />}
          </Stack.Screen>
          <Stack.Screen name="Login">
            {() => <LoginScreen />}
          </Stack.Screen>
          <Stack.Screen name="Details" component={DetailsScreen} />
          <Stack.Screen name="Notification" component={NotificationScreen} options={{headerShown: true}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default StackNavigator;

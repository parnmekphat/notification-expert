import React, { useEffect, useState } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import SettingsScreen from "../screens/SettingsScreen";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, StyleSheet, TouchableOpacity, BackHandler, Image } from "react-native";
import { useNavigation, useIsFocused } from "@react-navigation/native";
import * as Keychain from 'react-native-keychain';
import DevicesScreen from "../screens/DevicesScreen";

const Tab = createBottomTabNavigator();

function Header({ notificationCount }) {
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  // back button close app when on focus
  useEffect(() => {
    const backAction = () => {
      if (isFocused) {
        BackHandler.exitApp();
        return true;
      }
    };
    const backHandler = BackHandler.addEventListener(
      "hardwareBackPress",
      backAction
    );

    return () => backHandler.remove();
  }, [isFocused]);




  return (
    <View style={styles.header}>
      {/* Logo */}
      <Image source={require("../../assets/logo2.png")} style={{ height: 50, width: 181 }} />
      <TouchableOpacity onPress={() => navigation.navigate("Notification")}>
        <View style={styles.notificationIcon}>
          <Ionicons name="notifications-outline" size={24} color="black" />
          {notificationCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notificationCount}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    </View>
  );
}

const TabNavigator = () => {
  const [notificationCount, setNotificationCount] = useState(0);
  const isFocused = useIsFocused();

  useEffect(() => {
    // Fetch Notifications
    const fetchNotifications = async () => {
      const credentials = await Keychain.getGenericPassword();
      console.log("Fetching notifications");
      const response = await fetch('https://smarteasyopd.com/ExpertMobileApp/api/v1/notifications', {
        method: 'GET',
        headers: {
          Accept: '*/*',
          Authorization: `Bearer ${credentials['password']}`
        }
      });
      const data = await response.json();
      console.log(data.count);
      setNotificationCount(data.count);
    }
    fetchNotifications();
  }, [isFocused]);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Home") iconName = "home-outline";
          else if (route.name === "Devices") iconName = "construct-outline";
          else if (route.name === "Settings") iconName = "settings-outline";

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#005eff",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ headerTitle: (props) => <Header {...props} notificationCount={notificationCount} /> }} />
      <Tab.Screen name="Devices" component={DevicesScreen} options={{ title: "Devices"  }}/>
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }}/>
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  header: {
    width: "100%",
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
  },
  notificationIcon: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    right: -6,
    top: -6,
    backgroundColor: "red",
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});

export default TabNavigator;

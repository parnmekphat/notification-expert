import {
  StyleSheet,
  Text,
  View,
  Dimensions,
  SafeAreaView,
  Image,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Platform,
  StatusBar,
} from "react-native";
import React, { useEffect, useState } from "react";
import * as Keychain from "react-native-keychain";
import { useIsFocused } from "@react-navigation/native";
import * as Notifications from "expo-notifications";

const SettingsScreen = ({ navigation }) => {
  const [hospital, setHospital] = useState([]);
  const isFocused = useIsFocused();
  const [role, setRole] = useState("user");

  useEffect(() => {
    const getHospital = async () => {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        const response = await fetch(
          "https://smarteasyopd.com/ExpertMobileApp/api/v1/hospitals/",
          {
            method: "GET",
            headers: {
              Accept: "*/*",
              Authorization: `Bearer ${credentials["password"]}`,
            },
          }
        );
        const data = await response.json();
        setHospital(data);
      }
    };
    const getRole = async () => {
      const credentials = await Keychain.getGenericPassword();
      try {
        if (credentials) {
          const response = await fetch(
            "https://smarteasyopd.com/ExpertMobileApp/api/v1/expert/my-role",
            {
              method: "GET",
              headers: {
                Accept: "application/json",
                Authorization: `Bearer ${credentials["password"]}`,
              },
            }
          );
          const data = await response.json();
          setRole(data.role);
          console.log(data);
        }
      } catch (error) {
        console.error(error);
      }
    };
    getRole();
    getHospital();
  }, [isFocused]);

  const logout = async () => {
    try {
      const pushToken = (await Notifications.getExpoPushTokenAsync()).data;
      const credentials = await Keychain.getGenericPassword();
      console.log(credentials["password"]);
      console.log(pushToken);
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/records/remove-push-token",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${credentials["password"]}`,
          },
          body: JSON.stringify({ push_token: pushToken }),
        }
      );
      const data = await response.json();
      console.log(data);
      await Keychain.resetGenericPassword();
      navigation.navigate("Login");
    } catch (error) {
      console.error(error);
    }
  };
  // Render Hospital name [{"name": "Hospital 1"}, {"name": "Hospital 2"}]
  const RenderHospital = () => {
    if (hospital.length > 5) {
      return <Text style={styles.text2}>มีโรงพยาบาลมากกว่า 5 แห่ง</Text>;
    }
    return hospital.map((item, index) => (
      <Text key={index} style={styles.text2} numberOfLines={1}>
        {" "}
        {item.name}
      </Text>
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <View style={styles.box}>
          <ImageBackground
            source={require("../../assets/bg.png")}
            style={styles.bg}
          >
            {/* Semi-transparent overlay */}
            <View
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.6)",
                ...StyleSheet.absoluteFillObject,
              }}
            />

            {/* If hospital is null show text */}
            {hospital.length === 0 && (
              <Text style={styles.text}>ไม่พบข้อมูลโรงพยาบาล</Text>
            )}
            {/* Render hospital */}
            {hospital.length != 0 && (
              <Text style={styles.text}>โรงพยาบาลที่ลงทะเบียน:</Text>
            )}
            <RenderHospital />
          </ImageBackground>
        </View>

        <View>
          {/* Manage Permissions */}
          <TouchableOpacity
            style={styles.box1}
            onPress={() => navigation.navigate("SiteReference")}
          >
            <Image
              source={require("../../assets/siteref.png")}
              style={{ width: 50, height: 50, marginLeft: 25 }}
            />
            <Text style={styles.text1} numberOfLines={1}>
              ลูกค้าของเรา
            </Text>
          </TouchableOpacity>
        </View>

        {/* Spliter Line */}
        <View
          style={{
            width: width,
            height: 1,
            backgroundColor: "gray",
            marginTop: 10,
          }}
        ></View>

        {role === "expert" && (
          <View>
            {/* Manage Permissions */}
            <TouchableOpacity
              style={styles.box1}
              onPress={() => navigation.navigate("Permissions")}
            >
              <Image
                source={require("../../assets/permission.png")}
                style={{ width: 50, height: 50, marginLeft: 25 }}
              />
              <Text style={styles.text1} numberOfLines={1}>
                จัดการสิทธิ์การเข้าถึง
              </Text>
            </TouchableOpacity>

            {/* Spliter Line */}
            <View
              style={{
                width: width,
                height: 1,
                backgroundColor: "gray",
                marginTop: 10,
              }}
            ></View>
          </View>
        )}

        {role === "admin" && (
          <View>
            {/* Manage Permissions */}
            <TouchableOpacity
              style={styles.box1}
              onPress={() => navigation.navigate("PermissionsAdmin")}
            >
              <Image
                source={require("../../assets/permission.png")}
                style={{ width: 50, height: 50, marginLeft: 25 }}
              />
              <Text style={styles.text1} numberOfLines={1}>
                จัดการสิทธิ์การเข้าถึง
              </Text>
            </TouchableOpacity>

            {/* Spliter Line */}
            <View
              style={{
                width: width,
                height: 1,
                backgroundColor: "gray",
                marginTop: 10,
              }}
            ></View>
          </View>
        )}

        {/* Privacy Policy */}
        <TouchableOpacity
          style={styles.box1}
          onPress={() => navigation.navigate("Privacy")}
        >
          <Image
            source={require("../../assets/privacy.png")}
            style={{ width: 50, height: 50, marginLeft: 25 }}
          />
          <Text style={styles.text1} numberOfLines={1}>
            นโยบายความเป็นส่วนตัว
          </Text>
        </TouchableOpacity>

        {/* Spliter Line */}
        <View
          style={{
            width: width,
            height: 1,
            backgroundColor: "gray",
            marginTop: 10,
          }}
        ></View>

        {/* Terms of Service */}
        <TouchableOpacity
          style={styles.box1}
          onPress={() => navigation.navigate("Terms")}
        >
          <Image
            source={require("../../assets/term.png")}
            style={{ width: 50, height: 50, marginLeft: 25 }}
          />
          <Text style={styles.text1} numberOfLines={1}>
            ข้อกำหนดและเงื่อนไขการให้บริการ
          </Text>
        </TouchableOpacity>

        {/* Spliter Line */}
        <View
          style={{
            width: width,
            height: 1,
            backgroundColor: "gray",
            marginTop: 10,
          }}
        ></View>

        {/* Setting */}
        <TouchableOpacity
          style={styles.box1}
          onPress={() => navigation.navigate("Settings1")}
        >
          <Image
            source={require("../../assets/settings.png")}
            style={{ width: 50, height: 50, marginLeft: 25 }}
          />
          <Text style={styles.text1} numberOfLines={1}>
            ตั้งค่า
          </Text>
        </TouchableOpacity>

        {/* Spliter Line */}
        <View
          style={{
            width: width,
            height: 1,
            backgroundColor: "gray",
            marginTop: 10,
          }}
        ></View>


        {/* Logout */}
        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
};

const width = Dimensions.get("window").width;
const statusBarHeight = Platform.OS === "android" ? StatusBar.currentHeight : 0;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#e3eeff",
  },
  box: {
    width: width,
    backgroundColor: "white",
  },
  bg: {
    width: width,
    height: 200,
    justifyContent: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    // alignItems: 'center',
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
    color: "black",
    marginBottom: 10,
  },
  logoutButton: {
    width: width - 50,
    height: 50,
    marginLeft: 25,
    borderWidth: 3,
    borderColor: "red",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
    marginTop: 20,
  },
  logoutText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red",
  },
  box1: {
    width: width,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  text1: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
  text2: {
    fontSize: 16,
    fontWeight: "bold",
    color: "black",
  },
});

export default SettingsScreen;

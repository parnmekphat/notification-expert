// Android: 617159815877-ecjmnj82j9k72dc76ie51lbj8vr2bl7n.apps.googleusercontent.com
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import LineLogin from "@xmartlabs/react-native-line";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import * as Keychain from "react-native-keychain";
import LinearGradient from "react-native-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const LoginScreen = () => {
  GoogleSignin.configure({
    webClientId:
      "617159815877-57e3jb3ho1l7paidcs46u3hveriiiddm.apps.googleusercontent.com",
  });

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);

  const navigation = useNavigation();

  // Check if user is already logged in
  const checkIfLoggedIn = async () => {
    try {
      const credentials = await Keychain.getGenericPassword();
      if (credentials) {
        console.log(
          "Credentials successfully loaded for user " + credentials["username"]
        );
        navigation.navigate("Tabs");
      } else {
        console.log("No credentials stored");
      }
    } catch (error) {
      console.log("Keychain couldn't be accessed!", error);
    }
  };

  useEffect(() => {
    // Configure Line login
    LineLogin.setup({ channelId: "2006885089" });

    // Check if user is already logged in
    checkIfLoggedIn();
  }, []);

  const onPressLineLogin = async () => {
    try {
      const result = await LineLogin.login({});
      console.log(result.userProfile.displayName);

      // Check if user cancelled login
      if (!result.userProfile.userId) return;

      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/line-login",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            lineUserId: result.userProfile.userId,
            lineDisplayName: result.userProfile.displayName,
          }),
        }
      );
      const data = await response.json();

      if (data.token) {
        // Save token to keychain
        await Keychain.setGenericPassword(data.token, data.token);
        // Fetch map data
        const mapResponse = await fetch(
          "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/hospitals",
          {
            method: "GET",
            headers: {
              Accept: "*/*",
              Authorization: `Bearer ${data.token}`,
            },
          }
        );
        const mapData = await mapResponse.json();
        console.log(mapData);
        if (mapData.message == "User is not mapped to any hospital") {
          navigation.navigate("Map");
        } else {
          navigation.navigate("Tabs");
        }
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "เกิดข้อผิดพลาดในการเข้าสู่ระบบด้วย Line");
      Alert.alert(
        "Error",
        error.message || "เกิดข้อผิดพลาดในการเข้าสู่ระบบด้วย Line"
      );
      console.log("Line login error:", error);
    }
  };

  const onPressLogin = async () => {
    // Login with email and password
    try {
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/login",
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: password,
          }),
        }
      );
      const data = await response.json();
      console.log(data);

      if (data.token) {
        // Save token to keychain
        await Keychain.setGenericPassword(data.token, data.token);
        navigation.navigate("Tabs");
      } else {
        Alert.alert("Error", "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      }
    } catch (error) {
      Alert.alert("Error", "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      console.error(error);
    }
  };

  return (
    <LinearGradient colors={["#ffffff", "#72c7f9"]} style={styles.container}>
      <View style={styles.innerContainer}>
        <Image source={require("../../assets/logo.png")} style={styles.logo} />

        {/* Email */}
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {/* Password */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            ...styles.input,
          }}
        >
          <TextInput
            style={{ flex: 1 }}
            placeholder="Password"
            secureTextEntry={secureText}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setSecureText(!secureText)}>
            <Ionicons
              name={secureText ? "eye-off" : "eye"}
              size={24}
              color="gray"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={onPressLogin}>
          <Text style={styles.buttonText}>เข้าสู่ระบบ</Text>
        </TouchableOpacity>

        {/* Register */}
        <TouchableOpacity
          style={styles.registerButton}
          onPress={() => navigation.navigate("Register")}
        >
          <Text style={styles.registerText}>สมัครสมาชิก</Text>
        </TouchableOpacity>

        {/* Seperator */}
        <View style={{ flexDirection: "row", marginVertical: 10 }}>
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: "#fff",
              marginHorizontal: 10,
            }}
          />
          <Text style={{ color: "#fff" }}>OR</Text>
          <View
            style={{
              flex: 1,
              height: 1,
              backgroundColor: "#fff",
              marginHorizontal: 10,
            }}
          />
        </View>

        {/* Line Login */}
        <TouchableOpacity
          style={styles.lineLoginButton}
          onPress={onPressLineLogin}
        >
          <Text style={styles.buttonText}>ล็อกอินด้วย Line</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e3eeff",
  },
  innerContainer: {
    width: "100%",
    padding: 20,
    alignItems: "center",
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
    resizeMode: "contain",
  },
  input: {
    width: "100%",
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#4894FE",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  lineLoginButton: {
    backgroundColor: "#00C300",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },
  googleLoginButton: {
    backgroundColor: "#DB4437",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },
  facebookLoginButton: {
    backgroundColor: "#3B5998",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
    marginTop: 10,
  },
  registerButton: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    width: "100%",
    // Blue theme but not same as Login Button
    backgroundColor: "#1FB9FC",
  },
  registerText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default LoginScreen;

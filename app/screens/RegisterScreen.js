import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from "react-native";
import * as Keychain from "react-native-keychain";
import { Ionicons } from "@expo/vector-icons";

const RegisterScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [secureText1, setSecureText1] = useState(true);
  const [secureText2, setSecureText2] = useState(true);
  const [hosId, setHosId] = useState("");

  const navigation = useNavigation();

  const handleRegister = async () => {
    // Validate input
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "กรุณากรอกอีเมลและรหัสผ่าน");
      return;
    }

    // Check if email and password are not empty
    if (password !== confirmPassword) {
      Alert.alert("Error", "รหัสผ่านไม่ตรงกัน");
      return;
    }

    // Check if password is at least 8 characters long
    if (password.length < 8) {
      Alert.alert("Error", "รหัสผ่านต้องมีความยาวอย่างน้อย 8 ตัวอักษร");
      return;
    }

    // Check if email is valid
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "กรุณากรอกอีเมลให้ถูกต้อง");
      return;
    }

    try {
      // Register user logic here
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
            hos_id: hosId,
          }),
        }
      );
      const data = await response.json();
      console.log(data.message);

      if (data.message == "User registered successfully") {
        Alert.alert("Success", "ลงทะเบียนสำเร็จ");
        // Login with email and password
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
        }
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "อีเมลนี้มีผู้ใช้งานแล้ว");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>สมัครสมาชิก</Text>
      {/* Email */}
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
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
          value={password}
          onChangeText={setPassword}
          secureTextEntry={secureText1}
        />
        <TouchableOpacity onPress={() => setSecureText1(!secureText1)}>
          <Ionicons
            name={secureText1 ? "eye-off" : "eye"}
            size={24}
            color="black"
          />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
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
          placeholder="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={secureText2}
        />
        <TouchableOpacity onPress={() => setSecureText2(!secureText2)}>
          <Ionicons
            name={secureText2 ? "eye-off" : "eye"}
            size={24}
            color="black"
          />
        </TouchableOpacity>
      </View>

      {/* Confirm Password */}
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
          placeholder="Hospital ID"
          value={hosId}
          onChangeText={setHosId}
          maxLength={5}
          keyboardType="numeric"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister}>
        <Text style={styles.buttonText}>สมัครสมาชิก</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 16,
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    marginBottom: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  button: {
    backgroundColor: "blue",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
});

export default RegisterScreen;

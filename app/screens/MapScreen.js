import React from "react";
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
} from "react-native";
import * as Keychain from "react-native-keychain";
import { useNavigation } from "@react-navigation/native";

const MapScreen = () => {
  const [hosId, setHosId] = React.useState("");
  const navigation = useNavigation();

  const handleRegister = async () => {
    try {
      // Check if hospital ID length is 5
      if (hosId.length !== 5) {
        Alert.alert("Error", "Hospital ID ต้องมีความยาว 5 ตัวอักษร");
        return;
      }

      console.log(hosId);
      const credentials = await Keychain.getGenericPassword();
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/register-hospital",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${credentials.password}`,
          },
          body: JSON.stringify({
            hos_id: hosId,
          }),
        }
      );
      const data = await response.json();
      console.log(data.message);
      navigation.navigate("Tabs");
    } catch (error) {
      Alert.alert("Error", error.message);
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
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

      {/* Confirm Button */}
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
  text: {
    fontSize: 18,
    fontWeight: "bold",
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
    backgroundColor: "#4894FE",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default MapScreen;

import React from "react";
import { View, Text, StyleSheet, Button, Platform, SafeAreaView, StatusBar } from "react-native";

const DetailsScreen = ({ route, navigation }) => {
  const { data } = route.params;

  return (
    <SafeAreaView style={{ flex: 1 }}>
    <View style={styles.container}>
      <Text style={styles.title}>{data.hospital}</Text>

      <View style={styles.infoContainer}>
        <Text style={styles.info}>📅 วันที่: {data.date}</Text>
        <Text style={styles.info}>⏰ เวลา: {data.time}</Text>
        <Text style={styles.info}>🛠 เครื่อง: {data.machine}</Text>
      </View>

      <Text style={styles.details}>📌 รายละเอียด:</Text>
      <Text style={styles.description}>{data.details}</Text>

      <Text style={[styles.status, { color: data.status ? "green" : "red" }]}>
        📌 สถานะ: {data.status ? "✅ แก้ไขแล้ว" : "❌ ยังไม่ได้แก้ไข"}
      </Text>

      <View style={styles.buttonContainer}>
        <Button title="🔙 Back" onPress={() => navigation.goBack()} color="#007BFF" />
        {/* <Button title="🚪 Logout" onPress={() => navigation.navigate("Login")} color="#FF3B30" /> */}
      </View>
    </View>
    </SafeAreaView>
  );
};

const statusBarHeight = Platform.OS === "android" ? StatusBar.currentHeight : 0;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F9F9",
    alignItems: "center",
  },
  title: {
    marginTop: 0,
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  infoContainer: {
    backgroundColor: "#FFF",
    padding: 15,
    width: "100%",
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  info: {
    fontSize: 16,
    marginVertical: 3,
  },
  details: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 5,
    color: "#555",
  },
  status: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    width: "100%",
  },
});

export default DetailsScreen;

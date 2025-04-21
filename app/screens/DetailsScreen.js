import React from "react";
import { View, Text, StyleSheet, ScrollView, Platform, SafeAreaView, StatusBar, TouchableOpacity, Dimensions } from "react-native";

const DetailsScreen = ({ route, navigation }) => {
  const { data } = route.params;

  const convertTimezone = (date) => {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Bangkok",
    };
    return new Date(date).toLocaleString("th-TH", options);
  };

  return (
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView>
          <View style={styles.container}>
            <Text style={styles.title} numberOfLines={1}>{data.name}</Text>

            <View style={styles.infoContainer}>
              <Text style={styles.info}>📅 วันที่: {convertTimezone(data.created_at).substring(0, 10)}</Text>
              <Text style={styles.info}>⏰ เวลา: {convertTimezone(data.created_at).substring(11)}</Text>
              <Text style={styles.info}>🛠 เครื่อง: {data.machine_id}</Text>
            </View>

            <Text style={styles.details}>📌 รายละเอียด:</Text>
            <Text style={styles.description}>{data.details}</Text>

            <Text style={[styles.status, { color: data.fix_status ? "green" : "red" }]}>
              📌 สถานะ: {data.fix_status ? "✅ แก้ไขแล้ว" : "❌ ยังไม่ได้แก้ไข"}
            </Text>

            
          </View>
        </ScrollView>
        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ width: "35%" }}>
            <View style={{ backgroundColor: "#4894FE", padding: 10, borderRadius: 5 }}>
              <Text style={{ color: "#FFF", textAlign: "center" }}>🔙 กลับ</Text>
            </View>
          </TouchableOpacity>
        </View>
    </SafeAreaView>
  );
};

const statusBarHeight = Platform.OS === "android" ? StatusBar.currentHeight : 0;
const windowHeight = Dimensions.get("window").height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F9F9F9",
    alignItems: "center",
    // marginTop: statusBarHeight,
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
    padding: 20
  },
});

export default DetailsScreen;

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  StatusBar
} from "react-native";
import {
  Ionicons,
  FontAwesome5,
  MaterialIcons,
} from "@expo/vector-icons";
import RenderHTML from 'react-native-render-html';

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
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FAFAFA" }}>
      <StatusBar backgroundColor="#FAFAFA" barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.container}>
          <Text style={styles.title} numberOfLines={1}>
            {data.name}
          </Text>

          <View style={styles.card}>
            <InfoRow
              icon={<Ionicons name="calendar-outline" size={20} style={styles.icon} />}
              label={`วันที่: ${convertTimezone(data.created_at).substring(0, 10)}`}
            />
            <InfoRow
              icon={<Ionicons name="time-outline" size={20} style={styles.icon} />}
              label={`เวลา: ${convertTimezone(data.created_at).substring(11)}`}
            />
            <InfoRow
              icon={<FontAwesome5 name="tools" size={18} style={styles.icon} />}
              label={`เครื่อง: ${data.machine_id}`}
            />
          </View>

          <View style={styles.card}>
            <InfoRow
              icon={<MaterialIcons name="description" size={20} style={styles.icon} />}
              label="รายละเอียด:"
              labelStyle={styles.subTitle}
            />
            <RenderHTML
              contentWidth={Dimensions.get('window').width - 40}
              source={{ html: `<div>${data.details || ""}</div>` }}
              baseStyle={styles.description}
            />
          </View>

          <View style={styles.card}>
            <InfoRow
              icon={
                <Ionicons
                  name={data.fix_status ? "checkmark-circle" : "close-circle"}
                  size={22}
                  color={data.fix_status ? "#4CAF50" : "#F44336"}
                  style={styles.icon}
                />
              }
              label={`สถานะ: ${data.fix_status ? "แก้ไขแล้ว" : "ยังไม่ได้แก้ไข"}`}
              labelStyle={{
                fontSize: 16,
                fontWeight: "bold",
                color: data.fix_status ? "#4CAF50" : "#F44336",
              }}
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.button}>
          <Ionicons name="arrow-back" size={16} color="#FFF" />
          <Text style={styles.buttonText}> กลับ</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const InfoRow = ({ icon, label, labelStyle }) => (
  <View style={styles.row}>
    {icon}
    <Text style={[styles.info, labelStyle]}>{label}</Text>
  </View>
);

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 100,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 15,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 6,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },
  icon: {
    marginRight: 10,
    color: "#666",
  },
  info: {
    fontSize: 16,
    color: "#333",
    flexShrink: 1,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },
  description: {
    fontSize: 16,
    marginTop: 5,
    color: "#555",
    lineHeight: 22,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    padding: 15,
    backgroundColor: "#FFF",
    borderTopWidth: 1,
    borderTopColor: "#DDD",
    flexDirection: "row",
    justifyContent: "center",
  },
  button: {
    backgroundColor: "#4894FE",
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 25,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default DetailsScreen;

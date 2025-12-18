import React, { useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  RefreshControl,
  Dimensions,
  FlatList,
  StatusBar,
} from "react-native";
import * as Keychain from "react-native-keychain";
import { MaterialIcons } from "@expo/vector-icons"; // ✅ เพิ่ม icon ที่ต้องการ

const DevicesScreen = () => {
  const [refreshing, setRefreshing] = React.useState(false);
  const [data, setData] = React.useState([]);
  const [total, setTotal] = React.useState(0);
  const [normal, setNormal] = React.useState(0);
  const [abnormal, setAbnormal] = React.useState(0);

  const onRefresh = React.useCallback(() => {
    const fetchDevices = async () => {
      const credentials = await Keychain.getGenericPassword();
      console.log("Fetching devices");
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/devices",
        {
          method: "GET",
          headers: {
            Accept: "*/*",
            Authorization: `Bearer ${credentials["password"]}`,
          },
        }
      );
      const data = await response.json();
      setData(data);

      let total = 0;
      let normal = 0;
      let abnormal = 0;
      data.forEach((item) => {
        total++;
        if (item.logType === "OPEN") normal++;
        else abnormal++;
      });
      console.log(`Total: ${total}, Normal: ${normal}, Abnormal: ${abnormal}`);
      setTotal(total);
      setNormal(normal);
      setAbnormal(abnormal);
    };

    const fetchDataSources = async () => {
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/images",
        {
          method: "GET",
          headers: { Accept: "*/*" },
        }
      );
      const data = await response.json();
      setSlideImages(data);
      console.log(data);
    };

    setRefreshing(true);
    fetchDevices();
    setRefreshing(false);
    fetchDataSources();
  }, []);

  useEffect(() => {
    const getCredentials = async () => {
      const credentials = await Keychain.getGenericPassword();
      console.log(credentials["username"]);
    };

    const fetchDevices = async () => {
      const credentials = await Keychain.getGenericPassword();
      console.log("Fetching devices");
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/devices",
        {
          method: "GET",
          headers: {
            Accept: "*/*",
            Authorization: `Bearer ${credentials["password"]}`,
          },
        }
      );
      const data = await response.json();
      setData(data);

      let total = 0;
      let normal = 0;
      let abnormal = 0;
      data.forEach((item) => {
        total++;
        if (item.logType ===  "OPEN") normal++;
        else abnormal++;
      });
      console.log(`Total: ${total}, Normal: ${normal}, Abnormal: ${abnormal}`);
      setTotal(total);
      setNormal(normal);
      setAbnormal(abnormal);
    };

    const fetchDataSources = async () => {
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/images",
        {
          method: "GET",
          headers: { Accept: "*/*" },
        }
      );
      const data = await response.json();
      setSlideImages(data);
      console.log(data);
    };

    getCredentials();
    fetchDevices();
    fetchDataSources();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {data.length === 0 && (
          <Text
            style={[
              styles.noDevices,
              {
                marginTop:
                  (windowHeight - ((windowWidth - 20) * 9) / 16 - 70 - 200) / 2,
              },
            ]}
          >
            ไม่พบข้อมูลเครื่อง
          </Text>
        )}

        {data.length > 0 && (
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              padding: 10,
            }}
          >
            <View style={{ flex: 1, alignItems: "center" }}>
              <Text style={{ fontSize: 20 }}>{total}</Text>
              <Text>เครื่องทั้งหมด</Text>
            </View>
            <View style={{ flex: 1, alignItems: "center" }}>
              <Text style={{ fontSize: 20 }}>{normal}</Text>
              <Text>เครื่องปกติ</Text>
            </View>
            <View style={{ flex: 1, alignItems: "center" }}>
              <Text style={{ fontSize: 20 }}>{abnormal}</Text>
              <Text>เครื่องปิดใช้งาน</Text>
            </View>
          </View>
        )}

        <FlatList
          data={data}
          keyExtractor={(item) => item.machine_id}
          numColumns={1}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>
                  เครื่อง {item.machine_id}
                </Text>
                <Text style={styles.title} numberOfLines={1}>
                  {item.device_name || "ไม่แสดงชื่อเครื่อง"}
                </Text>
                <Text style={styles.subtitle} numberOfLines={1}>
                  {item.name || "ไม่แสดงชื่อโรงพยาบาล"}
                </Text>
                <Text style={styles.subtitle} numberOfLines={1}>
                สถานะ:{" "} {item.logType === "OPEN" ? "ปกติ": item.logType === "Error" ? "ตรวจพบ Error กรุณาติดต่อ" : "ปิดใช้งาน"}
                </Text>
              </View>
              <MaterialIcons
                name={ item.logType === "OPEN" ? "check-circle" : item.logType === "Error" ? "warning": "cancel"}
                size={28} 
                color={ item.logType === "OPEN" ? "green" : item.logType === "Error" ? "gold" : "red"}
              />
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const windowHeight = Dimensions.get("window").height;
const windowWidth = Dimensions.get("window").width;

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#e3eeff",
  },
  noDevices: {
    textAlign: "center",
    fontSize: 16,
    color: "gray",
    marginTop: 20,
  },
  card: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    margin: 5,
    backgroundColor: "#fff",
    borderRadius: 10,
    shadowColor: "#428df5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
    borderColor: "#428df5",
    borderWidth: 2,
  },
  content: {
    flex: 1,
    marginRight: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "left",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    textAlign: "left",
  },
};

export default DevicesScreen;

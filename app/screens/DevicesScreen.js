import React, { useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  RefreshControl,
  Dimensions,
  FlatList,
} from "react-native";
import * as Keychain from "react-native-keychain";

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

      // Count devices
      let total = 0;
      let normal = 0;
      let abnormal = 0;
      data.forEach((item) => {
        total++;
        if (item.status === 1) normal++;
        else abnormal++;
      });
      console.log(`Total: ${total}, Normal: ${normal}, Abnormal: ${abnormal}`);
      // Set Data
      setTotal(total);
      setNormal(normal);
      setAbnormal(abnormal);
    };
    const fetchDataSources = async () => {
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/images",
        {
          method: "GET",
          headers: {
            Accept: "*/*",
          },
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
    // Get keychain
    const getCredentials = async () => {
      const credentials = await Keychain.getGenericPassword();
      console.log(credentials["username"]);
    };

    // Fetch devices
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

      // Count devices
      let total = 0;
      let normal = 0;
      let abnormal = 0;
      data.forEach((item) => {
        total++;
        if (item.status === 1) normal++;
        else abnormal++;
      });
      console.log(`Total: ${total}, Normal: ${normal}, Abnormal: ${abnormal}`);
      // Set Data
      setTotal(total);
      setNormal(normal);
      setAbnormal(abnormal);
    };
    const fetchDataSources = async () => {
      const response = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/images",
        {
          method: "GET",
          headers: {
            Accept: "*/*",
          },
        }
      );
      const data = await response.json();
      setSlideImages(data);
      console.log(data);
    };

    // Call functions
    getCredentials();
    fetchDevices();
    fetchDataSources();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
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

        {/* Small Dashboard */}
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
          // key={"flatlist-2"}
          renderItem={({ item }) => (
            <View style={styles.card}>
              {/* <Image source={{ uri: item.image }} style={styles.image} /> */}
              <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>
                  เครื่อง {item.machine_id}
                </Text>
                <Text style={styles.title} numberOfLines={1}>
                  {item.device_name ? item.device_name : "ไม่แสดงชื่อเครื่อง"}
                </Text>
                <Text style={styles.subtitle} numberOfLines={1}>
                  {item.name ? item.name : "ไม่แสดงชื่อโรงพยาบาล"}
                </Text>
                <Text style={styles.subtitle} numberOfLines={1}>
                  สถานะ: {item.status ? "ปกติ" : "ปิดใช้งาน"}
                </Text>
              </View>
              {item.status === 1 ? (
                <Text style={{ color: "green" }}>✔️</Text>
              ) : (
                <Text style={{ color: "red" }}>❌</Text>
              )}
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
    flexDirection: "column",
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
    alignItems: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    textAlign: "center",
  },
};

export default DevicesScreen;

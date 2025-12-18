import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Alert,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  Image,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Linking,
  BackHandler,
  Platform,
  ImageBackground,
} from "react-native";
import Slideshow from "react-native-image-slider-show";
import * as Keychain from "react-native-keychain";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
const cardWidth = (windowWidth - 32) / 2; // 16 + 16 padding + 16 gap

const HomeScreen = ({ navigation }) => {
  const [selectedItems, setSelectedItems] = useState({});
  const [expoPushToken, setExpoPushToken] = useState(null);

  useEffect(() => {
    registerForPushNotificationsAsync().then((token) => {
      setExpoPushToken(token);
      console.log("Expo Push Token:", token);
      if (token) sendPushTokenToBackend(token); // ส่ง token ไปเก็บที่ backend
    });

    const notificationListener = Notifications.addNotificationReceivedListener(
      (notification) => {
        console.log("📩 Notification Received:", notification);
        Alert.alert(
          notification.request.content.title,
          notification.request.content.body
        );
      }
    );

    return () => {
      Notifications.removeNotificationSubscription(notificationListener);
    };
  }, []);

  const [refreshing, setRefreshing] = React.useState(false);
  const [data, setData] = useState([]);
  const [notifications, setNotifications] = useState(0);
  const [total, setTotal] = useState(0);
  const [normal, setNormal] = useState(0);
  const [abnormal, setAbnormal] = useState(0);
  const [slideImages, setSlideImages] = useState([]);
  const [slideImages2, setSlideImages2] = useState([]);
  const [role, setRole] = useState('user'); // Default role is 'user'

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
        if (item.logType ===  "OPEN") normal++;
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

      const response2 = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/images-2",
        {
          method: "GET",
          headers: {
            Accept: "*/*",
          },
        }
      );
      const data2 = await response2.json();
      setSlideImages2(data2);
      console.log(data2);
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
        if (item.logType ===  "OPEN" ) normal++;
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

      const response2 = await fetch(
        "https://smarteasyopd.com/ExpertMobileApp/api/v1/users/images-2",
        {
          method: "GET",
          headers: {
            Accept: "*/*",
          },
        }
      );
      const data2 = await response2.json();
      setSlideImages2(data2);
      console.log(data2);
    };

    const fetchRole = async () => {
      const credentials = await Keychain.getGenericPassword();
      console.log("Fetching role");
      // Extract role from JWT token
      const token = credentials["password"];
      const payload = token.split(".")[1];
      const decodedPayload = JSON.parse(atob(payload));
      console.log("Decoded Payload:", decodedPayload);
      setRole(decodedPayload.user.role); // Set role
      console.log("Role:", decodedPayload.user.role);
    };

    // Call functions
    fetchRole();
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
        <View style={{ padding: 0 }}>
          <Slideshow
            height={((windowWidth - 20) * 9) / 16}
            dataSource={slideImages}
          />

          {/* <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              paddingTop: 10,
            }}
          > */}

          <View style={styles.container1}>
            {/* Row 1 */}
            <View style={[styles.row, { marginBottom: 10 }]}>
              <TouchableOpacity
                style={[styles.card, { width: cardWidth }]}
                onPress={() => navigation.navigate("Brochure")}
              >
                <ImageBackground
                  source={require("../../assets/circle.png")}
                  style={styles.icon}
                >
                  <Image
                    source={require("../../assets/brochure.png")}
                    style={styles.icon}
                  />
                </ImageBackground>
                <Text style={styles.text1}>Brochure</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.card, { width: cardWidth }]}
                onPress={() =>
                  Linking.openURL("https://www.facebook.com/SmartEasyOPD")
                }
              >
                <Image
                  source={require("../../assets/facebook.png")}
                  style={styles.icon}
                />
                <Text style={styles.text1}>Facebook</Text>
              </TouchableOpacity>
            </View>

            {/* Row 2 */}
            <View style={[styles.row, { marginBottom: 10 }]}>
              <TouchableOpacity
                style={[styles.card, { width: cardWidth }]}
                onPress={() =>
                  Linking.openURL("https://line.me/ti/p/ctcQuNxlpj#~")
                }
              >
                <Image
                  source={require("../../assets/LINE_logo.png")}
                  style={styles.icon}
                />
                <Text style={styles.text1}>Line</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.card, { width: cardWidth }]}
                onPress={() => Linking.openURL("https://expertsmarthealth.com")}
              >
                <ImageBackground
                  source={require("../../assets/circle.png")}
                  style={styles.icon}
                >
                  <Image
                    source={require("../../assets/globe4.png")}
                    style={styles.icon}
                  />
                </ImageBackground>
                <Text style={styles.text1}>Website</Text>
              </TouchableOpacity>
            </View>

            {/* Row 3 */}
            <View style={styles.row}>
              <TouchableOpacity
                style={[styles.card, { width: cardWidth }]}
                onPress={() =>
                  navigation.navigate("SiteReference")
                }
              >
                <Image
                  source={require("../../assets/siteref.png")}
                  style={styles.icon}
                />
                <Text style={styles.text1}>ลูกค้าของเรา</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.card, { width: cardWidth }]}
                onPress={() =>{
                  if (role === "expert") {
                    navigation.navigate("ExpertService")
                  } else {
                    navigation.navigate("ServiceSummary")
                  }
                }
                }
              >
                <Image
                  source={require("../../assets/service.png")}
                  style={styles.icon}
                />
                <Text style={styles.text1}>แจ้งซ่อม</Text>
              </TouchableOpacity>
            </View>

            
            {/* TouchableOpacity to see brochure */}
            {/* <TouchableOpacity
              style={{
                // backgroundColor: "#4894FE",
                padding: 10,
                borderRadius: 10,
                // marginLeft: 10,
                alignItems: "center",
                height: 100,
                justifyContent: "center",
                flex: 1,
              }}
              onPress={() => navigation.navigate("Brochure")}
            >
              <ImageBackground
                source={require("../../assets/circle.png")}
                style={{ height: 50, width: 50 }}
              >
                <Image
                  source={require("../../assets/brochure.png")}
                  style={{ height: 50, width: 50 }}
                />
              </ImageBackground>
              <Text
                style={{ color: "#000", textAlign: "center" }}
                numberOfLines={2}
              >
                Expert{"\n"}Brochure
              </Text>
            </TouchableOpacity> */}

            {/* Facebook */}
            {/* <TouchableOpacity
              style={{
                // backgroundColor: "#0e53c8",
                padding: 10,
                borderRadius: 10,
                flex: 1,
                alignItems: "center",
                marginLeft: 10,
                height: 100,
                justifyContent: "center",
              }}
              onPress={() =>
                Linking.openURL("https://www.facebook.com/SmartEasyOPD")
              }
            >
              <Image
                source={require("../../assets/facebook.png")}
                style={{ height: 50, width: 50 }}
              />
              <Text
                style={{ color: "#000", textAlign: "center" }}
                numberOfLines={2}
              >
                Expert{"\n"}Facebook
              </Text>
            </TouchableOpacity> */}

            {/* Line */}
            {/* <TouchableOpacity
              style={{
                // backgroundColor: "#00c300",
                padding: 10,
                borderRadius: 10,
                flex: 1,
                alignItems: "center",
                marginHorizontal: 10,
                height: 100,
                justifyContent: "center",
              }}
              onPress={() =>
                Linking.openURL("https://line.me/ti/p/ctcQuNxlpj#~")
              }
            >
              <Image
                source={require("../../assets/LINE_logo.png")}
                style={{ height: 50, width: 50 }}
              />
              <Text
                style={{ color: "#000", textAlign: "center" }}
                numberOfLines={2}
              >
                Expert{"\n"}Line
              </Text>
            </TouchableOpacity> */}

            {/* Website */}
            {/* <TouchableOpacity
              style={{
                // backgroundColor: "#4894FE",
                padding: 10,
                borderRadius: 10,
                flex: 1,
                alignItems: "center",
                // marginHorizontal: 10,
                height: 100,
                justifyContent: "center",
              }}
              onPress={() => Linking.openURL("https://expertsmarthealth.com")}
            >
              <ImageBackground
                source={require("../../assets/circle.png")}
                style={{
                  height: 50,
                  width: 50,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {/* White Background */}
            {/* <ImageBackground
                  source={require("../../assets/circle.png")}
                  style={{
                    height: 30,
                    width: 30,
                    color: "#fff",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Image
                    source={require("../../assets/globe4.png")}
                    style={{ height: 50, width: 50 }}
                  />
                </ImageBackground>
              </ImageBackground>
              <Text
                style={{ color: "#000", textAlign: "center" }}
                numberOfLines={2}
              >
                Expert{"\n"}Website
              </Text>
            </TouchableOpacity>*/}
          </View>

          <ImageBackground
            source={require("../../assets/hospital.png")} // Replace with your actual image URL
            style={styles.container1}
            imageStyle={styles.imageStyle}
          >
            <View style={styles.overlay}>
              <Text style={styles.title1}>
                ยินดีต้อนรับสู่ Expert Technology Development
              </Text>
              <Text style={styles.description}>
                เรายินดีต้อนรับคุณสู่แพลตฟอร์มของเรา
                ที่ซึ่งนวัตกรรมและเทคโนโลยีมาบรรจบกับความคิดสร้างสรรค์
                เพื่อพัฒนาโซลูชันที่ตอบโจทย์ธุรกิจของคุณ
              </Text>
              {/* <TouchableOpacity style={styles.button}>
                <Text style={styles.buttonText}>All elements →</Text>
              </TouchableOpacity> */}
            </View>
          </ImageBackground>
          <View style={styles.overlay1}>
            <Slideshow
              height={(windowWidth * 2480) / 1719}
              dataSource={slideImages2}
              style={{ marginTop: 10 }}
            />
          </View>

          <View style={styles.allForNow}>
            <Text style={styles.allForNowText}>That's all for now</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// ขอสิทธิ์แจ้งเตือนและรับ Expo Push Token
async function registerForPushNotificationsAsync() {
  if (!Device.isDevice) {
    Alert.alert("Must use physical device for Push Notifications");
    return;
  }

  const { logType: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { logType } = await Notifications.requestPermissionsAsync();
    finalStatus = logType;
  }

  if (finalStatus !== "granted") {
    Alert.alert("Permission not granted for push notifications");
    return;
  }

  const token = (await Notifications.getExpoPushTokenAsync()).data;
  return token;
}

// ส่ง Push Token ไปเก็บที่ Backend
async function sendPushTokenToBackend(token) {
  var credentials;
  try {
    credentials = await Keychain.getGenericPassword();
    console.log("Sending push token to backend");
  } catch (error) {
    console.error("Error sending push token:", error);
  }
  try {
    const response = await fetch(
      "https://smarteasyopd.com/ExpertMobileApp/api/v1/records/register-push-token",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${credentials["password"]}`,
        },
        body: JSON.stringify({ pushToken: token, deviceType: Platform.OS }),
      }
    );

    const data = await response.json();
    console.log("Backend Response:", data);
  } catch (error) {
    console.error("Error sending push token:", error);
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e3eeff",
  },
  container1: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    alignItems: "center",
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 5,
    marginBottom: 10,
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
  noDevices: {
    textAlign: "center",
    fontSize: 16,
    color: "gray",
    marginTop: 20,
  },
  newsBox: {
    padding: 10,
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 10,
    shadowColor: "#428df5",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  container1: {
    width: windowWidth - 20,
    borderRadius: 10,
    overflow: "hidden",
    alignSelf: "center",
    marginVertical: 10,
  },
  imageStyle: {
    borderRadius: 10,
  },
  overlay: {
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  title1: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 15,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#4894FE",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: "flex-start",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  overlay1: {
    marginTop: 10,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  allForNow: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },
  allForNowText: {
    fontSize: 16,
    color: "gray",
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 10,
    resizeMode: "contain",
  },
  text1: {
    fontSize: 14,
    textAlign: "center",
    color: "#333",
  },
});

export default HomeScreen;

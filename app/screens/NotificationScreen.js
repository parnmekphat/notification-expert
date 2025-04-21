import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity, RefreshControl, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { Checkbox } from "react-native-paper";
import * as Keychain from "react-native-keychain";

// const initialNotifications = [
//     { id: "1", hospital: "รพ. ABC", date: "1/1/2025", time: "18:00 น.", machine: "เครื่อง A-123", details: "อุปกรณ์มีปัญหา", status: false },
//     { id: "2", hospital: "รพ. XYZ", date: "2/1/2025", time: "14:30 น.", machine: "เครื่อง B-456", details: "ต้องการบำรุงรักษา", status: true },
//     { id: "3", hospital: "รพ. 123", date: "3/1/2025", time: "10:00 น.", machine: "เครื่อง C-789", details: "แจ้งเตือนการใช้งาน", status: false },
//     { id: "4", hospital: "รพ. DEF", date: "4/1/2025", time: "09:15 น.", machine: "เครื่อง D-101", details: "อัพเดทซอฟต์แวร์", status: true },
//     { id: "5", hospital: "รพ. ABC", date: "1/1/2025", time: "18:00 น.", machine: "เครื่อง A-123", details: "อุปกรณ์มีปัญหา", status: false },
//     { id: "6", hospital: "รพ. XYZ", date: "2/1/2025", time: "14:30 น.", machine: "เครื่อง B-456", details: "ต้องการบำรุงรักษา", status: true },
//     { id: "7", hospital: "รพ. 123", date: "3/1/2025", time: "10:00 น.", machine: "เครื่อง C-789", details: "แจ้งเตือนการใช้งาน", status: false },
//     { id: "8", hospital: "รพ. DEF", date: "4/1/2025", time: "09:15 น.", machine: "เครื่อง D-101", details: "อัพเดทซอฟต์แวร์", status: true },
//   ];

const NotificationScreen = ({ navigation }) => {
    const [notifications, setNotifications] = useState([]);
    
      const toggleStatus = async (id) => {
        console.log(id);
        // Find Index of the notification
        for (let i = 0; i < notifications.length; i++) {
          if (notifications[i].noti_id === id) {
            var index = i;
            break;
          }
        }
        console.log(index);
        const response = await fetch(`https://smarteasyopd.com/ExpertMobileApp/api/v1/notifications/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fixStatus: notifications[index].fix_status ? 0 : 1 }),
        });
        const data = await response.json();
        console.log(data);

        const fetchData = async () => {
          const credentials = await Keychain.getGenericPassword();
          const response = await fetch("https://smarteasyopd.com/ExpertMobileApp/api/v1/notifications/all", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              accept: "*/*",
              Authorization: `Bearer ${credentials.password}`,
            },
          });
          const data = await response.json();
          console.log(data);
          setNotifications(data);
        };
        fetchData();
      };
    
    const [refreshing, setRefreshing] = React.useState(false);
    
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

      const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        const fetchData = async () => {
          const credentials = await Keychain.getGenericPassword();
          const response = await fetch("https://smarteasyopd.com/ExpertMobileApp/api/v1/notifications/all", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              accept: "*/*",
              Authorization: `Bearer ${credentials.password}`,
            },
          });
          const data = await response.json();
          console.log(data);
          setNotifications(data);
        };
        fetchData();
        setRefreshing(false);
      }, []);

      // [{"created_at": "2024-02-15T03:30:00.000Z", "details": "พบปัญหาเครื่องเอกซเรย์ขัดข้อง", "device_name": "X-Ray Machine", "fix_status": 0, "hos_id": "000001", "machine_id": "M001", "name": "(TEST) รพ.กรุงเทพระยอง", "noti_id": 1}, {"created_at": "2024-02-15T05:45:00.000Z", "details": "เครื่อง MRI ต้องการบำรุงรักษา", "     "device_name": "MRI Scanner", "fix_status": 1, "hos_id": "00002", "machine_id": "M002", "name": "(TEST) รพ.มหาราชนครเชียงใหม่", "noti_id": 2}]

      useEffect(() => {
        const fetchData = async () => {
          const credentials = await Keychain.getGenericPassword();
          const response = await fetch("https://smarteasyopd.com/ExpertMobileApp/api/v1/notifications/all", {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              accept: "*/*",
              Authorization: `Bearer ${credentials.password}`,
            },
          });
          const data = await response.json();
          console.log(data);
          setNotifications(data);
        };
        fetchData();
      }, []);

      const renderItem = ({ item }) => (
        <View style={styles.card}>
          <Checkbox.Android
            status={item.fix_status ? "checked" : "unchecked"}
            onPress={() => toggleStatus(item.noti_id)}
            color="#007BFF"
          />
          <TouchableOpacity 
            style={styles.content} 
            onPress={() => navigation.navigate("Details", { data: item })}
          >
            <Text style={styles.title}>{item.name}</Text>
            <Text style={styles.subtitle}>{`${convertTimezone(item.created_at).substring(0, 10)} เวลา ${convertTimezone(item.created_at).substring(11)}`}</Text>
            <Text style={styles.details}>เครื่อง {item.machine_id}</Text>
          </TouchableOpacity>
        </View>
      );
      
    return (
        <SafeAreaView style={styles.container}>
            {notifications.length === 0 && <Text style={styles.noNotifications}>ไม่มีการแจ้งเตือน</Text>}
            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
              <View style={{ padding: 20 }}>
                <FlatList
                    data={notifications}
                    keyExtractor={(item) => item.noti_id}
                    renderItem={renderItem}
                    scrollEnabled={false}
                />
              </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#e3eeff",
    },
    header: {
        fontSize: 22,
        fontWeight: "bold",
        marginBottom: 15,
    },
    noNotifications: {
        textAlign: "center",
        fontSize: 16,
        color: "gray",
    },
    notificationItem: {
        padding: 15,
        borderBottomWidth: 1,
        borderBottomColor: "#ddd",
        backgroundColor: "#fff",
    },
    notificationText: {
        fontSize: 16,
    },
    read: {
        backgroundColor: "#f9f9f9",
    },
    card: {
        flexDirection: "row",
        alignItems: "center",
        padding: 15,
        marginVertical: 5,
        backgroundColor: "#fff",
        borderRadius: 10,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
    },
    subtitle: {
        fontSize: 14,
        color: "gray",
    },
    details: {
        fontSize: 12,
        color: "#555",
    },
    noNotifications: {
        textAlign: "center",
        fontSize: 16,
        color: "gray",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
    }
});

export default NotificationScreen;

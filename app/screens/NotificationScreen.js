import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, RefreshControl, StyleSheet, SafeAreaView, ScrollView } from "react-native";
import { Checkbox } from "react-native-paper";

const initialNotifications = [
    { id: "1", hospital: "รพ. ABC", date: "1/1/2025", time: "18:00 น.", machine: "เครื่อง A-123", details: "อุปกรณ์มีปัญหา", status: false },
    { id: "2", hospital: "รพ. XYZ", date: "2/1/2025", time: "14:30 น.", machine: "เครื่อง B-456", details: "ต้องการบำรุงรักษา", status: true },
    { id: "3", hospital: "รพ. 123", date: "3/1/2025", time: "10:00 น.", machine: "เครื่อง C-789", details: "แจ้งเตือนการใช้งาน", status: false },
    { id: "4", hospital: "รพ. DEF", date: "4/1/2025", time: "09:15 น.", machine: "เครื่อง D-101", details: "อัพเดทซอฟต์แวร์", status: true },
    { id: "5", hospital: "รพ. ABC", date: "1/1/2025", time: "18:00 น.", machine: "เครื่อง A-123", details: "อุปกรณ์มีปัญหา", status: false },
    { id: "6", hospital: "รพ. XYZ", date: "2/1/2025", time: "14:30 น.", machine: "เครื่อง B-456", details: "ต้องการบำรุงรักษา", status: true },
    { id: "7", hospital: "รพ. 123", date: "3/1/2025", time: "10:00 น.", machine: "เครื่อง C-789", details: "แจ้งเตือนการใช้งาน", status: false },
    { id: "8", hospital: "รพ. DEF", date: "4/1/2025", time: "09:15 น.", machine: "เครื่อง D-101", details: "อัพเดทซอฟต์แวร์", status: true },
  ];

const NotificationScreen = ({ navigation }) => {
    const [notifications, setNotifications] = useState(initialNotifications);
    
      const toggleStatus = (id) => {
        setNotifications((prevNotifications) =>
          prevNotifications.map((item) =>
            item.id === id ? { ...item, status: !item.status } : item
          )
        );
      };
    
    const [refreshing, setRefreshing] = React.useState(false);
    
      const onRefresh = React.useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
          setRefreshing(false);
        }, 2000);
      }, []);

      const renderItem = ({ item }) => (
        <View style={styles.card}>
          <Checkbox.Android
            status={item.status ? "checked" : "unchecked"}
            onPress={() => toggleStatus(item.id)}
            color="#007BFF"
          />
          <TouchableOpacity 
            style={styles.content} 
            onPress={() => navigation.navigate("Details", { data: item })}
          >
            <Text style={styles.title}>{item.hospital}</Text>
            <Text style={styles.subtitle}>{`${item.date} เวลา ${item.time}`}</Text>
            <Text style={styles.details}>{item.machine}</Text>
          </TouchableOpacity>
        </View>
      );
      
    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
            >
              <View style={{ padding: 20 }}>
                <FlatList
                    data={notifications}
                    keyExtractor={(item) => item.id}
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

});

export default NotificationScreen;

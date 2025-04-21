import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from "react-native";

const NotificationScreen = () => {
  const [notifications, setNotifications] = useState([
    { id: "1", message: "New message from John", read: false },
    { id: "2", message: "Your order has been shipped", read: false },
    { id: "3", message: "Test", read: false },
  ]);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {notifications.length === 0 ? (
        <Text style={styles.noNotifications}>No new notifications</Text>
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.notificationItem, item.read && styles.read]}
              onPress={() => markAsRead(item.id)}
            >
              <Text style={styles.notificationText}>{item.message}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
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
    backgroundColor: "#f9f9f9",
    borderRadius: 5,
    marginBottom: 10,
  },
  read: {
    backgroundColor: "#e0e0e0",
  },
  notificationText: {
    fontSize: 16,
  },
});

export default NotificationScreen;

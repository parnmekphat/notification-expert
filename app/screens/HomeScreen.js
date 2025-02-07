import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, RefreshControl, TouchableOpacity, Image, SafeAreaView, ScrollView } from "react-native";
import { Checkbox } from "react-native-paper";
import Slideshow from 'react-native-image-slider-show';

const HomeScreen = ({ navigation }) => {
  const [selectedItems, setSelectedItems] = useState({});

  const toggleSelection = (id) => {
    setSelectedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const [refreshing, setRefreshing] = React.useState(false);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const data = [
    { id: "1", name: "เครื่อง A-123", status: "ปกติ", image: "https://www.taylorusa.com/cdn/shop/products/74104102-1_6f89c875-3191-485b-8f97-0c4152cee07e.jpg?v=1607387682&width=2048" },
    { id: "2", name: "เครื่อง B-345", status: "ผิดพลาด", image: "https://5.imimg.com/data5/SELLER/Default/2024/3/401404045/FQ/DO/OY/1235538/x-ray-machine.png" },
    { id: "3", name: "เครื่อง C-567", status: "ผิดพลาด", image: "https://m.media-amazon.com/images/I/71-qOprKrIL.jpg" },
    { id: "4", name: "เครื่อง D-789", status: "ปกติ", image: "https://www.taylorusa.com/cdn/shop/products/74104102-1_6f89c875-3191-485b-8f97-0c4152cee07e.jpg?v=1607387682&width=2048s" },
    { id: "5", name: "เครื่อง D-789", status: "ปกติ", image: "https://www.taylorusa.com/cdn/shop/products/74104102-1_6f89c875-3191-485b-8f97-0c4152cee07e.jpg?v=1607387682&width=2048s" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={{ padding: 10 }}>
          <Slideshow 
            dataSource={[
              { url:'https://i.ytimg.com/vi/DbHCbwne9vw/sddefault.jpg' },
              { url:'https://i.ytimg.com/vi/FexkMLK9SiU/sddefault.jpg' },
              { url:'https://today-obs.line-scdn.net/0hGgLk98ZSGEhxEgmMOIVnH0lEFDlCdAJBU3wFJlwbFS9fPlcfTCdLK1UQQGQMdVhOUSYEfAYaTn0Id1xLGA/w644' }
          ]}/>
          <FlatList
            data={data}
            keyExtractor={(item) => item.id}
            numColumns={2}
            scrollEnabled={false}
            // key={"flatlist-2"} 
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.content}>
                  <Text style={styles.title}>{item.name}</Text>
                  <Text style={styles.subtitle}>สถานะ: {item.status}</Text>
                </View>
                {item.status === "ปกติ" ? (
                  <Text style={{ color: "green" }}>✔️</Text>
                ) : (
                  <Text style={{ color: "red" }}>❌</Text>
                )}
              </View>
            )}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e3eeff",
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
});

export default HomeScreen;

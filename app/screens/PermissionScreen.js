import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Checkbox, RadioButton } from "react-native-paper";
import * as Keychain from "react-native-keychain";
import { SearchBar } from "@rneui/themed";

const PermissionScreen = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  const fetchData = async () => {
    // Fetch data from API
    console.log("Fetching data from API");
    const credentials = await Keychain.getGenericPassword();
    if (credentials) {
      try {
        const response = await fetch(
          "https://smarteasyopd.com/ExpertMobileApp/api/v1/expert",
          {
            method: "GET",
            headers: {
              Accept: "*/*",
              "Content-Type": "application/json",
              Authorization: `Bearer ${credentials.password}`,
            },
          }
        );
        const data = await response.json();
        setData(data);
      } catch (error) {
        console.error(error);
      }
    } else {
      console.log("No credentials stored");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateRole = async (id, role) => {
    console.log(id, role);
    try {
      const credentials = await Keychain.getGenericPassword();
      const response = await fetch(
        `https://smarteasyopd.com/ExpertMobileApp/api/v1/expert/${id}`,
        {
          method: "PUT",
          headers: {
            Accept: "*/*",
            "Content-Type": "application/json",
            Authorization: `Bearer ${credentials.password}`,
          },
          body: JSON.stringify({ role }),
        }
      );
      const data = await response.json();
      await fetchData();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <View style={styles.container}>
      <SearchBar placeholder="ค้นหา" value={search} onChangeText={setSearch} />
      <FlatList
        data={data.filter((item) =>
          item.name.toLowerCase().includes(search.toLowerCase())
        )}
        keyExtractor={(item, index) => `${item.user_id}-${index}`}
        renderItem={({ item }) => (
          <View>
            <View style={styles.box}>
              <Text style={styles.text} numberOfLines={2}>
                {item.name}
              </Text>
              <View></View>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View style={{ marginRight: 20, alignItems: "center" }}>
                  <RadioButton.Android
                    status={item.role == "expert" ? "checked" : "unchecked"}
                    onPress={() => {
                      setData(
                        data.map((d) =>
                          d.user_id === item.user_id
                            ? { ...d, role: "expert" }
                            : d
                        )
                      );
                      updateRole(item.user_id, "expert");
                    }}
                    color="#007BFF"
                  />
                  <Text>Expert</Text>
                </View>

                <View style={{ marginRight: 20, alignItems: "center" }}>
                  <RadioButton.Android
                    status={item.role == "admin" ? "checked" : "unchecked"}
                    onPress={() => {
                      setData(
                        data.map((d) =>
                          d.user_id === item.user_id
                            ? { ...d, role: "admin" }
                            : d
                        )
                      );
                      updateRole(item.user_id, "admin");
                    }}
                    color="#007BFF"
                  />
                  <Text>Admin</Text>
                </View>

                <View style={{ marginRight: 20, alignItems: "center" }}>
                  <RadioButton.Android
                    status={item.role == "user" ? "checked" : "unchecked"}
                    onPress={() => {
                      setData(
                        data.map((d) =>
                          d.user_id === item.user_id
                            ? { ...d, role: "user" }
                            : d
                        )
                      );
                      updateRole(item.user_id, "user");
                    }}
                    color="#007BFF"
                  />
                  <Text>User</Text>
                </View>

                <View style={{ alignItems: "center" }}>
                  <RadioButton.Android
                    status={item.role == "none" ? "checked" : "unchecked"}
                    onPress={() => {
                      setData(
                        data.map((d) =>
                          d.user_id === item.user_id
                            ? { ...d, role: "none" }
                            : d
                        )
                      );
                      updateRole(item.user_id, "none");
                    }}
                    color="#007BFF"
                  />
                  <Text>None</Text>
                </View>
              </View>
            </View>
            {/* Splitter Line */}
            <View
              style={{
                width: "100%",
                height: 1,
                backgroundColor: "gray",
                marginTop: 10,
              }}
            ></View>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    width: "35%",
  },
  box: {
    justifyContent: "space-between",
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },
});

export default PermissionScreen;

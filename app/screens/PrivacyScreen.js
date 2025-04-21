import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

const PrivacyScreen = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Text>Privacy Policy</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#e3eeff",
        justifyContent: "center",
        alignItems: "center",
    },
});

export default PrivacyScreen;

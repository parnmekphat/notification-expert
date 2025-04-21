import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";

const TermScreen = ({ navigation }) => {
    return (
        <View style={styles.container}>
            <Text>Terms of Services</Text>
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

export default TermScreen;

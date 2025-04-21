import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { WebView } from 'react-native-webview';

const BrochureScreen = ({ navigation }) => {
    const [brochure, setBrochure] = useState('https://expertsmarthealth.com/');

    // Function to fetch the brochure from the server
    const fetchBrochure = async () => {
        try {
            const response = await fetch('https://smarteasyopd.com/ExpertMobileApp/api/v1/brochure/getBrochure');
            const data = await response.json();
            console.log(data);
            setBrochure(data[0].brochure);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        const fetchBrochure_ = async () => {
            await fetchBrochure();
        }
        fetchBrochure_();
        console.log("Brochure:", brochure);
    }, []);

    return (
        // {/* // Show the brochure */}
        <WebView
          source={{ uri: brochure }}
        />
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#e3eeff",
    },
});

export default BrochureScreen;

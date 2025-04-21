import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Keychain from "react-native-keychain";

const RateScreen = ({ navigation, route }) => {
    const { id } = route.params || {}; // Get the service ID from the route params
    const [rating, setRating] = useState(0);

    const handleSubmit = () => {
        const updateStatus = async () => {
            try {
                const credentials = await Keychain.getGenericPassword();
                if (!credentials) {
                    console.log('No credentials stored in keychain');
                    return;
                }
                const response = await fetch('https://smarteasyopd.com/ExpertMobileApp/api/v1/service/closeTicket', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        Authorization: 'Bearer ' + credentials.password,
                    },
                    body: JSON.stringify({ star: rating, serviceId: id }),
                });
                const data = await response.json();
                console.log(data);
            } catch (error) {
                console.error('Error updating rating:', error);
            }
        }
        updateStatus();
        Alert.alert('Thank you!', `คุณให้คะแนน ${rating} ดาว`);
        navigation.navigate('Tabs'); // Navigate to the ServiceSummary screen after submission
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Rate Us</Text>
            <View style={styles.starsContainer}>
                {[1, 2, 3, 4, 5].map((star) => (
                    <TouchableOpacity
                        key={star}
                        onPress={() => setRating(star)}
                        style={styles.starButton}
                    >
                        <Text style={[styles.star, rating >= star && styles.selectedStar]}>
                            ★
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>
            <TouchableOpacity
                style={styles.submitButton}
                onPress={handleSubmit}
                disabled={rating === 0}
            >
                <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    starsContainer: {
        flexDirection: 'row',
        marginBottom: 20,
    },
    starButton: {
        marginHorizontal: 5,
    },
    star: {
        fontSize: 40,
        color: '#ccc',
    },
    selectedStar: {
        color: '#FFD700',
    },
    submitButton: {
        backgroundColor: '#007BFF',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 5,
    },
    submitText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default RateScreen;
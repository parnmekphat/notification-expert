import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Dimensions, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

const SettingsScreen = ({ navigation }) => {
  const [hospital, setHospital] = useState('รพ.สต.สุราษฎร์ธานี');

  return (
    <SafeAreaView style={styles.container}>
        <ScrollView>
            <View style={styles.box}>
                <Text style={styles.text}>{hospital}</Text>
            </View>
            <TouchableOpacity style={styles.logoutButton}  onPress={() => navigation.navigate('Login')}>
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
        </ScrollView>
        <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const width = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: "#e3eeff",
  },
  box: {
    marginTop: 20,
    width: width - 50,
    height: 200,
    backgroundColor: 'lightblue',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 10,
  },
  text: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  logoutButton: {
    width: width - 50,
    height: 50,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginTop: 20,
  },
  logoutText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default SettingsScreen;

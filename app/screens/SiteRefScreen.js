import React from 'react';
import { StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

const SiteRefScreen = () => {
    return (
        <WebView 
            source={{ uri: 'https://smarteasyopd.com/MobileSiteRef/index.php' }} 
            style={styles.container} 
        />
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    text: {
        fontSize: 18,
        color: '#333',
    },
});

export default SiteRefScreen;
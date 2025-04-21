import React, { useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from "react-native";
import Slideshow from 'react-native-image-slider-show';
import { useHeaderHeight } from '@react-navigation/elements';


const Brochure2Screen = ({ navigation }) => {
    const headerHeight = useHeaderHeight(); // Get the header height

    return (
        <View style={styles.container}>
            <Slideshow
                height={(windowWidth)*2480/1719}
                dataSource={[
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=111I0LgjfIYw3UePVEKsynZcg90XyQMFr&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=1Cix6JPLinwzh4pOyfqzLZQ2HDH-8yIWR&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=1XvasbZvCza7vQ_Lbf2j_t1pRg2d76U66&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=1xcAIIA2UUy81_sOD3lU9IInIdq4MYs2q&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=1_rsLPPL5DfzWOIhBYq1rvSC1Ih04AlsF&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=1Cix6JPLinwzh4pOyfqzLZQ2HDH-8yIWR&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=1HWxsfqQVTtt5qsOEZMajK-bC_i1eyG_T&export=download' },
                    { url: 'https://drive.usercontent.google.com/u/0/uc?id=16D2WxFMiHXpnkc26dwhkPq7zoug6TqC6&export=download' },
                ]}
            />
        </View>
    );
}

const windowWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#e3eeff",
        justifyContent: "center",
        alignItems: "center",
    },
});

export default Brochure2Screen;

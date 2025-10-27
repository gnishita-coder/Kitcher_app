import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { StackActions } from '@react-navigation/native';
import {
    SafeAreaProvider,
    useSafeAreaInsets,
  } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const FadeScreen = ({ navigation }: any) => {

    const insets = useSafeAreaInsets();
    
    useEffect(() => {
        const timer = setTimeout(() => {
            navigation.navigate('LoginScreen');
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={{ flex: 1,
            justifyContent: 'center',
            alignItems: 'center', paddingTop: insets.top,
            paddingBottom: insets.bottom,
            paddingLeft: insets.left,
            paddingRight: insets.right,}}>
            <View style={styles.backgroundContainer}>
                <Image style={styles.image}
                    source={require('../assets/splash.png')} />
            </View>

            <View style={styles.logoContainer}>
                <Image style={styles.logoImage}
                    source={require('../assets/logo.png')} />
                <Text style={{ color: '#DA5466', padding: 15, fontSize: 18 }}>Ingredient Marketplace</Text>
            </View>
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
       
    },
    backgroundContainer: {
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
    },
    image: {
        width: width,
        height: height,
        opacity: 0.2,
        resizeMode: 'cover',
    },
    logoContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoImage: {
        width: 300,
        height: 50,
    }
});

export default FadeScreen;

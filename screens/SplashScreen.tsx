import React, { useEffect } from 'react';
import { Image, View, StyleSheet, Dimensions } from 'react-native';
import { StackActions } from '@react-navigation/native';
import {
    SafeAreaProvider,
    useSafeAreaInsets,
  } from 'react-native-safe-area-context';

const Splash = ({ navigation }: any) => {

    const insets = useSafeAreaInsets();

    useEffect(() => {
        setTimeout(() => {
            navigation.dispatch(StackActions.replace('FadeScreen'))
        }, 2000);
    }, []);

    return (
        <View style={{  flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
              // Paddings to handle safe area
              paddingTop: insets.top,
              paddingBottom: insets.bottom,
              paddingLeft: insets.left,
              paddingRight: insets.right,}}>
            <Image
                style={styles.image}
                source={require('../assets/splash.png')} />
        </View>
    );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
      
    },
    image: {
        width: width, 
        height: height, 
        resizeMode: 'cover',
    }
});

export default Splash;

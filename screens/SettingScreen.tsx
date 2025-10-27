import React, { useEffect } from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { createStackNavigator } from '@react-navigation/stack';
import MyAccount from './CompanySettings';
import { BackHandler } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { CommonActions } from '@react-navigation/native'; 
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createStackNavigator();

const DATA = [
  {
    id: '1',
    title: 'My Account',
  },
  {
    id: '2',
    title: 'Company Details',
  },
  {
    id: '3',
    title: 'Notifications',
  },
  {
    id: '4',
    title: 'Members',
  },
  {
    id: '5',
    title: 'Logout',
  },
];

const Item = ({title, onPress}: any) => {
  return (
    <View
      style={{
        backgroundColor: 'white',
        height: 60,
        width: 390,
      }}>
      <TouchableOpacity onPress={onPress} style={{
      borderBottomWidth:1,
      borderBottomColor:'#F5F5F5', height:60, }}>
        <View
          style={{
            width: 325,
            height: 60,
            flexDirection: 'row',  
            alignSelf: 'center',
            backgroundColor: 'white',
            bottom: 0,
            borderBottomWidth:1,
            borderBottomColor:'#F5F5F5',
            
          }}>
          <Text
            style={{
              color: '#424242',    
              fontSize: 15,
              lineHeight: 21,
              fontWeight: '400',
              textAlign: 'center',
              top: 18,
            }}>
            {title}
          </Text>
          <Image
            style={{width: 30, height: 30, position: 'absolute',  top:15, left:310}}
            source={require('../assets/wrapper.png')}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const SettingScreen = ({navigation}: any) => {
  const insets = useSafeAreaInsets();

  const renderItem = ({item}: any) => {
    return <Item title={item.title} onPress={() => handleItemPress(item.id)} />;
  };

  useEffect(() => {
    const backAction = () => {
      navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, []);

 

  // const handleLogoutPress = async () => {
  //   Alert.alert(
  //     'Logout',
  //     'Are you sure you want to logout?',
  //     [
  //       {
  //         text: 'No',
  //         style: 'cancel',
  //       },
  //       {
  //         text: 'Yes',
  //         onPress: async () => {
  //           try {
          
  //             await AsyncStorage.removeItem('userToken');
  //             await AsyncStorage.removeItem('isLoggedIn');
             
  //             navigation.replace('LoginScreen');
  //           } catch (error) {
  //             console.error('Error logging out:', error);
  //           }
  //         },
  //       },
  //     ],
  //     { cancelable: false }
  //   );
  // };
  

  // const handleLogoutPress = async () => {
  //   Alert.alert(
  //     'Logout',
  //     'Are you sure you want to logout?',
  //     [
  //       {
  //         text: 'No',
  //         style: 'cancel',
  //       },
  //       {
  //         text: 'Yes',
  //         onPress: async () => {
  //           try {
  //             await AsyncStorage.removeItem('userToken');
  //             await AsyncStorage.removeItem('userData');
  //             await AsyncStorage.setItem('isLoggedIn', 'false'); 
              
            
  //             BackHandler.exitApp();
  //           } catch (error) {
  //             console.error('Error logging out:', error);
  //           }
  //         },
  //       },
  //     ],
  //     { cancelable: false }
  //   );
  // };
  
  const handleLogoutPress = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'No',
          style: 'cancel',
        },
        {
          text: 'Yes',
          onPress: async () => {
            try {
             
              await AsyncStorage.removeItem('auth_token'); 
                            await AsyncStorage.removeItem('userData');
              await AsyncStorage.setItem('isLoggedIn', 'false');
              
            
              BackHandler.exitApp();
            } catch (error) {
              console.error('Error logging out:', error);
            }
          },
        },
      ],
      { cancelable: false }
    );
  };

  const handleItemPress = (itemId: string) => {
    if (itemId === '1') {
      navigation.navigate('MyAccount');
    } else if (itemId === '2') {
      navigation.navigate('CompanySettings');
    } else if (itemId === '3') {
      navigation.navigate('Notifications');
    } else if (itemId === '4') {
      navigation.navigate('Members');
    } 
    if (itemId === '5') {
      handleLogoutPress();
    }
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'white',
      }}>
      <View
        style={{
          height: 52,
          backgroundColor: 'white',
          flexDirection: 'row',
          marginTop: 20,
        }}>
        <TouchableOpacity
    
    style={{
            position: 'absolute',
            top: 1,
            left: 6.59,
            alignSelf: 'center',
          }}>
          <Image
            style={{width: 45, height: 45}}
            source={require('../assets/back.png')}
          />
        </TouchableOpacity>
        <View style={{position: 'absolute', top: 9, left: 140}}>
          <Text style={{fontSize: 20, color: '#424242', fontWeight: '700'}}>
            {' '}
            Settings
          </Text>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        <View
          style={{
            backgroundColor: 'white',
            width: '50%',
            height: 155,
            alignSelf: 'center',
            marginTop: 36,
          }}>
          <View
            style={{
              width: 100,
              height: 100,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            <Image style={{}} source={require('../assets/Frame.png')} />
          </View>

          <View
            style={{
              width: 173,
              height: 45,
              backgroundColor: 'white',
              alignSelf: 'center',
              marginTop: 5,
              flexDirection: 'column',
            }}>
            <Text
              style={{
                fontSize: 20,
                color: '#424242',
                fontWeight: '700',
                textAlign: 'center',
              }}>
              Pomodoro Pizza{' '}
            </Text>
            <Text
              style={{
                fontSize: 16,
                color: '#9E9E9E',
                fontWeight: '500',
                textAlign: 'center',
              }}>
              Jack Cullen
            </Text>
          </View>
        </View>

        <FlatList
          data={DATA}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{
            marginTop: 20,
            height: 350,
            backgroundColor: 'white',
          }}
        />
      </View>
    </View>
  );
};

export default SettingScreen;

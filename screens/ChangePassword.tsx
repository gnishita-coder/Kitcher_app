import React, {useState} from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Pressable,
  TextInput,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {useMemo} from 'react';
import {DefaultTheme} from 'react-native-paper';

const ChangePassword = ({navigation}: any) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState(false);
  const [confirmNewPassword, setConfirmNewPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [labelColor, setLabelColor] = useState('#858587');
  const [isFocused, setIsFocused] = useState(false);
  const [isFocusedTwo, setIsFocusedTwo] = useState(false);
  const [text, setText] = React.useState('');
  const [secureTextEntry, setSecureTextEntry] = React.useState(true);

  const [isFocusedCurrent, setIsFocusedCurrent] = useState(false);
  const [isFocusedNew, setIsFocusedNew] = useState(false);
  const [isFocusedConfirm, setIsFocusedConfirm] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const [placeholderFocused, setPlaceholderFocused] = useState(false);

  const handleFocus = (field: string) => {
    switch (field) {
      case 'current':
        setIsFocusedCurrent(true);
        break;
      case 'new':
        setIsFocusedNew(true);
        break;
      case 'confirm':
        setIsFocusedConfirm(true);
        break;
      default:
        break;
    }
  };

  const handleBlur = (field: string) => {
    switch (field) {
      case 'current':
        setIsFocusedCurrent(false);
        break;
      case 'new':
        setIsFocusedNew(false);
        break;
      case 'confirm':
        setIsFocusedConfirm(false);
        break;
      default:
        break;
    }
  };

  const snapPoints = useMemo(() => ['25%', '50%', '70%'], []);
  const theme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#467EE7',
      text: '#467EE7',
      background: 'white',
    },
  };

  return (
    <View style={styles.mainBody}>
      <ScrollView keyboardShouldPersistTaps="handled">
        <View
          style={{
            height: 52,
            backgroundColor: 'white',
            flexDirection: 'row',
            marginTop: 10,
            alignItems: 'center',
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('MyAccount')}
            style={{position: 'absolute', top: 0, left: 7}}>
            <Image
              style={{width: 45, height: 45}}
              source={require('../assets/back.png')}
            />
          </TouchableOpacity>
          <View style={{position: 'absolute', top: 8, left: 110}}>
            <Text style={{fontSize: 20, color: '#424242', fontWeight: '700'}}>
              {' '}
              Change Password
            </Text>
          </View>
        </View>

        {/* current password */}
        <View
          style={{
            width: '100%',
            height: 80,
            backgroundColor: 'white',
            marginTop: 5,
          }}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderBottomWidth: 1,
              //  borderColor: '#E3E3E5',
              borderBottomColor: isFocusedCurrent ? '#518CFF' : '#E3E3E5',
              height: 45,
              margin: 20,
              top: 5,
            }}>
            <TextInput
              style={{
                flex: 1,
                fontSize: 16,
                color: '#858587',
                fontWeight: '400',
                lineHeight: 20,
              }}
              placeholder="Current Password"
              underlineColorAndroid="transparent"
              secureTextEntry={!passwordVisible}
              onFocus={() => handleFocus('current')}
              onBlur={() => handleBlur('current')}
              placeholderTextColor={'#858587'}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}>
              <Image
                source={
                  passwordVisible
                    ? require('../assets/hidden.png')
                    : require('../assets/eye.png')
                }
                style={{width: 25, height: 25, marginLeft: 10}}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* New Password */}
        <View style={{width: '100%', height: 80, backgroundColor: 'white'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderBottomWidth: 1,
              //  borderColor: '#E3E3E5',
              borderBottomColor: isFocusedNew ? '#518CFF' : '#E3E3E5',
              height: 45,
              margin: 20,
              top: 5,
            }}>
            <TextInput
              style={{
                flex: 1,
                fontSize: 16,
                color: '#858587',
                fontWeight: '400',
                lineHeight: 20,
              }}
              placeholder="New Password"
              underlineColorAndroid="transparent"
              secureTextEntry={!newPassword}
              onFocus={() => handleFocus('new')}
              onBlur={() => handleBlur('new')}
              placeholderTextColor={'#858587'}
            />
            <TouchableOpacity onPress={() => setNewPassword(!newPassword)}>
              <Image
                source={
                  newPassword
                    ? require('../assets/hidden.png')
                    : require('../assets/eye.png')
                }
                style={{width: 25, height: 25, marginLeft: 10}}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Confirm New Password */}
        <View style={{width: '100%', height: 80, backgroundColor: 'white'}}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: '#fff',
              borderBottomWidth: 1,
              // borderColor: '#E3E3E5',
              borderBottomColor: isFocusedConfirm ? '#518CFF' : '#E3E3E5',
              height: 45,
              margin: 20,
              top: 5,
              alignSelf: 'center',
            }}>
            <TextInput
              style={{
                flex: 1,
                fontSize: 16,
                color: '#858587',
                fontWeight: '400',
                lineHeight: 20,
              }}
              placeholder="Confirm New Password"
              underlineColorAndroid="transparent"
              secureTextEntry={!confirmNewPassword}
              onFocus={() => handleFocus('confirm')}
              onBlur={() => handleBlur('confirm')}
              placeholderTextColor={'#858587'}
            />
            <TouchableOpacity
              onPress={() => setConfirmNewPassword(!confirmNewPassword)}>
              <Image
                source={
                  confirmNewPassword
                    ? require('../assets/hidden.png')
                    : require('../assets/eye.png')
                }
                style={{width: 25, height: 26, marginLeft: 10}}
              />
            </TouchableOpacity>
          </View>
        </View>

        <TextInput />
      </ScrollView>

      {/* Button */}
      <View
        style={{
          width: '82%',
          height: 48,
          borderWidth: 1,
          borderColor: '#DA5466',
          borderRadius: 10,
          position: 'absolute',
          bottom: 35,
          alignSelf: 'center',
        }}>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Text
            style={{
              fontSize: 14,
              color: '#DA5466',
              textAlign: 'center',
              top: 10,
              fontWeight: '600',
              right: 5,
            }}>
            Next
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'white',
    alignContent: 'center',
  },
});
export default ChangePassword;

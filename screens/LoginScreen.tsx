import React, {useState, createRef, useRef, useEffect} from 'react';
import {
  Dimensions,
  View,
  Text,
  Alert,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  TouchableOpacity,
  Button,
  TextInput,
} from 'react-native';
import axios from 'axios';

import {Image} from 'react-native-elements';
import {useMemo} from 'react';
import Modal from 'react-native-modal';

import {DefaultTheme} from 'react-native-paper';

import AsyncStorage from '@react-native-async-storage/async-storage';

const {width, height} = Dimensions.get('window');

const LoginScreen = ({navigation}: any) => {
  const [Email, setUserEmail] = useState('');

  const [errortext, setErrorText] = useState('');
  const passwordInputRef = createRef();
  const [isForgotPasswordVisible, setIsForgotPasswordVisible] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);

  const [email, setEmail] = useState('');
  const [isFocused1, setIsFocused1] = useState(false);
  const [password, setPassword] = useState('');
  const [isFocused2, setIsFocused2] = useState(false);

  const [isPasswordVisible, setIsPasswordVisible] = useState(true);
  const [emailError, setEmailError] = useState<string>('');
  const [passwordError, setPasswordError] = useState<string>('');

  const validateEmail = (email: any) => {
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    return regex.test(email);
  };

  // const handleLoginPress = async () => {
  //   let emailIsValid = validateEmail(email);
  //   let passwordErrors = validatePassword(password);
  
  //   if (!emailIsValid && passwordErrors.length > 0) {
  //     // Both email and password are invalid
  //     Alert.alert(
  //       'Invalid Email and Password',
  //       'Please enter a valid email address and password.'
  //     );
  //     setEmailError('Please enter a valid email address.');
  //     setPasswordError('Please enter a valid password.');
  //     return;
  //   } else if (!emailIsValid) {
  //     // Only email is invalid
  //     setEmailError('Please enter a valid email address.');
  //     setPasswordError('');
  //     return;
  //   } else if (passwordErrors.length > 0) {
  //     // Only password is invalid
  //     setEmailError('');
  //     setPasswordError(passwordErrors.join('\n'));
  //     return;
  //   } else {
  //     setEmailError('');
  //     setPasswordError('');
  //   }
  
  //   try {
  //     const response = await axios.post(
  //       'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/loginwithpassword',
  //       {
  //         email,
  //         password,
  //       },
  //     );
  
  //     console.log('Login response:', response.data);
  
  //     if (response.data && response.data.status_code === 200) {
  //       const userData = response.data.data;
  //       const token = userData.token;
  
  //       await AsyncStorage.setItem('userToken', token);
  //       await AsyncStorage.setItem('userData', JSON.stringify(userData));
  //       navigation.replace('Drawer');
  //     } else {
  //       Alert.alert(
  //         'Login Failed',
  //         'Invalid email or password.',
  //         [
  //           {
  //             text: 'OK',
  //             onPress: () => console.log('Alert closed'),
  //           },
  //         ],
  //         { cancelable: false }
  //       );
  //     }
  //   } catch (error) {
  //     console.error('Login failed:', error);
  //     setErrorText('An error occurred. Please try again later.');
  //   }
  // };
  
  const handleLoginPress = async () => {
    let emailIsValid = validateEmail(email);
    let passwordErrors = validatePassword(password);
  
    if (!emailIsValid && passwordErrors.length > 0) {
      Alert.alert('Invalid Email and Password', 'Please enter a valid email address and password.');
      setEmailError('Please enter a valid email address.');
      setPasswordError('Please enter a valid password.');
      return;
    } else if (!emailIsValid) {
      setEmailError('Please enter a valid email address.');
      setPasswordError('');
      return;
    } else if (passwordErrors.length > 0) {
      setEmailError('');
      setPasswordError(passwordErrors.join('\n'));
      return;
    } else {
      setEmailError('');
      setPasswordError('');
    }
  
    try {
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/loginwithpassword',
        { email, password, device_id: '123456' }
      );
  
      console.log('API Response:', response.data);
  
      if (response.data && response.data.status_code === 200) {
        const userData = response.data.data;
        const token = userData.token;
        const client_id = userData.id;
        const device_id = userData.device_id;
  
      
        await AsyncStorage.setItem('userToken', token);
        await AsyncStorage.setItem('client_id', client_id.toString());
        await AsyncStorage.setItem('device_id', device_id);
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
        await AsyncStorage.setItem('isLoggedIn', 'true');
  
       
        const storedClientId = await AsyncStorage.getItem('client_id');
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedDeviceId = await AsyncStorage.getItem('device_id');
  
        console.log('Stored client_id:', storedClientId);
        console.log('Stored token:', storedToken);
        console.log('Stored device_id:', storedDeviceId);
  
       
        navigation.replace('Drawer');
      } else {
        Alert.alert('Login Failed', 'Invalid email or password.');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setErrorText('An error occurred. Please try again later.');
    }
  };
  

  const validatePassword = (password: any) => {
    let errors = [];
    if (password.length < 8) {
      errors.push('Password must be at least 8 characters long.');
    }

    if (!/[^A-Za-z0-9]/.test(password)) {
      errors.push('Password must contain at least one special character.');
    }
    return errors;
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

  const theme2 = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#DA5466',
      text: '#DA5466',
      background: 'white',
    },
  };

  const handleForgotPassword = () => {
    setIsForgotPasswordVisible(true);
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const screenHeight = Dimensions.get('window').height;
  const contentHeight = screenHeight * 1.1;

  const checkLoggedInStatus = async () => {
    try {
      const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
      if (isLoggedIn === 'true') {
        navigation.replace('Drawer');
      }
    } catch (error) {
      console.error('Error checking login status:', error);
    }
  };

  useEffect(() => {
    checkLoggedInStatus();
  }, []);

  return (
    <View style={styles.mainBody}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{flexGrow: 1, minHeight: contentHeight}}>
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'white',
          }}>
          <KeyboardAvoidingView enabled>
            <View
              style={{
                width: 191,
                height: 56.73,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                top: 120,
              }}>
              <Image
                style={{
                  width: 190,
                  height: 30,
                  alignSelf: 'center',
                  left: 0,
                }}
                source={require('../assets/logo.png')}
              />
            </View>

            {/* Email */}

            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 230,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused1 || email !== '') && styles.labelFocused,
                ]}>
                Email
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused1 || email !== '') && styles.inputFocused,
                ]}
                value={email}
                // onChangeText={setEmail}
                onChangeText={text => {
                  setEmail(text);
                  setEmailError('');
                }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused1(true)}
                onBlur={() => setIsFocused1(false)}
                autoFocus={false}
              />

              {emailError && (
                <Text
                  style={{
                    color: 'red',
                    marginRight: 210,
                    fontSize: 10,
                    width: '100%',
                  }}>
                  {emailError}
                </Text>
              )}
            </View>

            {/* Password */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 320,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused2 || password !== '') && styles.labelFocused,
                ]}>
                Password
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused2 || password !== '') && styles.inputFocused,
                ]}
                value={password}
                // onChangeText={setPassword}
                onChangeText={text => {
                  setPassword(text);
                  setPasswordError('');
                }}
                placeholder=" "
                secureTextEntry={!isPasswordVisible}
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused2(true)}
                onBlur={() => setIsFocused2(false)}
              />
              <TouchableOpacity
                style={{top: 20, width: 40, position: 'absolute', right: -10}}
                onPress={() => setIsPasswordVisible(!isPasswordVisible)}>
                <Image
                  source={
                    isPasswordVisible
                      ? require('../assets/eye.png')
                      : require('../assets/hidden.png')
                  }
                  style={{width: 25, height: 25}}
                />
              </TouchableOpacity>
            </View>
            {passwordError && (
              <Text
                style={{
                  color: 'red',
                  top: 375,
                  fontSize: 10,

                  width: '100%',
                }}>
                {passwordError}
              </Text>
            )}

            <View style={{marginTop: 375, marginLeft: 220}}>
              <TouchableOpacity onPress={toggleModal}>
                <Text
                  style={{color: '#212121', fontSize: 14, lineHeight: 16.8}}>
                  Forgot password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Modal for forgot password */}
            <Modal
              onBackdropPress={() => setModalVisible(true)}
              isVisible={isModalVisible}
              swipeDirection="down"
              onSwipeComplete={toggleModal}
              animationIn="bounceInUp"
              animationOut="bounceOutDown"
              animationInTiming={900}
              animationOutTiming={500}
              backdropTransitionInTiming={1000}
              backdropTransitionOutTiming={500}
              style={{justifyContent: 'flex-end', margin: 0}}>
              <View
                style={{
                  backgroundColor: 'white',
                  paddingTop: 12,
                  paddingHorizontal: 12,
                  borderTopRightRadius: 20,
                  borderTopLeftRadius: 20,
                  minHeight: 390,
                  paddingBottom: 20,
                }}>
                <View
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <View
                    style={{
                      width: 134,
                      height: 5,
                      backgroundColor: '#E3E3E5',
                      borderRadius: 3,
                      position: 'absolute',
                      top: 370,
                      left: 121,
                      alignSelf: 'center',
                    }}
                  />

                  {/* cross button */}
                  <View style={{position: 'absolute', right: 25, top: 20}}>
                    <TouchableOpacity onPress={toggleModal}>
                      <Image
                        style={{width: 28, height: 28}}
                        source={require('../assets/bigs.png')}
                      />
                    </TouchableOpacity>
                  </View>

                  <View
                    style={{
                      height: 290.16,
                      backgroundColor: 'white',
                      width: '100%',
                      position: 'absolute',
                      top: 58.58,
                    }}>
                    <View style={{height: 35, backgroundColor: 'white'}}>
                      <Text
                        style={{
                          fontSize: 25,
                          color: '#191C1F',
                          textAlign: 'center',
                          fontWeight: '700',
                        }}>
                        Forgot Password
                      </Text>
                    </View>

                    <View style={{marginTop: 25}}>
                      <Text
                        style={{
                          textAlign: 'center',
                          fontSize: 15,
                          color: '#9E9E9E',
                          fontWeight: '600',
                        }}>
                        Enter your email for the verification process.
                      </Text>
                    </View>

                    {/* Email */}

                    <View
                      style={{
                        width: '90%',
                        alignSelf: 'center',
                        position: 'absolute',
                        top: 140,
                      }}>
                      <Text
                        style={[
                          styles.label,
                          (isFocused1 || email !== '') && styles.labelFocused1,
                        ]}>
                        Email
                      </Text>
                      <TextInput
                        style={[
                          styles.input,
                          (isFocused1 || email !== '') && styles.inputFocused1,
                        ]}
                        value={email}
                        onChangeText={setEmail}
                        placeholder=" "
                        underlineColorAndroid="transparent"
                        onFocus={() => setIsFocused1(true)}
                        onBlur={() => setIsFocused1(false)}
                      />

                      {emailError && (
                        <Text
                          style={{color: 'red', marginRight: 210, fontSize: 6}}>
                          {emailError}
                        </Text>
                      )}
                    </View>

                    {/* Forgot Continue button */}
                    <View style={{alignItems: 'center', marginTop: 160}}>
                      <TouchableOpacity
                        onPress={toggleModal}
                        style={{
                          width: '80%',
                          height: 48,
                          borderRadius: 10,
                          borderWidth: 1,
                          borderColor: '#DA5466',
                          alignSelf: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            color: '#DA5466',
                            textAlign: 'center',
                            padding: 10,
                          }}>
                          Continue
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </Modal>

            <View
              style={{
                flexDirection: 'row',

                marginTop: -10,
              }}>
              <Text style={{fontSize: 14, color: '#858587'}}>Login with</Text>
              <TouchableOpacity onPress={() => navigation.navigate('OTP')}>
                <Text style={{fontSize: 14, color: '#DA5466', left: 5}}>
                  OTP?
                </Text>
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>

          {/* Login Butoon */}
          <View
            style={{
              marginTop: 310,
              backgroundColor: 'white',
              height: 60,
              width: '100%',
              alignItems: 'center',
            }}>
            <View
              style={{
                width: '85%',
                height: 48,
                alignItems: 'center',
                marginTop: 10,
              }}>
              <TouchableOpacity
                style={{
                  height: 48,

                  borderWidth: 1,
                  padding: 10,
                  backgroundColor: '#DA5466',
                  borderColor: '#DA5466',
                  alignItems: 'center',

                  width: '100%',
                  marginTop: 0,
                  borderRadius: 10,
                }}
                onPress={handleLoginPress}>
                <Text
                  style={{fontSize: 14, color: 'white', textAlign: 'center'}}>
                  Login
                </Text>
              </TouchableOpacity>
              {/* {emailError && <Text style={{color: 'red'}}>{emailError}</Text>} */}
              {/* {passwordError && (
                <Text style={{color: 'red', marginBottom: 10}}>
                  {passwordError}
                </Text>
              )} */}
            </View>
          </View>

          <View style={{position: 'absolute', top: 550}}>
            <Text
              style={{
                fontSize: 15,
                color: '#212121',
                textAlign: 'center',
                fontWeight: '500',
              }}>
              Or login using social media
            </Text>
          </View>

          <View
            style={{
              position: 'absolute',
              top: 590,
              width: '100%',
              backgroundColor: 'white',
              height: 48,
              alignItems: 'center',
            }}>
            <Image
              style={{alignItems: 'center', width: 110, height: 50}}
              source={require('../assets/social.png')}
            />
          </View>

          <View style={{flexDirection: 'row', position: 'absolute', top: 680}}>
            <Text style={{fontSize: 15, color: '#858587'}}>
              If you don’t have an account?
            </Text>

            <TouchableOpacity
              style={{marginLeft: 5}}
              onPress={() => navigation.navigate('UserDetails')}>
              <Text style={{fontSize: 15, color: '#DA5466', fontWeight: '600'}}>
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  label: {
    position: 'absolute',
    left: 0,
    top: 20,
    fontSize: 18,
    color: '#858587',
  },
  labelFocused: {
    top: -5,
    color: '#467EE7',
    fontSize: 15,
    fontWeight: '600',
  },
  input: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#E3E3E5',
    marginTop: 15,
    fontSize: 18,
    color: 'black',
  },
  inputFocused: {
    borderBottomColor: '#467EE7',
  },
  labelFocused1: {
    top: -5,
    color: '#DA5466',
    fontSize: 15,
    fontWeight: '600',
  },
  inputFocused1: {
    borderBottomColor: '#DA5466',
  },
});

export default LoginScreen;

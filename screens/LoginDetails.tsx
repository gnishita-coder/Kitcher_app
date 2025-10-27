import React, {useRef, useState} from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  View,
  TextInput,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {Picker} from '@react-native-community/picker';
import PhoneInput from 'react-native-phone-number-input';
import axios from 'axios';

const LoginDetails = ({navigation}: any) => {
  const [isFocused1, setIsFocused1] = useState(false);
  const [firstname, setFirstName] = useState('');
  const [isFocused2, setIsFocused2] = useState(false);
  const [lastname, setLastName] = useState('');
  const [isFocused3, setIsFocused3] = useState(false);
  const [email, setEmail] = useState('');
  const [isFocused4, setIsFocused4] = useState(false);
  const [phone_number, setPhoneNumber] = useState('');
  const [isFocused5, setIsFocused5] = useState(false);
  const [password, setPassword] = useState('');

  const [passwordVisible, setPasswordVisible] = useState(false);

  const [selectedValue, setSelectedValue] = useState(null);
  const [value, setValue] = useState('');
  const phoneInput = useRef<PhoneInput>(null);
  const [formattedValue, setFormattedValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const pickerRef = useRef<any>(null);

  const [firstnameError, setFirstNameError] = useState(false);
  const [lastnameError, setLastNameError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [phone_numberError, setPhoneNumberError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  const handleFocus = (field: string) => {
    switch (field) {
      case 'Password':
        setPassword(true);
        break;
    }
  };

  const handleBlur = (field: string) => {
    switch (field) {
      case 'Password':
        setPassword(false);
        break;
    }
  };

  const lastNameInputRef = useRef<TextInput>(null);

  const emailInputRef = useRef<TextInput>(null);
  const phoneNumberInputRef = useRef<TextInput>(null);
  const passwordInputRef = useRef<TextInput>(null);

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const saveData = async () => {
    let errorMessage = '';

    if (!firstname) {
      setFirstNameError(true);
      errorMessage += 'First name is empty,  ';
    } else {
      setFirstNameError(false);
    }

    if (!lastname) {
      setLastNameError(true);
      errorMessage += 'Last name is empty, ';
    } else {
      setLastNameError(false);
    }

    if (!email) {
      setEmailError(true);
      errorMessage += 'Email is empty, ';
    } else {
      setEmailError(false);
    }

    if (!password) {
      setPasswordError(true);
      errorMessage += 'Password is empty, ';
    } else {
      setPasswordError(false);
    }

    if (errorMessage !== '') {
      console.error('Error:', errorMessage);
      return;
    }

    try {
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/signup_details',
        {
          firstname,
          lastname,
          email,
          password,
          country_code: '+91',
          phone_number: 'phone_number',
          role: 'role',
          name_of_establishment: 'name_of_establishment',
          address: 'address',
          zip_code: 'zip_code',
          city: 'city',
          type_of_registration: 'type_of_registration',
          company_number: 'company_number',
          legal_name: 'legal_name',
          company_size: 'company_size',
          vat_number: 'vat_number',
          type_of_establishment: 'type_of_establishment',
          categories: 'categories',
          cuisines: 'cuisines',
          device_id: 'device_id',
          director_fullname: 'director_fullname',
          street_address: 'street_address',
          directorid_no: 'directorid_no',
          ingredients_used:'ingredients_used'
        },
      );

      if (response.status === 200) {
        // Alert.alert('Success', 'Data saved successfully!');
        console.log('Status code 200');
      } else {
        console.error('Status Code:', response.status);
        console.error('Data save failed:', response.data);
      }
    } catch (error: any) {
      console.error('status code 400 :', error.message);
    }
  };


  const handleNextButtonPress = async () => {
  
    await saveData();

 
    navigation.navigate('UserPermissions'); 
  };

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: 'white',
          height: 100,
          marginTop: 0,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('JohnScott')}
          style={{marginTop: 6, marginLeft: 10}}>
          <Image
            style={{width: 50, height: 50}}
            source={require('../assets/Left.png')}
          />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 20,
            fontWeight: '700',
            color: '#424242',
            marginLeft: 80,
            marginTop: 0,
          }}>
          Login details
        </Text>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" style={{flex: 1}}>
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 100}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'white',
              marginTop: -30,
              width: '100%',
              height: 700,
            
            }}>
            {/*First name */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 55,
                backgroundColor: 'white',
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused1 || firstname !== '') && styles.labelFocused,
                ]}>
                First name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused1 || firstname !== '') && styles.inputFocused,
                ]}
                value={firstname}
                onChangeText={setFirstName}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused1(true)}
                onBlur={() => setIsFocused1(false)}
                autoFocus={false}
                onSubmitEditing={() => lastNameInputRef.current?.focus()}
              />

{firstnameError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter a valid First Name,{' '}
                </Text>
              )}
            </View>

            {/* Last name */}
            <View style={{width: '90%', position: 'absolute', top: 145}}>
              <Text
                style={[
                  styles.label,
                  (isFocused2 || lastname !== '') && styles.labelFocused,
                ]}>
                Last name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused2 || lastname !== '') && styles.inputFocused,
                ]}
                value={lastname}
                onChangeText={setLastName}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused2(true)}
                onBlur={() => setIsFocused2(false)}
                ref={lastNameInputRef}
                onSubmitEditing={() => emailInputRef.current?.focus()}
              />
          
          {lastnameError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter a valid Last Name,{' '}
                </Text>
              )}
          
            </View>

            {/* Email  */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 240,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused3 || email !== '') && styles.labelFocused,
                ]}>
                Email
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused3 || email !== '') && styles.inputFocused,
                ]}
                value={email}
                onChangeText={setEmail}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused3(true)}
                onBlur={() => setIsFocused3(false)}
                ref={emailInputRef}
                onSubmitEditing={() => phoneNumberInputRef.current?.focus()}
              />


              {emailError && (
                <Text
                  style={{
                    color: '#DA5466',
                    marginLeft: 0,
                    fontSize: 10,
                    marginTop: 2,
                  }}>
                  Please Enter a valid Email ID,{' '}
                </Text>
              )}
            </View>

            {/* Phone number */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 335,
              }}>
              <Text
                style={[
                  styles.label1,
                  (isFocused4 || phone_number !== '') && styles.labelFocused,
                ]}>
                Phone number
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused4 || phone_number !== '') && styles.inputFocused,
                ]}
                value={phone_number}
                onChangeText={setPhoneNumber}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused4(true)}
                onBlur={() => setIsFocused4(false)}
                ref={phoneNumberInputRef}
                onSubmitEditing={() => passwordInputRef.current?.focus()}
              />

{phone_numberError && (
                <Text
                  style={{
                    color: '#DA5466',
                    marginLeft: 0,
                    fontSize: 10,
                    marginTop: 2,
                  }}>
                  Please Enter a valid Email ID,{' '}
                </Text>
              )}

              <View style={{position: 'absolute', top: 22, left: -15}}>
                <PhoneInput
                  textInputStyle={{
                    fontSize: 16,
                    height: 3,

                    color: 'black',
                    backgroundColor: 'white',
                    paddingTop: 0,
                    paddingBottom: 0,
                  }}
                  containerStyle={{backgroundColor: 'white', height: 30}}
                  textContainerStyle={{backgroundColor: 'white'}}
                  ref={phoneInput}
                  // placeholder="(000) 000-00-00"

                  defaultValue={value}
                  defaultCode="MT"
                  layout="second"
                  onChangeText={text => {
                    setValue(text);
                  }}
                  onChangeFormattedText={text => {
                    setFormattedValue(text);
                  }}
                />
              </View>
            </View>

            {/* Password */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 428,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused5 || password !== '') && styles.labelFocused,
                ]}>
                Password
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused5 || password !== '') && styles.inputFocused,
                ]}
                value={password}
                onChangeText={setPassword}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused5(true)}
                onBlur={() => setIsFocused5(false)}
                secureTextEntry={!passwordVisible}
                ref={passwordInputRef}
              />
              <TouchableOpacity onPress={togglePasswordVisibility}>
                <Image
                  source={
                    passwordVisible
                      ? require('../assets/hidden.png')
                      : require('../assets/eye.png')
                  }
                  style={{
                    width: 25,
                    height: 25,
                    position: 'absolute',
                    right: 0,
                    bottom: 10,
                  }}
                />

{passwordError && (
                <Text
                  style={{
                    color: '#DA5466',
                    marginLeft: 0,
                    fontSize: 10,
                    marginTop: 2,
                  }}>
                  Please Enter a valid Password{' '}
                </Text>
              )}
              </TouchableOpacity>
            </View>

            <TouchableOpacity
           //   onPress={() => navigation.navigate('UserPermissions')}
           onPress={handleNextButtonPress}
              style={{
                width: '85%',
                height: 55,
                borderColor: '#DA5466',
                borderWidth: 1,
                borderRadius: 10,
                alignSelf: 'center',
                marginTop: 640,
              }}>
              <Text
                style={{
                  color: '#DA5466',
                  fontSize: 14,
                  fontWeight: '700',
                  textAlign: 'center',
                  top: 15,
                }}>
                Save
              </Text>
            </TouchableOpacity>

         
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: '90%',
    alignSelf: 'center',
    marginTop: 20,
  },
  label: {
    position: 'absolute',
    left: 0,
    top: 20,
    fontSize: 16,
    color: '#858587',
  },
  labelFocused: {
    top: -5,
    color: '#DA5466',
    fontSize: 14,
    fontWeight: '600',
  },
  input: {
    height: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#E3E3E5',
    marginTop: 15,
    fontSize: 16,
    color: 'black',
  },
  inputFocused: {
    borderBottomColor: '#DA5466',
  },
  dropdownIcon: {
    width: 30,
    height: 30,
    position: 'absolute',
    right: 0,
    top: 5,
  },
  pickerContainer: {
    position: 'absolute',
    top: 201,
    left: 20,
    right: 0,
    width: '90%',
    alignSelf: 'center',
  },
  picker: {
    height: 30,
    width: '100%',
    backgroundColor: 'orange',
  },
  label1: {
    position: 'absolute',
    left: 0,
    top: 0,
    fontSize: 16,
    color: '#858587',
  },
});

export default LoginDetails;

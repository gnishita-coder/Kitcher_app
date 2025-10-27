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
  Alert,
} from 'react-native';
import {Picker} from '@react-native-community/picker';
import axios from 'axios';

const DeliveryAddressDetail = ({navigation}: any) => {
  const [isFocused1, setIsFocused1] = useState(false);
  const [address, setAddressName] = useState('');
  const [isFocused2, setIsFocused2] = useState(false);
  const [city, setCity] = useState('');

  const [isFocused3, setIsFocused3] = useState(false);
  const [street_address, setStreetAddress] = useState('');
  const [isFocused4, setIsFocused4] = useState(false);
  const [zip_code, setZipCode] = useState('');

  const [selectedValue, setSelectedValue] = useState(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [addressError, setAddressNameError] = useState(false);
  const [cityError, setCityError] = useState(false);
  const [street_addressError, setStreetAddressError] = useState(false);
  const [zip_codeError, setZipCodeError] = useState(false);

  const pickerRef = useRef<any>(null);

  const handlePickerChange = (itemValue: any) => {
    setSelectedValue(itemValue);

    setCity(itemValue);
  };

  const handleOptionPress = (value: any) => {
    setCity(value);
    setSelectedItem(value);
    setPickerOpen(false);
  };

  const handleTextInputBlur = () => {
    setIsFocused3(false);
    setPickerOpen(false);
  };

  const handleTextInputFocus = () => {
    setIsFocused3(true);
    setPickerOpen(true);
    if (pickerRef.current) {
      pickerRef.current.focus();
    }
  };

  const streetInputRef = useRef<TextInput>(null);
  const cityInputRef = useRef<TextInput>(null);

  const zipCodeInputRef = useRef<TextInput>(null);

  const saveData = async () => {
    let errorMessage = '';

    if (!address) {
      setAddressNameError(true);
      errorMessage += 'Address is empty, ';
    } else {
      setAddressNameError(false);
    }

    if (!city) {
      setCityError(true);
      errorMessage += 'City is empty, ';
    } else {
      setCityError(false);
    }

    if (!street_address) {
      setStreetAddressError(true);
      errorMessage += 'Street address is empty, ';
    } else {
      setStreetAddressError(false);
    }

    if (!zip_code) {
      setZipCodeError(true);
      errorMessage += 'Zip Code is empty, ';
    } else {
      setZipCodeError(false);
    }

    if (errorMessage !== '') {
      console.error('Error:', errorMessage);
      return;
    }

    try {
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/signup_details',

        {
          firstname: 'firstname',
          lastname: 'lastname',
          email: 'email',
          password: 'password',
          country_code: '+91',
          phone_number: 'phone_number',
          role: 'role',
          address,
          zip_code,
          city,
          street_address,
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
          name_of_establishment: 'name_of_establishment',
          directorid_no: 'directorid_no',
          ingredients_used: 'ingredients_used',
        },
      );

      if (response.status === 200) {
        console.log('Status Code 200');
      } else {
        console.error('Status code:', response.status);
        console.error('Data save failed:', response.data);
      }
    } catch (error: any) {
      console.error('Status code 400:', error.message);
    }
  };
  const handleNextButtonPress = async () => {
 
    if (!address || !city || !street_address || !zip_code) {
    
      setAddressNameError(!address);
      setCityError(!city);
      setStreetAddressError(!street_address);
      setZipCodeError(!zip_code);
     
      return;
    }
  
   
    await saveData();
  
    navigation.navigate('RegistrationDetails');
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
          onPress={() => navigation.navigate('UserDetails')}
          style={{marginTop: 10, marginLeft: 10}}>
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
            marginLeft: 60,
            marginTop: 5,
          }}>
          Delivery address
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
              marginTop: -35,
              width: '100%',
              height: 750,
            }}>
            {/* Address name */}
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
                  (isFocused1 || address !== '') && styles.labelFocused,
                ]}>
                Address name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused1 || address !== '') && styles.inputFocused,
                ]}
                value={address}
              //  onChangeText={setAddressName}
              onChangeText={(text) => {
                setAddressName(text);
                setAddressNameError(false);  
              }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused1(true)}
                onBlur={() => setIsFocused1(false)}
                autoFocus={false}
                onSubmitEditing={() => streetInputRef.current?.focus()}
              />

              {addressError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter a valid Address,{' '}
                </Text>
              )}
            </View>

            {/*Street Address  */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                top: 145,
                backgroundColor: 'white',
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused2 || street_address !== '') && styles.labelFocused,
                ]}>
                Street Address
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused2 || street_address !== '') && styles.inputFocused,
                ]}
                value={street_address}
             //   onChangeText={setStreetAddress}
             onChangeText={(text) => {
              setStreetAddress(text);
              setStreetAddressError(false);  
            }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused2(true)}
                onBlur={() => setIsFocused2(false)}
                autoFocus={false}
                ref={streetInputRef}
                onSubmitEditing={() => cityInputRef.current?.focus()}
              />

              {street_addressError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter a valid Street address,{' '}
                </Text>
              )}
            </View>

            {/* City */}

            <View style={{width: '90%', position: 'absolute', top: 240}}>
              <TouchableOpacity onPress={handleTextInputFocus}>
                <Text
                  style={[
                    styles.label,
                    (isFocused3 || city !== '') && styles.labelFocused,
                  ]}>
                  City
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    (isFocused3 || city !== '') && styles.inputFocused,
                  ]}
                  value={city}
               //   onChangeText={setCity}
               onChangeText={(text) => {
                setCity(text);
                setCityError(false);  
                            }}
                  placeholder=" "
                  underlineColorAndroid="transparent"
                  onFocus={handleTextInputFocus}
                  onBlur={handleTextInputBlur}
                  ref={cityInputRef}
                  editable={false}
                  onSubmitEditing={() => zipCodeInputRef.current?.focus()}
                />
                <Image
                  style={{
                    width: 30,
                    height: 30,
                    position: 'absolute',
                    right: 0,
                    top: 20,
                  }}
                  source={require('../assets/down.png')}
                />

                {cityError && (
                  <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                    Please select City,{' '}
                  </Text>
                )}
              </TouchableOpacity>

              {pickerOpen && (
                <View style={styles.pickerContainer}>
                  <TouchableOpacity
                    onPress={() => handleOptionPress('Valletta')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Valletta' && styles.selectedOption,
                      ]}>
                      Valletta
                    </Text>
                    {selectedItem === 'Valletta' && (
                      <Image
                        source={require('../assets/check.png')}
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleOptionPress('Sliema')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Sliema' && styles.selectedOption,
                      ]}>
                      Sliema
                    </Text>
                    {selectedItem === 'Sliema' && (
                      <Image
                        source={require('../assets/check.png')}
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleOptionPress('Zebbug')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Zebbug' && styles.selectedOption,
                      ]}>
                      Zebbug
                    </Text>
                    {selectedItem === 'Zebbug' && (
                      <Image
                        source={require('../assets/check.png')}
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Zip code */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',

                top: pickerOpen ? 380 : 335,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused4 || zip_code !== '') && styles.labelFocused,
                ]}>
                Zip code
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused4 || zip_code !== '') && styles.inputFocused,
                ]}
                value={zip_code}
               // onChangeText={setZipCode}
               onChangeText={(text) => {
                setZipCode(text);
                setZipCodeError(false);  
              }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused4(true)}
                onBlur={() => setIsFocused4(false)}
                ref={zipCodeInputRef}
              />

              {zip_codeError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter a valid Zip Code,{' '}
                </Text>
              )}
            </View>

            <TouchableOpacity
              onPress={handleNextButtonPress}
              style={{
                width: '85%',
                height: 55,
                borderColor: '#DA5466',
                borderWidth: 1,
                borderRadius: 10,
                alignSelf: 'center',
                position:'absolute',
                bottom: pickerOpen ? 20 : 40,
              }}>
              <Text
                style={{
                  color: '#DA5466',
                  fontSize: 14,
                  fontWeight: '700',
                  textAlign: 'center',
                  top: 15,
                }}>
                Next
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
    shadowColor: '#000',
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
    backgroundColor: 'white',
    borderRadius: 8,
    bottom: 6,
    height: 105,
  },
  picker: {
    height: 30,
    width: '100%',
    backgroundColor: 'orange',
    color: 'gray',
  },

  option: {
    paddingVertical: 6,
    left: 20,
    color: '#111827',
    fontSize: 15,
  },
  selectedOption: {
    backgroundColor: '#F9FAFB',
    // backgroundColor: 'red',
    paddingLeft: 20,
    paddingRight: 20,
    left: 0,
    top: 0,
  },
  checkmarkImage: {
    width: 16,
    height: 16,
    position: 'absolute',
    right: 10,
    top: 8,

    marginLeft: 5,
  },
});

export default DeliveryAddressDetail;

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
import axios from 'axios';

const RegistrationDetailsTwo = ({navigation}: any) => {
  const [isFocused1, setIsFocused1] = useState(false);
  const [legal_name, setCompanyName] = useState('');
  const [isFocused2, setIsFocused2] = useState(false);
  const [type_of_registration, setRegistration] = useState('');
  const [isFocused3, setIsFocused3] = useState(false);
  const [company_number, setCompanyNumber] = useState('');
  const [isFocused4, setIsFocused4] = useState(false);
  const [vat_number, setVATNumber] = useState('');
  const [isFocused5, setIsFocused5] = useState(false);
  const [director_fullname, setDirectorName] = useState('');
  const [isFocused6, setIsFocused6] = useState(false);
  const [directorid_no, setDirectorID] = useState('');
  const [selectedValue, setSelectedValue] = useState(null);
  const [showPlaceholder, setShowPlaceholder] = useState(true);
  const [pickerOpen, setPickerOpen] = useState(false);
  const pickerRef = useRef<any>(null);
  const [value, setValue] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const [legal_nameError , setCompanyNameError] = useState(false)
  const [type_of_registrationError, setRegistrationError] = useState(false)
  const [company_numberError, setCompanyNumberError] = useState(false)
  const [vat_numberError, setVATNumberError] = useState(false)
  const [director_fullnameError, setDirectorNameError] = useState(false)
  const [directorid_noError, setDirectorIDError] = useState(false)
 



  const handlePickerChange = (itemValue: string) => {
   
    setRegistration(itemValue);
  };




  const handleOptionPress = (value: any) => {
    setRegistration(value);
    setSelectedItem(value);
    setPickerOpen(false);
  };

  const handleTextInputBlur = () => {
    setIsFocused2(false);
    setPickerOpen(false);
  };

  const handleTextInputFocus = () => {
    setIsFocused2(true);
    setPickerOpen(true);
    if (pickerRef.current) {
      pickerRef.current.focus();
    }
  };

  const registrationInputRef = useRef<TextInput>(null);
  const companyNumberInputRef = useRef<TextInput>(null);
  const VATnumberInputRef = useRef<TextInput>(null);
  const directorNameInputRef = useRef<TextInput>(null);
  const directorIDInputRef = useRef<TextInput>(null);

  const saveData =async () => {
    let errorMessage = ''

    if(!legal_name) {
      setCompanyNameError(true)
      errorMessage += 'Company name is empty, '
    } else {
      setCompanyNameError(false)
    }

    if(!type_of_registration) {
      setRegistrationError(true)
      errorMessage += 'Registration is empty, '
    } else {
      setRegistrationError(false)
    }

    if(!company_number) {
      setCompanyNumberError(true)
      errorMessage += 'Company number is empty, '
    } else {
      setCompanyNumberError(false)
    }

    if(!vat_number) {
      setVATNumberError(true)
      errorMessage += 'Vat Number is empty, '
    } else {
      setVATNumberError(false)
    }

    if(!director_fullname) {
    setDirectorNameError(true)
      errorMessage += 'Director Name is empty, '
    } else {
      setDirectorNameError(false)
    }

    if(!directorid_no) {
      setDirectorIDError(true)
        errorMessage += 'Director ID is empty, '
      } else {
        setDirectorIDError(false)
      }

      if(errorMessage !== '') {
        console.error('Error:', errorMessage)
        return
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
            address:'address',
            zip_code:'zip_code',
            city:'city',
            street_address:'street_address',
            type_of_registration: 'type_of_registration',
            company_number: 'company_number',
            legal_name,
            company_size: 'company_size',
            vat_number: 'vat_number',
            type_of_establishment: 'type_of_establishment',
            categories: 'categories',
            cuisines: 'cuisines',
            device_id: 'device_id',
            director_fullname: 'director_fullname',
            name_of_establishment: 'name_of_establishment',
            directorid_no: 'directorid_no',
          }
        )

        if(response.status === 200) {
          console.log('Status code 200')
        } else {
          console.error('Status code:', response.status);
        console.error('Data save failed:', response.data);
        }
      } catch (error : any) {
        console.error('Status code 400:', error.message)
        
      }


  }

  const handleNextButtonPress = async () => {
    if (!legal_name || !type_of_registration || !company_number || !vat_number || !director_fullname || !directorid_no) {
      setCompanyNameError(!legal_name);
      setRegistrationError(!type_of_registration);
      setCompanyNumberError(!company_number);
      setVATNumberError(!vat_number);
      setDirectorNameError(!director_fullname);
      setDirectorIDError(!directorid_no);
    
      return;
    }
    
    await saveData();
    navigation.navigate('CompanyDetail2');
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
          onPress={() => navigation.navigate('DeliveryAddressDetail')}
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
            marginLeft: 50,
            marginTop: 5,
          }}>
          Registration details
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
              height: 850,
            }}>
            {/* Comapny name  */}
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
                  (isFocused1 || legal_name !== '') && styles.labelFocused,
                ]}>
                Company Name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused1 || legal_name !== '') && styles.inputFocused,
                ]}
                value={legal_name}
              //  onChangeText={setCompanyName}
              onChangeText={(text) => {
                setCompanyName(text);
                setCompanyNameError(false);
              }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused1(true)}
                onBlur={() => setIsFocused1(false)}
                autoFocus={false}
                onSubmitEditing={() => registrationInputRef.current?.focus()}
              />

{legal_nameError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter a valid Comapny name,{' '}
                </Text>
              )}
            </View>

         

             {/* Type of Registration */}
             <View style={{width: '90%', position: 'absolute', top: 150}}>
              <TouchableOpacity onPress={handleTextInputFocus}>
                <Text
                  style={[
                    styles.label,
                    (isFocused2 || type_of_registration !== '') && styles.labelFocused,
                  ]}>
                  Type of Registration
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    (isFocused2 || type_of_registration !== '') && styles.inputFocused,
                  ]}
                  value={type_of_registration}
                //  onChangeText={setRegistration}
                onChangeText={(text) => {
                  setRegistration(text);
                  setRegistrationError(false);
                }}
                  placeholder=" "
                  underlineColorAndroid="transparent"
                  onFocus={handleTextInputFocus}
                  onBlur={handleTextInputBlur}
                  ref={registrationInputRef}
                  editable={false} 
                onSubmitEditing={() => companyNumberInputRef.current?.focus()}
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

{type_of_registrationError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please select Type of Registration ,{' '}
                </Text>
              )}
              </TouchableOpacity>

              {pickerOpen && (
                <View style={styles.pickerContainer}>
                  <TouchableOpacity onPress={() => handleOptionPress('1')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === '1' && styles.selectedOption,
                      ]}>
                      1
                    </Text>
                    {selectedItem === '1' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => handleOptionPress('2')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === '2' && styles.selectedOption,
                      ]}>
                      2
                    </Text>
                    {selectedItem === '2' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>

                  <TouchableOpacity onPress={() => handleOptionPress('3')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === '3' && styles.selectedOption,
                      ]}>
                      3
                    </Text>
                    {selectedItem === '3' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>

           
                </View>
              )}
            </View>


            {/* Company Number  */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                
                top: pickerOpen ? 290 : 240,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused3 || company_number !== '') && styles.labelFocused,
                ]}>
               Company No. (Optional)
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused3 || company_number !== '') && styles.inputFocused,
                ]}
                value={company_number}
              //  onChangeText={setCompanyNumber}
              onChangeText={(text) => {
                setCompanyNumber(text);
                setCompanyNumberError(false);
              }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused3(true)}
                onBlur={() => setIsFocused3(false)}
                ref={companyNumberInputRef}
                onSubmitEditing={() => VATnumberInputRef.current?.focus()}
              />

{company_numberError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter valid Company number ,{' '}
                </Text>
              )}
            </View>

            {/* VAT Number */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                
                top: pickerOpen ? 390 : 335,
                
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused4 || vat_number !== '') && styles.labelFocused,
                ]}>
                VAT Number
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused4 || vat_number !== '') && styles.inputFocused,
                ]}
                value={vat_number}
            //    onChangeText={setVATNumber}
            onChangeText={(text) => {
              setVATNumber(text);
              setVATNumberError(false);
            }}
                placeholder={isFocused4 || vat_number !== '' ? 'MT-000000' : ''}
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused4(true)}
                onBlur={() => setIsFocused4(false)}
                placeholderTextColor={'#B1B1B5'}
                ref={VATnumberInputRef}
                onSubmitEditing={() => directorNameInputRef.current?.focus()}
              />


{vat_numberError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please enter valid Vat Number ,{' '}
                </Text>
              )}
            </View>

            {/* Director Full Name */}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
                
                top: pickerOpen ? 490 : 430,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused5 || director_fullname !== '') && styles.labelFocused,
                ]}>
                Director Full Name
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused5 || director_fullname !== '') && styles.inputFocused,
                ]}
                value={director_fullname}
              //  onChangeText={setDirectorName}
              onChangeText={(text) => {
                setDirectorName(text);
                setDirectorNameError(false);
              }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused5(true)}
                onBlur={() => setIsFocused5(false)}
                ref={directorNameInputRef}
                onSubmitEditing={() => directorIDInputRef.current?.focus()}
              />


{director_fullnameError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter valid Director Full name ,{' '}
                </Text>
              )}
            </View>

            {/* Director ID No.*/}
            <View
              style={{
                width: '90%',
                alignSelf: 'center',
                position: 'absolute',
               
                top: pickerOpen ? 590 : 530,
              }}>
              <Text
                style={[
                  styles.label,
                  (isFocused6 || directorid_no !== '') && styles.labelFocused,
                ]}>
                Director ID No.
              </Text>
              <TextInput
                style={[
                  styles.input,
                  (isFocused6 || directorid_no !== '') && styles.inputFocused,
                ]}
                value={directorid_no}
              //  onChangeText={setDirectorID}
              onChangeText={(text) => {
                setDirectorID(text);
                setDirectorIDError(false);
              }}
                placeholder=" "
                underlineColorAndroid="transparent"
                onFocus={() => setIsFocused6(true)}
                onBlur={() => setIsFocused6(false)}
                ref={directorIDInputRef}
              />


{directorid_noError && (
                <Text style={{color: '#DA5466', marginLeft: 0, fontSize: 10}}>
                  Please Enter valid Director number ,{' '}
                </Text>
              )}
            </View>

            <TouchableOpacity
            //  onPress={() => navigation.navigate('CompanyDetail2')}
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
    fontWeight:'400'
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
    marginTop: 16,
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
    shadowColor: '#000',
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 3,
    backgroundColor: 'white',
    borderRadius: 8,
    bottom: 6,
    height:106
  },
  picker: {
    height: 30,
    width: '100%',
    backgroundColor: 'orange',
  },
  option: {
    paddingVertical: 6,
    left: 15,
    color: '#111827',
    fontSize: 15,
    top:0
  },
  selectedOption: {
    backgroundColor: '#F9FAFB',
   // backgroundColor: 'red',
   paddingLeft:20,
   paddingRight:20,
   left: 0,
   top:0
 },
 checkmarkImage: {
   width: 16,
   height: 16,
   position: 'absolute',
   right: 10,
   top: 18,

   marginLeft: 5,
 },
});

export default RegistrationDetailsTwo;

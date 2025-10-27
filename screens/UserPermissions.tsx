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
import axios from 'axios';

const CompanyDetail = ({navigation}: any) => {
  const [isFocused1, setIsFocused1] = useState(false);
  const [role , setRole] = useState('');
  const [isFocused2, setIsFocused2] = useState(false);
  const [userAccess, setUserAccess] = useState('');
  

  const [pickerOpen1, setPickerOpen1] = useState(false);
  const [pickerOpen2, setPickerOpen2] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [roleError, setRoleError] = useState(false);
  const [userAccessError, setUserAccessError] = useState(false);


  const roleInputRef = useRef<TextInput>(null);
  const userAccessInputRef = useRef<TextInput>(null);
  

  const handleOptionPress = (value: any, picker: string) => {
    switch (picker) {
      case 'role':
        setRole(value);
        setPickerOpen1(false); 
         setSelectedItem(value);
        break;
      case 'userAccess':
        setUserAccess(value);
        setPickerOpen2(false);
        setSelectedItem(value);
        break;
     
      default:
        break;
    }
  };

  const handleTextInputBlur = () => {
    setIsFocused1(false);
    setIsFocused2(false);
    
  };

  const handleTextInputFocus = (picker: string) => {
    switch (picker) {
      case 'role':
        setIsFocused1(true);
        setIsFocused2(false);
       
        setPickerOpen1(true);
        setPickerOpen2(false);
        
        break;
      case 'userAccess':
        setIsFocused1(false);
        setIsFocused2(true);
      
        setPickerOpen1(false);
        setPickerOpen2(true);
      
        break;
    
      default:
        break;
    }
  };

  const saveData = async () => {
    let errorMessage = '';

   

   

    if (!role) {
      setRoleError(true);
      errorMessage += 'Role is empty, ';
    } else {
      setRoleError(false);
    }


    if (!userAccess) {
      setUserAccessError(true);
      errorMessage += 'User Accesss is empty, ';
    } else {
      setUserAccessError(false);
    }

    if (errorMessage !== '') {
      console.error('Error:', errorMessage);
      return;
    }

    try {
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/signup_details',
        {
          firstname:'firstname',
          lastname:'lastname',
          email:'email',
          password:'password',
          country_code: '+91',
          phone_number: 'phone_number',
          role,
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
          ingredients_used:'ingredients_used',
          userAccess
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

 
    navigation.navigate('Settings'); 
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
          borderBottomColor:'#f5f5f5', borderBottomWidth:1
        }}>

         
        <TouchableOpacity
          onPress={() => navigation.navigate('JohnScott')}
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
          User permissions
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
              height: 720,
            }}>
            {/*Role */}
            <View style={{width: '90%', position: 'absolute', top: 55}}>
              <TouchableOpacity
                onPress={() => handleTextInputFocus('role')}>
                <Text
                  style={[
                    styles.label,
                    (isFocused1 || role !== '') && styles.labelFocused,
                  ]}>
                  Role 
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    (isFocused1 || role !== '') && styles.inputFocused,
                  ]}
                  value={role}
                  onChangeText={setRole}
                  placeholder=" "
                  underlineColorAndroid="transparent"
                  onFocus={() => handleTextInputFocus('role')}
                  onBlur={handleTextInputBlur}
                  ref={roleInputRef}
                  editable={false}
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
                 {roleError && (
                  <Text
                    style={{
                      color: '#DA5466',
                      marginLeft: 0,
                      fontSize: 10,
                      marginTop: 2,
                    }}>
                    Please select Role,{' '}
                  </Text>
                )}
              </TouchableOpacity>

                 {pickerOpen1 && (
                <View style={styles.pickerContainer}>
                  <TouchableOpacity  onPress={() => handleOptionPress('Select Role1', 'role')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Select Role1' && styles.selectedOption,
                      ]}>
                      Select Role1
                    </Text>
                    {selectedItem === 'Select Role1' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity
                   onPress={() => handleOptionPress('Select Role2', 'role')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Select Role2' && styles.selectedOption,
                      ]}>
                      Select Role2
                    </Text>
                    {selectedItem === 'Select Role2' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                 
               
                </View>
              )}
            </View>

            {/* userAccess */}
            <View
              style={{
                width: '90%',
                position: 'absolute',
                top: pickerOpen2 ? 140 : pickerOpen1 ? 200 : 155,
              }}>
              <TouchableOpacity
                onPress={() => handleTextInputFocus('userAccess')}>
                <Text
                  style={[
                    styles.label,
                    (isFocused2 || userAccess !== '') && styles.labelFocused,
                  ]}>
                  User Access
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    (isFocused2 || userAccess !== '') && styles.inputFocused,
                  ]}
                  value={userAccess}
                  onChangeText={setUserAccess}
                  placeholder=" "
                  underlineColorAndroid="transparent"
                  onFocus={() => handleTextInputFocus('userAccess')}
                  onBlur={handleTextInputBlur}
                  ref={userAccessInputRef}
                  editable={false}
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
                 {userAccessError && (
                  <Text
                    style={{
                      color: '#DA5466',
                      marginLeft: 0,
                      fontSize: 10,
                      marginTop: 2,
                    }}>
                    Please select User Access,{' '}
                  </Text>
                )}
              </TouchableOpacity>
              {pickerOpen2 && (
                <View style={styles.pickerContainer}>
                  <TouchableOpacity  onPress={() => handleOptionPress('Pizzeria 01, Pizzeria 02', 'userAccess')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Pizzeria 01, Pizzeria 02' && styles.selectedOption,
                      ]}>
                      Pizzeria 01, Pizzeria 02
                    </Text>
                    {selectedItem === 'Pizzeria 01, Pizzeria 02' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                  <TouchableOpacity
                   onPress={() => handleOptionPress('Pizzeria 03, Pizzeria 04', 'userAccess')}>
                    <Text
                      style={[
                        styles.option,
                        selectedItem === 'Pizzeria 03, Pizzeria 04' && styles.selectedOption,
                      ]}>
                      Pizzeria 03, Pizzeria 04
                    </Text>
                    {selectedItem === 'Pizzeria 03, Pizzeria 04' && (
                      <Image
                        source={require('../assets/check.png')} 
                        style={styles.checkmarkImage}
                      />
                    )}
                  </TouchableOpacity>
                 
               
                </View>
              )}
            </View>

     

       

            <TouchableOpacity
           //   onPress={() => navigation.navigate('Settings')}
           onPress={handleNextButtonPress}
              style={{
                width: '85%',
                height: 55,
                borderColor: '#DA5466',
                borderWidth: 1,
                borderRadius: 10,
                alignSelf: 'center',
                marginTop: 650,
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
    fontSize: 15,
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
    marginTop: 18,
    fontSize: 15,
  },
  inputFocused: {
    borderBottomColor: '#DA5466',
    color: '#191C1F',
    fontSize: 16,
  },
  dropdownIcon: {
    width: 30,
    height: 30,
    position: 'absolute',
    right: 0,
    top: 8,
  },
  pickerContainer: {
    shadowColor: '#000',
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
    backgroundColor: 'white',
    borderRadius: 8,
    bottom: 6,
    height:85
  },
  picker: {
    height: 30,
    width: '100%',
    backgroundColor: 'white',
    color: 'gray',
  },
  option: {
    paddingVertical: 7,
    left: 20,
    color: '#111827',
    fontSize: 15,
    top:6
  },
  selectedOption: {
    backgroundColor: '#F9FAFB',
    // backgroundColor: 'red',
    paddingLeft: 20,
    paddingRight: 20,
    left: 0,
    top: 10,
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

export default CompanyDetail;

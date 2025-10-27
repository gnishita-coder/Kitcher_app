import axios from 'axios';
import React, {useEffect, useRef, useState} from 'react';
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
import {CheckBox} from 'react-native-elements';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';

const CompanyDetail2 = ({navigation}: any) => {
  const [selectedIngredientsCount, setSelectedIngredientsCount] = useState(0);
  const [isFocused1, setIsFocused1] = useState(false);
  const [company_size, setCompanySize] = useState('');
  const [isFocused2, setIsFocused2] = useState(false);
  const [type_of_establishment, setEstablishment] = useState('');
  const [isFocused3, setIsFocused3] = useState(false);

  const [isFocused4, setIsFocused4] = useState(false);

  const [cuisines, setCuisines] = useState<string[]>([]);

  const [company_sizeError, setCompanySizeError] = useState(false);
  const [type_of_establishmentError, setEstablishmentError] = useState(false);
  const [cuisinesError, setCuisineError] = useState(false);
  const [ingredients_usedError, setIngredientsUsedError] = useState(false);

  const [pickerOpen1, setPickerOpen1] = useState(false);
  const [pickerOpen2, setPickerOpen2] = useState(false);
  const [pickerOpen3, setPickerOpen3] = useState(false);

  const [companySizes, setCompanySizes] = useState<string[]>([]);
  const companySizeInputRef = useRef<TextInput>(null);
  const establishmentInputRef = useRef<TextInput>(null);
  const cuisineInputRef = useRef<TextInput>(null);
  const ingredientsUsedInputRef = useRef<TextInput>(null);

  const [companySizeOptions, setCompanySizeOptions] = useState<string[]>([]);
  const [establishmentOptions, setEstablishmentOptions] = useState<string[]>(
    [],
  );

  const [cuisinesOptions, setCuisinesOptions] = useState<string[]>([]);

  const [selectedEstablishment, setSelectedEstablishment] = useState<string[]>(
    [],
  );

  const [selectedCuisines, setSelectedCuisines] = useState<string[]>([]);

  const [ingredients_used, setIngredientsUsed] = useState<string>('');

  const [pickerOpen4, setPickerOpen4] = useState(false);

  const [topPosition, setTopPosition] = useState(55);

  const [ingredientsOptions, setIngredientsOptions] = useState([]);

  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [selectedItem, setSelectedItem] = useState<string[]>([]);

  const handleOptionPress = (value: string, picker: string) => {
    switch (picker) {
      case 'company_size':
        setSelectedItem([value]);
        setCompanySize(value);
        setPickerOpen1(false);
        break;
      case 'type_of_establishment':
        const updatedEstablishment = selectedEstablishment.includes(value)
          ? selectedEstablishment.filter(item => item !== value)
          : [...selectedEstablishment, value];
        setSelectedEstablishment(updatedEstablishment);
        setEstablishment(updatedEstablishment.join(', '));
        setSelectedItem(updatedEstablishment);

        if (updatedEstablishment.length >= 3) {
          setPickerOpen2(false);
        }
        break;

      case 'cuisines':
        const updatedCuisines = cuisines.includes(value)
          ? cuisines.filter(item => item !== value)
          : [...cuisines, value];
        setCuisines(updatedCuisines);

        const updatedCuisineSelectedItem = updatedCuisines;
        setSelectedItem(updatedCuisineSelectedItem);

        if (updatedCuisines.length >= 3) {
          setPickerOpen3(false);
        }
        break;

      case 'ingredientsUsed':
        const updatedIngredients = selectedIngredients.includes(value)
          ? selectedIngredients.filter(item => item !== value)
          : [...selectedIngredients, value];
        setSelectedIngredients(updatedIngredients);

        const updatedIngredientsSelectedItem = updatedIngredients.join(', ');
        setSelectedItem([updatedIngredientsSelectedItem]);

        if (updatedIngredients.length >= 3) {
          setPickerOpen4(false);
        }
        break;

      default:
        break;
    }
  };

  const handleTextInputBlur = () => {
    setIsFocused1(false);
    setIsFocused2(false);
    setIsFocused3(false);
    setIsFocused4(false);
  };

  const handleTextInputFocus = (picker: string) => {
    switch (picker) {
      case 'company_size':
        setIsFocused1(true);
        setIsFocused2(false);
        setIsFocused3(false);
        setIsFocused4(false);
        setPickerOpen1(true);
        setPickerOpen2(false);
        setPickerOpen3(false);
        setPickerOpen4(false);
        setTopPosition(55);
        break;
      case 'type_of_establishment':
        setIsFocused1(false);
        setIsFocused2(true);
        setIsFocused3(false);
        setIsFocused4(false);
        setPickerOpen1(false);
        setPickerOpen2(true);
        setPickerOpen3(false);
        setPickerOpen4(false);
        setTopPosition(pickerOpen1 ? 140 : 230);
        break;
      case 'cuisines':
        setIsFocused1(false);
        setIsFocused2(false);
        setIsFocused3(true);
        setIsFocused4(false);
        setPickerOpen1(false);
        setPickerOpen2(false);
        setPickerOpen3(true);
        setPickerOpen4(false);
        setTopPosition(pickerOpen2 ? 360 : 320);
        break;
      case 'ingredients_used':
        setIsFocused1(false);
        setIsFocused2(false);
        setIsFocused3(false);
        setIsFocused4(true);
        setPickerOpen1(false);
        setPickerOpen2(false);
        setPickerOpen3(false);
        setPickerOpen4(true);
        setTopPosition(pickerOpen3 ? 430 : 350);
        break;
      default:
        break;
    }
  };

  const saveData = async () => {
    let errorMessage = '';

    if (!company_size) {
      setCompanySizeError(true);
      errorMessage += 'Company Size is empty, ';
    } else {
      setCompanySizeError(false);
    }

    if (!type_of_establishment) {
      setEstablishmentError(true);
      errorMessage += ' Establishmentment  is empty, ';
    } else {
      setEstablishmentError(false);
    }

    if (!cuisines) {
      setCuisineError(true);
      errorMessage += ' Cuisine  is empty, ';
    } else {
      setCuisineError(false);
    }

    if (!ingredients_used) {
      setIngredientsUsedError(true);
      errorMessage += ' Ingredients Used  is empty, ';
    } else {
      setIngredientsUsedError(false);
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
          address: 'address',
          zip_code: 'zip_code',
          city: 'city',
          street_address: 'street_address',
          type_of_registration: 'type_of_registration',
          company_number: 'company_number',
          legal_name: 'legal_name',
          company_size,
          vat_number: 'vat_number',
          type_of_establishment,
          categories: 'categories',
          cuisines,
          device_id: 'device_id',
          director_fullname: 'director_fullname',
          name_of_establishment: 'name_of_establishment',
          directorid_no: 'directorid_no',
          ingredients_used,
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
    let isError = false;
  
 
    if (!company_size) {
      setCompanySizeError(true);
      isError = true;
    } else {
      setCompanySizeError(false);
    }
  
    if (!type_of_establishment) {
      setEstablishmentError(true);
      isError = true;
    } else {
      setEstablishmentError(false);
    }
  
    if (cuisines.length === 0) {
      setCuisineError(true);
      isError = true;
    } else {
      setCuisineError(false);
    }
  
    if (selectedIngredients.length === 0) {
      setIngredientsUsedError(true);
      isError = true;
    } else {
      setIngredientsUsedError(false);
    }
  
   
    if (isError) {
      return;
    }
  
  
    await saveData();
    navigation.navigate('UserDetails');
  };
  

  const renderOptions = (options: string[], picker: string) => {
    switch (picker) {
      case 'company_size':
        return companySizeOptions.map((option, index) => (
          <TouchableOpacity
            key={option}
            onPress={() => handleOptionPress(option, picker)}
            style={styles.optionContainer}>
            <Text style={styles.option}>{option}</Text>
            {selectedItem.includes(option) ? (
              <Image
                source={require('../assets/checkbox/checked.png')}
                style={{
                  width: 19,
                  height: 19,
                  position: 'absolute',
                  right: 10,
                  top: 13,
                  backgroundColor: 'white',
                }}
              />
            ) : (
              <View
                style={{
                  width: 18.5,
                  height: 18.5,
                  borderWidth: 1.5,
                  borderColor: '#808080',
                  borderRadius: 3,
                  justifyContent: 'center',
                  alignItems: 'center',
                  position: 'absolute',
                  right: 10,
                  top: 13,
                }}
              />
            )}
          </TouchableOpacity>
        ));

      case 'type_of_establishment':
        return (
          <ScrollView style={{maxHeight: 150}} nestedScrollEnabled={true}>
            {establishmentOptions.map((option, index) => (
              <TouchableOpacity
                key={`${picker}_${index}`}
                onPress={() => handleOptionPress(option, picker)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 0,
                  backgroundColor: 'white',
                  
                }}>
                <Text style={styles.option}>{option}</Text>
                {selectedItem.includes(option) ? (
                  <Image
                    source={require('../assets/checkbox/checked.png')}
                    style={{
                      width: 19,
                      height: 19,
                      position: 'absolute',
                      right: 10,
                      top: 10,
                      backgroundColor: 'white',
                    }}
                  />
                ) : (
                  <View
                    style={{
                      width: 18.5,
                      height: 18.5,
                      borderWidth: 1.5,
                      borderColor: '#808080',
                      borderRadius: 3,
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'absolute',
                      right: 10,
                      top: 10,
                    }}
                  />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        );

      case 'cuisines':
        return (
          <ScrollView style={{maxHeight: 150}} nestedScrollEnabled={true}>
            {cuisinesOptions.map((option, index) => (
              <TouchableOpacity
                key={`${picker}_${index}`}
                onPress={() => handleOptionPress(option, picker)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 0,
                  backgroundColor: 'white',
                }}>
                <Text style={styles.option}>{option}</Text>
                {selectedItem.includes(option) ? (
                  <Image
                    source={require('../assets/checkbox/checked.png')}
                    style={{
                      width: 19,
                      height: 19,
                      position: 'absolute',
                      right: 10,
                      top: 10,
                      backgroundColor: 'white',
                    }}
                  />
                ) : (
                  <View
                    style={{
                      width: 18.5,
                      height: 18.5,
                      borderWidth: 1.5,
                      borderColor: '#808080',
                      borderRadius: 3,
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'absolute',
                      right: 10,
                      top: 10,
                    }}
                  />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        );

      case 'ingredientsUsed':
        return (
          <ScrollView style={{maxHeight: 150}} nestedScrollEnabled={true}>
            {ingredientsOptions.map((option, index) => (
              <TouchableOpacity
                key={`${picker}_${index}`}
                onPress={() => handleOptionPress(option, picker)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 0,
                  backgroundColor: 'white',
                }}>
                <Text style={styles.option}>{option}</Text>

                {selectedIngredients.includes(option) ? (
                  <Image
                    source={require('../assets/checkbox/checked.png')} 
                    style={{
                      width: 19,
                      height: 19,
                      position: 'absolute',
                      right: 10,
                      top: 10,
                      backgroundColor: 'white',
                    }}
                  />
                ) : (
                  <View
                    style={{
                      width: 18.5,
                      height: 18.5,
                      borderWidth: 1.5,
                      borderColor: '#808080',
                      borderRadius: 3,
                      justifyContent: 'center',
                      alignItems: 'center',
                      position: 'absolute',
                      right: 10,
                      top: 10,
                    }}
                  />
                )}
              </TouchableOpacity>
            ))}
          </ScrollView>
        );

      default:
        return null;
    }
  };

  useEffect(() => {
    const fetchCompanySizes = async () => {
      try {
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/company_sizes',
        );
        const sizes = response.data.companySizelist.map(
          (item: {company_size: any}) => item.company_size,
        );
        setCompanySizeOptions(sizes);
      } catch (error: any) {
        console.error('Error fetching company sizes:', error.message);
      }
    };

    fetchCompanySizes();
  }, []);

  useEffect(() => {
    const fetchEstablishmentTypes = async () => {
      try {
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/establishment_types',
        );

        console.log('Response data:', response.data);

        const establishmentTypes = response.data.EstablishmentTypeList.map(
          (item: {establishment_type: string}) => item.establishment_type,
        );

        console.log('Establishment types:', establishmentTypes);

        setEstablishmentOptions(establishmentTypes);
      } catch (error) {
        console.error('Error fetching Establishment types:', error);
      }
    };

    fetchEstablishmentTypes();
  }, []);

  useEffect(() => {
    const fetchCuisinesList = async () => {
      try {
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/dishes_list',
        );

        console.log('Response data:', response.data);

        const cuisinesList = response.data.data.map(
          (item: {dish_name: string}) => item.dish_name,
        );

        setCuisinesOptions(cuisinesList);
      } catch (error) {
        console.error('Error fetching cuisines:', error);
      }
    };

    fetchCuisinesList();
  }, []);

  useEffect(() => {
    const fetchIngredientsList = async () => {
      try {
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/category',
        );

        console.log('Response data:', response.data);

        const ingredientsList = response.data.categoryList.map(
          (item: any) => item.category_name,
        );

        setIngredientsOptions(ingredientsList);
      } catch (error) {
        console.error('Error fetching ingredients:', error);
      }
    };

    fetchIngredientsList();
  }, []);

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
          onPress={() => navigation.navigate('RegistrationDetails')}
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
          Company details
        </Text>
      </View>

      <ScrollView keyboardShouldPersistTaps="handled" style={{flex: 1}}>
        <KeyboardAvoidingView
          style={{flex: 1}}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 100}>
          <View style={{}}>
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
                backgroundColor: 'white',
                marginTop: -35,
                width: '100%',
                minHeight: 700,
              }}>
              {/* Company Size */}
              <View style={{width: '90%', marginTop: -300}}>
                <TouchableOpacity
                  onPress={() => handleTextInputFocus('company_size')}>
                  <Text
                    style={[
                      styles.label,
                      (isFocused1 || company_size !== '') &&
                        styles.labelFocused,
                    ]}>
                    Company Size
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      (isFocused1 || company_size !== '') &&
                        styles.inputFocused,
                    ]}
                    value={company_size}
                    placeholder=" "
                    underlineColorAndroid="transparent"
                    onFocus={() => handleTextInputFocus('company_size')}
                    onBlur={() => setIsFocused1(false)}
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
                </TouchableOpacity>
              </View>

              {/* Type of Establishment */}
              <View style={{width: '90%', marginTop: 20}}>
                <TouchableOpacity
                  onPress={() => handleTextInputFocus('type_of_establishment')}>
                  <Text
                    style={[
                      styles.label,
                      (isFocused2 || type_of_establishment !== '') &&
                        styles.labelFocused,
                    ]}>
                    Type of Establishment
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      (isFocused2 || type_of_establishment !== '') &&
                        styles.inputFocused,
                    ]}
                    value={type_of_establishment}
                    placeholder=" "
                    underlineColorAndroid="transparent"
                    onFocus={() =>
                      handleTextInputFocus('type_of_establishment')
                    }
                    onBlur={() => setIsFocused2(false)}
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
                </TouchableOpacity>
              </View>

              {/* Cuisine/s */}
              <View style={{width: '90%', marginTop: 20}}>
                <TouchableOpacity
                  onPress={() => handleTextInputFocus('cuisines')}>
                  <Text
                    style={[
                      styles.label,
                      (isFocused3 || cuisines.length > 0) &&
                        styles.labelFocused,
                    ]}>
                    Cuisine/s
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      (isFocused3 || cuisines.length > 0) &&
                        styles.inputFocused,
                    ]}
                    value={cuisines.join(', ')}
                    placeholder=" "
                    underlineColorAndroid="transparent"
                    onFocus={() => handleTextInputFocus('cuisines')}
                    onBlur={() => setIsFocused3(false)}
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
                </TouchableOpacity>
              </View>

              {/* Ingredients Used */}
              <View style={{width: '90%', marginTop: 20}}>
                <TouchableOpacity
                  onPress={() => handleTextInputFocus('ingredients_used')}>
                  <Text
                    style={[
                      styles.label,
                      (isFocused4 || ingredients_used !== '') &&
                        styles.labelFocused,
                    ]}>
                    Ingredients Used
                  </Text>
                  <TextInput
                    style={[
                      styles.input,
                      (isFocused4 || selectedIngredients.length > 0) &&
                        styles.inputFocused,
                    ]}
                    value={selectedIngredients.join(', ')}
                    placeholder=" "
                    underlineColorAndroid="transparent"
                    onFocus={() => handleTextInputFocus('ingredients_used')}
                    onBlur={() => setIsFocused4(false)}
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
                </TouchableOpacity>
              </View>

             {/* Picker Container */}
{(pickerOpen1 || pickerOpen2 || pickerOpen3 || pickerOpen4) && (
  <View>
    {pickerOpen1 && (
      <View style={{ position: 'absolute',
      shadowColor: '#000',
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.3,
      shadowRadius: 3,
      elevation: 8,
      backgroundColor: 'white',
      borderRadius: 8,
      height: 110,
      zIndex: 1,
      width: '90%',
      alignSelf: 'center',
     bottom:130,}}>
        {renderOptions(companySizeOptions, 'company_size')}
      </View>
    )}
    {pickerOpen2 && (
      <View style={{position: 'absolute',
      shadowColor: '#000',
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.3,
      shadowRadius: 3,
      elevation: 8,
      backgroundColor: 'white',
      borderRadius: 8,
      height: 150,
      zIndex: 1,
      width: '90%',
      alignSelf: 'center',
     bottom:10,}}>
        {renderOptions(establishmentOptions, 'type_of_establishment')}
      </View>
    )}
    {pickerOpen3 && (
      <View style={{position: 'absolute',
      shadowColor: '#000',
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.3,
      shadowRadius: 3,
      elevation: 8,
      backgroundColor: 'white',
      borderRadius: 8,
      height: 150,
      zIndex: 1,
      width: '90%',
      alignSelf: 'center',
     top:-80,}}>
        {renderOptions(cuisinesOptions, 'cuisines')}
      </View>
    )}
    {pickerOpen4 && (
      <View style={{position: 'absolute',
      shadowColor: '#000',
      shadowOffset: {width: 1, height: 1},
      shadowOpacity: 0.3,
      shadowRadius: 3,
      elevation: 8,
      backgroundColor: 'white',
      borderRadius: 8,
      height: 150,
      zIndex: 1,
      width: '90%',
      alignSelf: 'center',
     top:-5,}}>
        {renderOptions(selectedIngredients, 'ingredientsUsed')}
      </View>
    )}
  </View>
)}


<TouchableOpacity
              //  onPress={() => navigation.navigate('UserDetails')}
              onPress={handleNextButtonPress}
              style={{
                width: '85%',
                height: 55,
                borderColor: '#DA5466',
                borderWidth: 1,
                borderRadius: 10,
                alignSelf: 'center',
               position:'absolute',
               bottom:35
              }}>
              <Text
                style={{
                  color: '#DA5466',
                  fontSize: 14,
                  fontWeight: '700',
                  textAlign: 'center',
                  top: 15,
                }}>
                Sign Up
              </Text>
            </TouchableOpacity>

            </View>

          
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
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
  pickerContainer: {
    shadowColor: '#000',
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 3,
    backgroundColor: 'white',
    borderRadius: 8,
    bottom: 12,
    height: 100,
  },

  option: {
    paddingVertical: 5,
    left: 20,
    color: '#191C1F',
    fontSize: 15,
    top: 9,
  },
  selectedOption: {
    backgroundColor: 'white',
    paddingLeft: 10,
    paddingRight: 10,
    left: 0,
    top: 10,
    color: 'black',
  },
  checkmarkImage: {
    width: 19,
    height: 19,
    position: 'absolute',
    right: 12,
    top: 12,
    backgroundColor: 'white',
  },

  checkboxContainer: {
    width: 18.5,
    height: 18.5,
    borderWidth: 1.5,
    borderColor: '#808080',
    borderRadius: 3,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 281,
    marginTop: 15,
  },
  checkboxIcon: {
    width: 16,
    height: 16,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 0,

    color: 'black',
  },
});
export default CompanyDetail2;

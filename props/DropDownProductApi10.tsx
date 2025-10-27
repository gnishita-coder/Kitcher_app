import {
    View,
    Text,
    TouchableOpacity,
    Image,
    TextInput,
    FlatList,
    ScrollView,
    StyleSheet
  } from 'react-native';
  import React, {useRef, useState, useEffect} from 'react';

  import axios from 'axios';
  import AsyncStorage from '@react-native-async-storage/async-storage';
  
  const DropDownProductApi10 = () => {
    const [detailsClicked, setDetailsClicked] = useState(false);
    const [aboutBrandClicked, setAboutBrandClicked] = useState(false);
  
    const [aboutSupplierClicked, setAboutSupplierClicked] = useState(false);
  
    const [aboutIngredientsClicked, setAboutIngredientsClicked] = useState(false);
  
    const [aboutNutritionalClicked, setAboutNutritionalClicked] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [loading, setLoading] = useState(true);
  
    const [data, setProducts] = useState<any[]>([]);
    useEffect(() => {
      const fetchData = async () => {
        try {
         
          const storedData = await AsyncStorage.getItem('productDetails');
          if (storedData) {
       
            setProducts(JSON.parse(storedData));
          } else {
         
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/product_more_details',
              {
                user_id: '679',
                auth_token:
                  'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNjRlYTNjNTk4Y2FlMTE3OWYwNGIzYWVjYmMzNDE1NzQ0ZmY4NTVlMDdkZDRkMDRlZDAxMjA0YWU4MTYwNzI0MTlkYzA1NDY2NGMyNTQwZDgiLCJpYXQiOjE3MTY4MDI5NDcuNjg0NjI1LCJuYmYiOjE3MTY4MDI5NDcuNjg0NjI4LCJleHAiOjE3NDgzMzg5NDcuNjc5MDY0LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.rG4_BuOPVCXC1rNVbFsskB9y5dbTzbkHhDE2diDG_mxNzzK5PMLx-vO8KZLNfEAajLfJ7TW6JO8ujBBNl9gQ4RzW8xepRL7uvCbkb5VGyfMpntuMT_DN6yDMQkKjf4RKuVuOVFEo6-XPWsbjFk1xzs74D_boHLg-YIdMgmQzoDo3mZdSF92-GwcXVx56SQ0eYCToRZuQPkR_lO-PCcRBP-CTfgpVOogDbOuKEy0AIYdxUciIh77cwjCGJkv3iWUVd1S1gKbkIFltPFrSkS8SRXbNz2--GnVzTQWc1s2kJy9RRTA5MUBWzOHlYEEgfRFVr4jjO0FPxwcQzq0eto2pEyP1hS_9YI8oG3r7zaCcZmr8HKEo7Dq0fgCJvLwKB9VkML5TFzej27vzs1dRT4GiykLJcoQOYXRVPIfUstHyWZU0_t1a5OkaA4Y74fqqN7CBp2bxL2J8S7BoZwb0FWVtvhbtKVucGZ-pA9VinfAt55TaxQukxQY_Dr-431HSNZM430LyyGdVyAOWnSBwA965ryXsV-2_NGbhn22PsJuVHsSsIoxQKh-reTxTP5DU791M5LBWjARfwFv4vOZL6uNEs0V_0WJ7Pw-YA0bfmRXK6owS7JrwCJW_OSFnXhe_jJGAJt3FqM7m7d0NBmWhVobHf3EqO2MZx9esooBVyFA_Q-Q',
                device_id: '123456',
                product_id: '1562',
              }
            );
  
            console.log('Response Data:', response.data);
  
            if (
              response.data &&
              response.data.message === 'Success' &&
              response.data.data &&
              response.data.data.product_id
            ) {
              setProducts(response.data.data);
          
              await AsyncStorage.setItem(
                'productDetails',
                JSON.stringify(response.data.data)
              );
            } else {
              console.error('Invalid response format');
            }
          }
        } catch (error) {
          console.error('Error fetching data:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }, []);
  
    const handleToggle = (dropdown : any) => {
      setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    };
  
  
    const renderItem = ({item}: any) => (
      <View
      style={{
        flex: 1,
        paddingBottom: 20,
        bottom: 10,
        width: '100%',
        alignSelf: 'center',
      }}
    >
      {/* "DETAILS" dropdown */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => handleToggle('details')}
      >
        <Text style={styles.buttonText}>DETAILS</Text>
        <Image
          source={
            activeDropdown === 'details'
              ? require('../assets/productDetail/upload.png')
              : require('../assets/productDetail/dropdown.png')
          }
          style={styles.icon}
        />
      </TouchableOpacity>
      {activeDropdown === 'details' && (
        <View style={{width: '93%',
        height: 30,
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.15,
                shadowRadius: 1.0,
                elevation: 1,
                marginTop: -10,
    
                alignSelf: 'center',
    
                backgroundColor: 'white',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
                borderColor:'white',
                borderTopColor:'white',
                borderTopWidth:1}}>
          <View style={{ height: 20,
                width: 310,
                backgroundColor: 'white',
                alignSelf: 'center',}}>
            <Text style={styles.dropdownText}>{item.product_description}</Text>
          </View>
        </View>
      )}

      {/* "ABOUT THE BRAND" dropdown */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => handleToggle('aboutBrand')}
      >
        <Text style={styles.buttonText}>ABOUT THE BRAND</Text>
        <Image
          source={
            activeDropdown === 'aboutBrand'
              ? require('../assets/productDetail/upload.png')
              : require('../assets/productDetail/dropdown.png')
          }
          style={styles.icon}
        />
      </TouchableOpacity>
      {activeDropdown === 'aboutBrand' && (
        <View style={{  width: '93%',
        height: 50,
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.15,
                shadowRadius: 1.0,
                elevation: 1,
                marginTop: -10,
    
                alignSelf: 'center',
    
                backgroundColor: 'white',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
                borderColor:'white',
                borderTopColor:'white',
                borderTopWidth:1}}>
          <View style={{  height: 40,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',}}>
            <Text style={styles.dropdownText}>{item.brand_name}</Text>
          </View>
        </View>
      )}

      {/* SUPPLIER DETAILS */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => handleToggle('aboutSupplier')}
      >
        <Text style={styles.buttonText}>SUPPLIER DETAILS</Text>
        <Image
          source={
            activeDropdown === 'aboutSupplier'
              ? require('../assets/productDetail/upload.png')
              : require('../assets/productDetail/dropdown.png')
          }
          style={styles.icon}
        />
      </TouchableOpacity>
      {activeDropdown === 'aboutSupplier' && (
        <View style={{ width: '93%',
        height: 120,
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.15,
                shadowRadius: 1.0,
                elevation: 1,
                marginTop: -10,
    
                alignSelf: 'center',
    
                backgroundColor: 'white',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
                borderColor:'white',
                borderTopColor:'white',
                borderTopWidth:1}}>
          <View style={{  height: 110,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',}}>
            <Text style={styles.dropdownText}>{item.supplier_description}</Text>
          </View>
        </View>
      )}

      {/* INGREDIENTS */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => handleToggle('aboutIngredients')}
      >
        <Text style={styles.buttonText}>INGREDIENTS</Text>
        <Image
          source={
            activeDropdown === 'aboutIngredients'
              ? require('../assets/productDetail/upload.png')
              : require('../assets/productDetail/dropdown.png')
          }
          style={styles.icon}
        />
      </TouchableOpacity>
      {activeDropdown === 'aboutIngredients' && (
        <View style={{ width: '93%',
        height: 30,
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.15,
                shadowRadius: 1.0,
                elevation: 1,
                marginTop: -10,
    
                alignSelf: 'center',
    
                backgroundColor: 'white',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
                borderColor:'white',
                borderTopColor:'white',
                borderTopWidth:1}}>
          <View style={{height: 20,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',}}>
            <Text style={styles.dropdownText}>{item.ingredients}</Text>
          </View>
        </View>
      )}

      {/* NUTRITIONAL VALUES */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => handleToggle('aboutNutritional')}
      >
        <Text style={styles.buttonText}>NUTRITIONAL VALUES</Text>
        <Image
          source={
            activeDropdown === 'aboutNutritional'
              ? require('../assets/productDetail/upload.png')
              : require('../assets/productDetail/dropdown.png')
          }
          style={styles.icon}
        />
      </TouchableOpacity>
      {activeDropdown === 'aboutNutritional' && (
        <View style={{width: '93%',
        height: 50,
        shadowColor: '#000000',
        shadowOffset: {
          width: 0,
          height: 1,
        },
        shadowOpacity: 0.15,
                shadowRadius: 1.0,
                elevation: 1,
                marginTop: -10,
    
                alignSelf: 'center',
    
                backgroundColor: 'white',
                borderBottomEndRadius: 10,
                borderBottomStartRadius: 10,
                borderColor:'white',
                borderTopColor:'white',
                borderTopWidth:1}}>
          <View style={{height: 40,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',}}>
            <Text style={styles.dropdownText}>About the Brand Content Goes Here</Text>
          </View>
        </View>
      )}
    </View>
    );
  
    return (
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item: any) => item.product_id.toString()}
      />
    );
  };

  const styles = StyleSheet.create({
    button: {
      width: '93%',
      height: 60,
      borderRadius: 10,
      borderWidth: 0.5,
      alignSelf: 'center',
      marginTop: 10,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingLeft: 0,
      paddingRight: 15,
      borderColor: 'white',
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 0},
      shadowOpacity: 0.1,
      shadowRadius: 10,
      elevation: 5,
      backgroundColor: 'white',
      borderBottomColor: 'white',
    },
    buttonText: {
      position: 'absolute',
              left: 30,
              fontWeight: '600',
              fontSize: 14,
              color: '#424242',
    },
    icon: {
      width: 20, height: 20, position: 'absolute', right: 40
    },
    dropdown: {
      width: '93%',
      height: 140,
      shadowColor: '#000000',
      shadowOffset: {
        width: 0,
        height: 1,
      },
      shadowOpacity: 0.15,
              shadowRadius: 1.0,
              elevation: 1,
              marginTop: -10,
  
              alignSelf: 'center',
  
              backgroundColor: 'white',
              borderBottomEndRadius: 10,
              borderBottomStartRadius: 10,
              borderColor:'white',
              borderTopColor:'white',
              borderTopWidth:1
    },
    dropdownContent: {
      height: 130,
                width: 310,
                backgroundColor: 'white',
                alignSelf: 'center',
    },
    dropdownText: {
      fontSize: 12,
                  fontWeight: '400',
                  lineHeight: 18,
                  color: '#757575',
                  textAlign: 'left',
                  top: 10,
    },
  })
  
  export default DropDownProductApi10;
  
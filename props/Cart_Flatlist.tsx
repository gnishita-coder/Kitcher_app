import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, {AxiosResponse} from 'axios';

type CartItem = {
  product_id: number;
  supplier_profile_image: string;
  supplier_name: string;
  product_count: number;
  product_price_total: number;
  name: string;
  supplier_id: number;
};

const storeToken = async (token: string) => {
  try {
    await AsyncStorage.setItem('auth_token', token);
  } catch (error) {
    console.error('Failed to save token:', error);
  }
};

const Cart_Flatlist = () => {
  //const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigation = useNavigation();
  const [data, setData] = useState<CartItem[]>([]);
  const [supplierId, setSupplierId] = useState<number | null>(null);

  const getToken = async () => {
    try {
      const token = await AsyncStorage.getItem('auth_token');
      return token;
    } catch (error) {
      console.error('Failed to get token:', error);
      return null;
    }
  };

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const token = await AsyncStorage.getItem('userToken');
  //       const user_id = await AsyncStorage.getItem('client_id');
  //       const device_id = (await AsyncStorage.getItem('device_id')) || '123456';

  //       if (!token || !user_id) {
  //         setError('No token or user ID available');
  //         setLoading(false);
  //         return;
  //       }

  //       const response = await axios.post(
  //         'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/temp_cart_listing',
  //         {
  //           user_id: user_id,
  //           auth_token: token,
  //           device_id: device_id,
  //         },
  //       );

  //       if (response.data.status_code === 200) {
  //         console.log(response.data.data[0].temp_cart_listing);
  //         setData(response.data.data[0].temp_cart_listing);
  //       } else {
  //         setError('Failed to fetch data');
  //       }
  //     } catch (error) {
  //       setError('Error fetching data');
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchData();
  // }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const user_id = await AsyncStorage.getItem('client_id');
        const device_id = (await AsyncStorage.getItem('device_id')) || '123456';

        if (!token || !user_id) {
          setError('No token or user ID available');
          setLoading(false);
          return;
        }

        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/temp_cart_listing',
          {user_id, auth_token: token, device_id},
        );

        if (response.data.status_code === 200) {
          const cartListing = response.data.data[0].temp_cart_listing;
          setData(cartListing);

          // Assuming the first item in cartListing has the supplier_id
          if (cartListing.length > 0) {
            setSupplierId(cartListing[0].supplier_id);
          }
        } else {
          setError('Failed to fetch data');
        }
      } catch (error) {
        setError('Error fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderItem = ({item}: {item: CartItem}) => {
    return (
      <View style={{flex: 1}}>
        <View
          style={{
            width: '100%',
            height: 140,
            margin: 1,
            backgroundColor: 'white',
            borderRadius: 1,
            padding: 10,
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 1,
          }}>
          <View
            style={{
              width: 50,
              height: 50,
              borderRadius: 40,
              shadowColor: '#000',
              shadowOffset: {width: 0, height: 2},
              shadowOpacity: 0.2,
              shadowRadius: 2,
              elevation: 8,
              top: 35,
              left: 5,
              backgroundColor: 'white',
            }}>
            <Image
              style={{
                width: 45,
                height: 45,
                borderRadius: 40,
                alignSelf: 'center',
                top: 2.5,
                right: 0,
              }}
              source={{uri: item.supplier_profile_image}}
            />
          </View>

          <View
            style={{
              width: 253,
              height: 90,
              backgroundColor: 'white',
              position: 'absolute',
              left: 80,
              top: 25,
            }}>
            {/* Common container for status indicators */}
            <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
              {/* Pending */}

              <View>
                <View
                  style={{
                    borderRadius: 8,
                    height: 32,
                    width: 67,
                    borderWidth: 2,
                    borderColor: '#E5E7EB',
                    left: 0,
                  }}>
                  <View
                    style={{
                      width: 6,
                      height: 6,
                      backgroundColor: '#F97316',
                      borderRadius: 10,
                      position: 'absolute',
                      top: 12,
                      left: 10,
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 13,
                      color: '#4B5563',
                      textAlign: 'center',
                      top: 4,
                      left: 5,
                      fontWeight: '700',
                    }}>
                    Cart
                  </Text>
                </View>

                <Text
                  style={{
                    color: '#212121',
                    fontSize: 16,
                    fontWeight: '600',
                    top: 6,
                  }}>
                  {item.supplier_name}
                </Text>

                <View style={{flexDirection: 'row', top: 12}}>
                  <Text
                    style={{fontSize: 14, fontWeight: '400', color: '#9E9E9E'}}>
                    Products: {item.product_count} |{' '}
                  </Text>

                  <Text
                    style={{fontSize: 14, fontWeight: '400', color: '#9E9E9E'}}>
                    €{item.product_price_total}
                  </Text>
                </View>

                <TouchableOpacity
                  // onPress={() =>
                  //   navigation.navigate('Cart_Detail1', {

                  //     supplier_name: item.supplier_name,
                  //     supplier_profile_image : item.supplier_profile_image
                  //   })
                  // }
                  onPress={() => {
                    console.log('Selected Supplier ID:', item.supplier_id);

                    navigation.navigate('Cart_Detail1', {
                      supplier_id: item.supplier_id,
                      supplier_name: item.supplier_name,
                      supplier_profile_image: item.supplier_profile_image,
                    });
                  }}
                  style={{
                    width: 20,
                    height: 90,
                    position: 'absolute',
                    top: 0,
                    marginLeft: 255,
                  }}>
                  <Image
                    style={{
                      position: 'absolute',
                      top: 30,
                      width: 25,
                      height: 25,
                    }}
                    source={require('../assets/right.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>

            <Text
              style={{
                fontSize: 16,
                color: '#212121',
                position: 'absolute',
                top: 40,
                left: 0,
                fontWeight: '700',
                fontFamily: 'Poppins',
              }}>
              {item.name}
            </Text>

            {/* Rest of your content */}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View>
      {data.length == 0 ? (
        <View>
          {/* <Text
            style={{
              fontSize: 20,
              color: '#424242',
              fontWeight: '500',
              textAlign: 'center',
              top: 200,
            }}>
            Your Cart is Empty{' '}
          </Text> */}
          {/* <Text
            style={{
              fontSize: 16.8,
              color: '#757575',
              textAlign: 'center',
              fontWeight: '400',
            }}>
            {' '}
            To add product to cart you must first {'\n'} request a quote from
            supplier
          </Text> */}
        </View>
      ) : (
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item, index) =>
            item.product_id ? item.product_id.toString() : index.toString()
          }
        />
      )}
    </View>
  );
};

export default Cart_Flatlist;

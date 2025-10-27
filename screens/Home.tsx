import React, {useRef, useState, useEffect} from 'react';
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Dimensions,
  Alert,
  Button,
  ActivityIndicator,
} from 'react-native';
import {TextInput} from 'react-native-gesture-handler';

import {Divider, Searchbar} from 'react-native-paper';
import Cart from './Cart';
import Modal2 from 'react-native-modal';

import FeaturedProps from '../props/FeaturedProps';
import BuyAgainProps from '../props/BuyAgainProps';

import CategoriesProps from '../props/CategoriesProps';
import SuppliersProps from '../props/SuppliersProps';
import SearchDishProps from '../props/SearchDishProps';
import NewProductsProps from '../props/NewProductsProps';
import MostPopularProps from '../props/MostPopularProps';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fetchDataFromAPI} from '../ApiService';
import Cart2 from './Cart2';

const Home = ({navigation}: any) => {
  const [data, setData] = useState({
    categories: [],
    suppliers: [],
    dishes: [],
    products: [],
  });

  const [loading, setLoading] = useState(true);
  
  const [error, setError] = useState(null);
  const [searchText, setSearchText] = useState('');

  const handleChangeText = (text: any) => {
    setSearchText(text);
  };

  const screenWidth = Dimensions.get('window').width;
  const searchBarWidth = screenWidth - 30;
  const searchBarHeight = 60;
  const buyAgainWidth = screenWidth - 40;
  const buyAgainHeight = 50;

  //  useEffect(() => {
  //     const fetchData = async () => {
  //       try {
  //         const client_id = await AsyncStorage.getItem('client_id');
  //         const token = await AsyncStorage.getItem('userToken');
  //         const device_id = await AsyncStorage.getItem('device_id') || '123456';

  //         if (!client_id || !token || !device_id) {
  //           throw new Error('Client ID, token, or device ID is missing');
  //         }

  //         const response = await axios.post(
  //           'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_home_list',
  //           {
  //             client_id: client_id,
  //             auth_token: token,
  //             device_id: device_id,
  //           }
  //         );

  //         console.log('API response data:', response.data);

  //         setData(response.data.data);
  //         setLoading(false);
  //       } catch (error) {
  //         console.error('Failed to fetch data:', error.message);
  //         setError('Failed to fetch data');
  //         setLoading(false);
  //       }
  //     };

  //     fetchData();
  //   }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const apiData = await fetchDataFromAPI();
        console.log('Full API Data:', apiData); 
  
        const { data: responseData = {} } = apiData || {};
  
        console.log('Extracted Response Data:', responseData);
  
        setData({
          categories: responseData.categories || [],
          suppliers: responseData.suppliers || [],
          dishes: responseData.dishes || [],
          products: responseData.products || [],
        });
       // const timer = setTimeout(() => setLoading(false), 1000);
      //  return () => clearTimeout(timer);
      } catch (error) {
        console.error('Failed to fetch data:', error);
       // setLoading(false);
      }
        
      
    };
  
    fetchData();
  }, []);




  // if(loading) {
  //   return(
  //     <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
  //       <ActivityIndicator size={"large"} color={"0000ff"}/>
  //       <Text>Loading..</Text>
  //     </View>
  //   )
  // }
  

  return (
    <SafeAreaView style={{flex: 1,}}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',

          height: 70,
          backgroundColor: 'white',
          marginTop: 0,
          borderBottomWidth: 1,
          borderBottomColor: '#D3D3D3',
        }}>
        {/* Logo */}

        <Image
          style={{
            width: 115.5,
            height: 19.42,
            position: 'absolute',
            top: 30,
            left: 25,
          }}
          source={require('../assets/Kitcher.png')}
        />

        {/* NOtification */}

        <TouchableOpacity
         //  onPress={toggleVisibility}
          style={{marginLeft: 280, alignItems: 'center', marginTop: 10}}>
          <Image
            style={{
              width: 38,
              height: 35.48,
              left: 0,
            }}
            source={require('../assets/Notifications.png')}
          />
        </TouchableOpacity>

        {/* Cart */}

        <TouchableOpacity
            onPress={() => navigation.navigate("Cart2")}
          style={{alignItems: 'center', marginTop: 10}}>
          <Image
            style={{
              width: 38,
              height: 35.48,
              right: 20,
            }}
            source={require('../assets/Cart.png')}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        bounces={false}
        contentContainerStyle={{
          flexGrow: 1,
          minHeight: '311%',
          backgroundColor: '#fff',
          top: 1,
        }}>
        {/* Search bar */}

        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 30,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.15,
            shadowRadius: 10,
            elevation: 8,
            width: searchBarWidth,
            height: searchBarHeight,
            marginTop: 30,
            alignSelf: 'center',
          }}>
          <TextInput
            style={{
              fontSize: 16,

              paddingLeft: 20,
              flex: 1,
              fontWeight: '400',
              lineHeight: 12,
            }}
            placeholder="Search"
            onChangeText={handleChangeText}
            value={searchText}
            placeholderTextColor={'#424242'}
            returnKeyType="next"
          />

          <Image
            style={{
              position: 'absolute',
              right: 10,
              top: (searchBarHeight - 45) / 2,
            }}
            source={require('../assets/SearchBar.png')}
          />
        </View>

        {/* List of data */}

        <View
          style={{flex: 1,  top: 20, backgroundColor: '#fff', }}>
          {/* Featured */}

          <View
            style={{
              height: 278,
              width: '94%',
              top: 50,
              alignSelf: 'center',
              backgroundColor: 'white',
            }}>
            <Text
              style={{
                fontSize: 20,
                color: '#000000',
                top: 20,
                left: 20,
                fontWeight: 'bold',
              }}>
              Featured
            </Text>

            <View style={{width: '100%', height: 250, right: 1, top: 25}}>
              <FeaturedProps />
            </View>
          </View>

          {/* Buy Again */}

          <View
            style={{
              height: 340,
              top: 90,
              width: '94%',
              alignSelf: 'center',
              backgroundColor: 'white',
            }}>
            <View style={{flexDirection: 'row', width: '100%', height: 40}}>
              <Text
                style={{
                  fontSize: 18,
                  color: '#000000',
                  position: 'absolute',
                  top: 10,
                  left: 20,
                  fontWeight: 'bold',
                }}>
                Buy Again
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  height: 40,
                  position: 'absolute',
                  right: 20,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    top: 10,
                    right: 10,
                    fontWeight: '700',
                  }}>
                  See More
                </Text>

                <Image
                  style={{top: 13, width: 15, height: 15}}
                  source={require('../assets/Vector.png')}
                />
              </TouchableOpacity>
            </View>

            <BuyAgainProps />
          </View>

          {/* Most Popular */}

          <View
            style={{
              height: 330,
              top: 120,
              width: '94%',
              alignSelf: 'center',
              backgroundColor: 'white',
            }}>
            <View style={{flexDirection: 'row', width: '100%', height: 40}}>
              <Text
                style={{
                  fontSize: 18,
                  color: '#000000',
                  position: 'absolute',
                  top: 10,
                  left: 20,
                  fontWeight: 'bold',
                }}>
                Most Popular
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  height: 40,
                  position: 'absolute',
                  right: 20,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    top: 10,
                    right: 10,
                    fontWeight: '700',
                  }}>
                  See More
                </Text>
                <Image
                  style={{top: 15, left: 0, width: 15, height: 15}}
                  source={require('../assets/Vector.png')}
                />
              </TouchableOpacity>
            </View>

            <MostPopularProps />
          </View>

          {/* Categories */}

          <View
            style={{
              height: 160,
              top: 150,
              width: '94%',
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            <View style={{flexDirection: 'row', width: '100%', height: 40}}>
              <Text
                style={{
                  fontSize: 18,
                  color: '#000000',
                  position: 'absolute',
                  top: 10,
                  left: 20,
                  fontWeight: 'bold',
                }}>
                Categories
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  height: 40,
                  position: 'absolute',
                  right: 10,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    top: 10,
                    right: 10,
                    fontWeight: '700',
                  }}>
                  See More
                </Text>
                <Image
                  style={{top: 15, left: 0, width: 15, height: 15}}
                  source={require('../assets/Vector.png')}
                />
              </TouchableOpacity>
            </View>

            <CategoriesProps categories={data.categories} />
          </View>

          {/* Suppliers */}

          <View
            style={{
              height: 230,
              top: 180,
              width: '94%',
              alignSelf: 'center',
              backgroundColor: 'white',
            }}>
            <View style={{flexDirection: 'row', width: '100%', height: 40}}>
              <Text
                style={{
                  fontSize: 18,
                  color: '#000000',
                  position: 'absolute',
                  top: 10,
                  left: 20,
                  fontWeight: 'bold',
                }}>
                Suppliers
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  height: 40,
                  position: 'absolute',
                  right: 20,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    top: 10,
                    right: 10,
                    fontWeight: '700',
                  }}>
                  See More
                </Text>
                <Image
                  style={{top: 15, left: 0, width: 15, height: 15}}
                  source={require('../assets/Vector.png')}
                />
              </TouchableOpacity>
            </View>

            <SuppliersProps
             suppliers={data.suppliers}
            />
          </View>

          {/* Search by Dish */}

          <View
            style={{
              height: 150,
              top: 210,
              width: '94%',
              alignSelf: 'center',
              backgroundColor: 'white',
            }}>
            <View style={{flexDirection: 'row', width: '100%', height: 40}}>
              <Text
                style={{
                  fontSize: 18,
                  color: '#000000',
                  position: 'absolute',
                  top: 10,
                  left: 20,
                  fontWeight: 'bold',
                }}>
                Search by Dish
              </Text>

              <TouchableOpacity
                style={{
                  flexDirection: 'row',
                  height: 40,
                  position: 'absolute',
                  right: 20,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    top: 10,
                    right: 10,
                    fontWeight: '700',
                  }}>
                  See More
                </Text>
                <Image
                  style={{top: 15, left: 0, width: 15, height: 15}}
                  source={require('../assets/Vector.png')}
                />
              </TouchableOpacity>
            </View>
            <SearchDishProps
             dishes={data.dishes}
            />
          </View>

          {/* New Product */}

          <View
            style={{
              height: 340,
              top: 240,
              width: '94%',
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            <View style={{flexDirection: 'row', width: '100%', height: 40}}>
              <Text
                style={{
                  fontSize: 18,
                  color: '#000000',
                  position: 'absolute',
                  top: 10,
                  left: 20,
                  fontWeight: 'bold',
                }}>
                New Products
              </Text>

              <TouchableOpacity
                onPress={() => navigation.navigate('NewProductData')}
                style={{
                  flexDirection: 'row',
                  height: 40,
                  position: 'absolute',
                  right: 20,
                }}>
                <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    top: 10,
                    right: 10,
                    fontWeight: '700',
                  }}>
                  See More
                </Text>
                <Image
                  style={{top: 15, left: 0, width: 15, height: 15}}
                  source={require('../assets/Vector.png')}
                />
              </TouchableOpacity>
            </View>
            <NewProductsProps
             products={data.products}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // flexDirection: 'column',

    // position: 'absolute',
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'stretch',
  },
  secondContainer: {
    flex: 1,
    flexDirection: 'column',
    position: 'absolute',
  },
  modalView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  alert: {
    backgroundColor: 'rgba(255,255,255,0.7)',
    padding: 20,
    borderRadius: 10,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  alertMessage: {
    marginTop: 10,
    color: 'black',
  },
  alertButtonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  alertButton: {
    width: '40%',
  },
});

export default Home;

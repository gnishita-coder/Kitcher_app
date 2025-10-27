import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  StyleSheet,
} from 'react-native';
import {Divider} from 'react-native-paper';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import Cart from '../screens/Cart';

import Modal from 'react-native-modalbox';
import {useNavigation} from '@react-navigation/native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const {width, height} = Dimensions.get('window');

const Dish_NewProduct10 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [till_new_product, setTillNewProduct] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedtillNewProduct = await AsyncStorage.getItem('tillNewProduct5');
        if (storedtillNewProduct) {
          console.log('Stored till_new_product found:', storedtillNewProduct);
          setTillNewProduct(JSON.parse(storedtillNewProduct));
        } else {
          const token = await AsyncStorage.getItem('userToken');
          if (token) {
            console.log('Token found:', token);
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_dish',
              {
                user_id: '679',
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNTUwYTE4M2NmNzQ5MDViNjkyNTlmOTJjNjBlYzA4ZmY0ZTI0YTlhZTI1YTZkYmZiMTM3MGQyZTE5Y2U0M2EzNDc2NzA0ZDA3NGFiZDUwNTIiLCJpYXQiOjE3MTc5OTgxMzIuNjA3MzksIm5iZiI6MTcxNzk5ODEzMi42MDczOTQsImV4cCI6MTc0OTUzNDEzMi42MDIwNzYsInN1YiI6IjY3OSIsInNjb3BlcyI6W119.Plsaw8uD6HX_se7jpCdOShYgTLDSN90QkejrApJVbJEZyLucC2pKqewutSvOfs8bMw7MbmdnRdG_QxLff9CcsFVctV-PXLSvX3zTHzgwERFJl5qx-lRI-F8V59-7f8trqFXgD-r96VGaIDVb75cjp5jGfq2EcyROgU54iOHOF5PJcREm0LVGL_0x0zOnn2Sl-Er5WDS562HQHNJ9rAGbJbDjqhW1X0Yn4eSkampDiW7yNci_hi7BFbxICe1EFdE3ezMvp_gxgL9CTcWqDS_Ee478DOTeYES9aFcf5QkT7WbPKvb5Tw9ElY8RMdH8PnihxS2ldFBwFKeLCtaiWJuknbxtUVi5gY1uYm9Kz0XMKkDXK5HlSOd09cw2Aur-BTm3COLJd5z1ilZ-G5F7iYNPP3_DN3oEYhcJSn5vr8wqZfniDGjrCSFXFq5_VHT5MQaRjTypf0q_hnzB9yhxSdum1ItHrXJ7eZ_NUxd9-pvqlOqafW8QK4fot-VAMzaGP0dKqW3YHskTEq0CzSRXXu8zQFodxCtXsXj3j6oIiObCD7F_HyLFmjx9GoKwwJ65Q0S52_Mkt4kNfYcyNmSlN2f7rq3t_BxZinLS2WCH5QsnRJdwoEyzyXXcqNMGJ1NFQkei80bG36orpCwSlRafqWe333Up9ffkwxcVqThPGZ2WncE',
                device_id: '123456',
                dish_id: '5',
              },
            );
            console.log('API response:', response.data);
            if (
              response.data &&
              response.data.data &&
              response.data.data.length > 0 &&
              response.data.data[0].till_new_product
            ) {
              console.log('storedtillNewProduct data:', response.data.data[0].till_new_product);
              setTillNewProduct(response.data.data[0].till_new_product);

              await AsyncStorage.setItem(
                'tillNewProduct5',
                JSON.stringify(response.data.data[0].till_new_product),
              );
            } else {
              console.error('Invalid response format:', response.data);
            }
          } else {
            console.log('Token not found');
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);



  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const navigation = useNavigation();

  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',

          marginRight: -171,
          marginLeft: 10,
          width: 375,
          right: 12,
          // left:2
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: 205,
            height: 290,
            bottom: 10,
            marginLeft: 10,
            marginTop: 1,
            marginRight: -1,

            borderRadius: 16,
            shadowColor: '#B3B3B3',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.25,
            shadowRadius: 10,
            elevation: 15,

            padding: 10,
            margin: 15,
          }}>
          {/* id 1 */}

          {item.product_id === 1585 && (
            <View style={{flexDirection: 'column'}}>
              <View
                style={{
                  width: '90%',
                  height: 117,
                  alignSelf: 'center',
                  top: 15,
                }}>
                <Image
                  style={{
                    resizeMode: 'contain',
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                  }}
                  source={{uri: item.product_images}}
                />

                <View
                  style={{
                    width: 37,
                    height: 23,
                    borderRadius: 24,
                    borderWidth: 1,
                    borderColor: '#FFCA1B',
                    backgroundColor: '#FCD965',
                    bottom: 135,
                    right:10,
                  }}>
                  <Text
                    style={{
                      fontSize: 10,
                      color: 'white',
                      fontWeight: '600',
                      textAlign: 'center',
                      top: 2,
                    }}>
                    new
                  </Text>
                </View>
              </View>

              <View
                style={{
                  width: '90%',
                  borderColor: '#EEEEEE',
                  borderWidth: 1,
                  alignSelf: 'center',
                  top: 25,
                }}
              />

              <View
                style={{
                  width: '90%',
                  height: 110,
                  top: 35,
                  alignSelf: 'center',
                  flexDirection: 'column',
                }}>
                {/* kg */}
                <View
                  style={{
                    width: 65,
                    height: 20,
                    borderWidth: 1,
                    borderColor: '#EEEEEE',
                    borderRadius: 4,
                  }}>
                  <Image
                    style={{
                      position: 'absolute',
                      top: 3,
                      left: 3,
                      width: 12,
                      height: 12,
                    }}
                    source={require('../assets/Vect.png')}
                  />
                  <Text
                    style={{
                      left: 18,
                      fontSize: 13,
                      bottom: 2,
                      color: '#A6A6A6',
                      fontWeight: '800',
                    }}>
                    {item.measure}
                  </Text>
                </View>

                {/* name */}
                <View
                  style={{
                    width: '90%',
                    height: 36,
                    top: 10,
                    flexDirection: 'column',
                  }}>
                  <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                    {item.product_name}
                  </Text>

                  <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                      fontSize: 12,
                      color: '#212121',
                      fontWeight: '700',
                    }}>
                    {item.product_description}
                  </Text>
                </View>

                {/* Button */}
                <TouchableOpacity
                  style={{
                    width: '105%',
                    height: 35,
                    borderWidth: 1,
                    borderColor: '#DA5466',
                    borderRadius: 8,
                    top: 19,
                    alignSelf: 'center',
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#DA5466',
                      textAlign: 'center',
                      top: 6,
                      fontWeight: '400',
                      left: 10,
                    }}>
                    €{item.pricePerMeasure} | {item.measure}
                  </Text>

                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      alignSelf: 'center',
                      left: 60,
                    }}
                    source={require('../assets/cartnew.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}

{item.product_id === 1584 && (
            <View style={{flexDirection: 'column'}}>
              <View
                style={{
                  width: '90%',
                  height: 117,
                  alignSelf: 'center',
                  top: 15,
                }}>
                <Image
                  style={{
                    resizeMode: 'contain',
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                  }}
                  source={{uri: item.product_images}}
                />

                <View
                  style={{
                    width: 37,
                    height: 23,
                    borderRadius: 24,
                    borderWidth: 1,
                    borderColor: '#FFCA1B',
                    backgroundColor: '#FCD965',
                    bottom: 135,
                    right:10,
                  }}>
                  <Text
                    style={{
                      fontSize: 10,
                      color: 'white',
                      fontWeight: '600',
                      textAlign: 'center',
                      top: 2,
                    }}>
                    new
                  </Text>
                </View>
              </View>

              <View
                style={{
                  width: '90%',
                  borderColor: '#EEEEEE',
                  borderWidth: 1,
                  alignSelf: 'center',
                  top: 25,
                }}
              />

              <View
                style={{
                  width: '90%',
                  height: 110,
                  top: 35,
                  alignSelf: 'center',
                  flexDirection: 'column',
                }}>
                {/* kg */}
                <View
                  style={{
                    width: 65,
                    height: 20,
                    borderWidth: 1,
                    borderColor: '#EEEEEE',
                    borderRadius: 4,
                  }}>
                  <Image
                    style={{
                      position: 'absolute',
                      top: 3,
                      left: 3,
                      width: 12,
                      height: 12,
                    }}
                    source={require('../assets/Vect.png')}
                  />
                  <Text
                    style={{
                      left: 18,
                      fontSize: 13,
                      bottom: 2,
                      color: '#A6A6A6',
                      fontWeight: '800',
                    }}>
                    {item.measure}
                  </Text>
                </View>

                {/* name */}
                <View
                  style={{
                    width: '90%',
                    height: 36,
                    top: 10,
                    flexDirection: 'column',
                  }}>
                  <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                    {item.product_name}
                  </Text>

                  <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                      fontSize: 12,
                      color: '#212121',
                      fontWeight: '700',
                    }}>
                    {item.product_description}
                  </Text>
                </View>

                {/* Button */}
                <TouchableOpacity
                  style={{
                    width: '105%',
                    height: 35,
                    borderWidth: 1,
                    borderColor: '#DA5466',
                    borderRadius: 8,
                    top: 19,
                    alignSelf: 'center',
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#DA5466',
                      textAlign: 'center',
                      top: 6,
                      fontWeight: '400',
                      left: 10,
                    }}>
                    €{item.pricePerMeasure} | {item.measure}
                  </Text>

                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      alignSelf: 'center',
                      left: 60,
                    }}
                    source={require('../assets/cartnew.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}

{item.product_id === 1582 && (
            <View style={{flexDirection: 'column'}}>
              <View
                style={{
                  width: '90%',
                  height: 117,
                  alignSelf: 'center',
                  top: 15,
                }}>
                <Image
                  style={{
                    resizeMode: 'contain',
                    width: 120,
                    height: 120,
                    alignSelf: 'center',
                  }}
                  source={{uri: item.product_images}}
                />

                <View
                  style={{
                    width: 37,
                    height: 23,
                    borderRadius: 24,
                    borderWidth: 1,
                    borderColor: '#FFCA1B',
                    backgroundColor: '#FCD965',
                    bottom: 135,
                    right:10,
                  }}>
                  <Text
                    style={{
                      fontSize: 10,
                      color: 'white',
                      fontWeight: '600',
                      textAlign: 'center',
                      top: 2,
                    }}>
                    new
                  </Text>
                </View>
              </View>

              <View
                style={{
                  width: '90%',
                  borderColor: '#EEEEEE',
                  borderWidth: 1,
                  alignSelf: 'center',
                  top: 25,
                }}
              />

              <View
                style={{
                  width: '90%',
                  height: 110,
                  top: 35,
                  alignSelf: 'center',
                  flexDirection: 'column',
                }}>
                {/* kg */}
                <View
                  style={{
                    width: 65,
                    height: 20,
                    borderWidth: 1,
                    borderColor: '#EEEEEE',
                    borderRadius: 4,
                  }}>
                  <Image
                    style={{
                      position: 'absolute',
                      top: 3,
                      left: 3,
                      width: 12,
                      height: 12,
                    }}
                    source={require('../assets/Vect.png')}
                  />
                  <Text
                    style={{
                      left: 18,
                      fontSize: 13,
                      bottom: 2,
                      color: '#A6A6A6',
                      fontWeight: '800',
                    }}>
                    {item.measure}
                  </Text>
                </View>

                {/* name */}
                <View
                  style={{
                    width: '90%',
                    height: 36,
                    top: 10,
                    flexDirection: 'column',
                  }}>
                  <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                    {item.product_name}
                  </Text>

                  <Text
                    numberOfLines={1}
                    ellipsizeMode="tail"
                    style={{
                      fontSize: 12,
                      color: '#212121',
                      fontWeight: '700',
                    }}>
                    {item.product_description}
                  </Text>
                </View>

                {/* Button */}
                <TouchableOpacity
                  style={{
                    width: '105%',
                    height: 35,
                    borderWidth: 1,
                    borderColor: '#DA5466',
                    borderRadius: 8,
                    top: 19,
                    alignSelf: 'center',
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#DA5466',
                      textAlign: 'center',
                      top: 6,
                      fontWeight: '400',
                      left: 10,
                    }}>
                    €{item.pricePerMeasure} | {item.measure}
                  </Text>

                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      alignSelf: 'center',
                      left: 60,
                    }}
                    source={require('../assets/cartnew.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>
          )}

          

        


        

          
           

        </View>
      </View>
    );
  };

  return isLoading ? (
    <Text>Loading...</Text>
  ) : (
    <FlatList
      horizontal={true}
      data={till_new_product}
      renderItem={renderItem}
      keyExtractor={(item: any) =>
        item.product_id ? item.product_id.toString() : ''
      }
    />
  );
};

const styles = StyleSheet.create({});
export default Dish_NewProduct10;

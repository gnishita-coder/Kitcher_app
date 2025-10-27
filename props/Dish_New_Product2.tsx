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

const Dish_New_Product2 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [till_new_product, setTillNewProduct] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedtillNewProduct = await AsyncStorage.getItem('tillNewProduct49');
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
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiM2UxNDI1YWZiODE5N2NkMjM1NjYxYzg5ZmY5NjBlMTc1MGQ4NjNlODRmY2Q4ZWFhMWE1OWJmNDkxMjUyMmY3NzRmOWIxOTc3NTExMjFiZjYiLCJpYXQiOjE3MTg2OTEwMzUuMDMzMzI3LCJuYmYiOjE3MTg2OTEwMzUuMDMzMzMsImV4cCI6MTc1MDIyNzAzNS4wMjU3OTksInN1YiI6IjY3OSIsInNjb3BlcyI6W119.F6ux-r1oFWAvIKYHhO3QK5m-Lbf5IlDId0Bz1SEQJsH6Y_uTw15jhy2SFlQHMaBzDN6SEXllZ2zpRYCXnfwoYZob66fHKc8wA2ZixDA-PvpcsIxamK-Qx4Qsw0HyBkxlf99V5mfFTjG-0e-n3Uz5wn7ou_axmyDbWmV672k29sDWSaddU0W-IvoS3hB7UdYfkFyquAaInwM_6Lww9kqnkmMTRpPMqwie81nnE6ZbbXMycqigfMwb4FU5pixlIf_Px1ufnBa0ibZy3DpiBaVybTzKO_LBmVA4Xh90KE24LqS2bpWws7YFU9vL4P3fiQ2YSL9Ztouv7gD07nklBtcNFHfHNzedno3RsnG-8T3CA0lKSjkiMtYpIQhS51efMQH-P7ZxHr2m-NbX4y9cvWCJN6yGVJBKWLRujP_7uV3NAmConwK8owusVpWxWvocmHLIymOokzkik377k8wsvVaOK4PWvC8CxQZXp_t00jKXoCLu0fxkxAackk5PYYl4uILm05Y1ksmkb72cjmWXe8r0o3CU8r6L0H0SlrsUbCv608BNnIqG6tz8T2pYKsOF1VSN27Femxsum7FRWo8Bw2o0QYCosjSszP92iisXbACvEdyfxGgrNKk7E8-iYvO4v3xodUs8L6XvaE2B6NMZP86sHqhnMWQXOu6mNhA6lNkIBZs',
                device_id: '123456',
                dish_id: '49',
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
                'tillNewProduct49',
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

          {item.product_id === 1594 && (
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

              {/* id 2 */}

              {item.product_id === 1593 && (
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


  {/* id 3 */}

  {item.product_id === 1591 && (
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
export default Dish_New_Product2;

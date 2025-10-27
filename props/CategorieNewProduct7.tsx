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

const CategorieNewProduct7 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [newProducts, setNewProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('newProducts');
        if (storedData) {
          console.log(
            'Data fetched from AsyncStorage:',
            JSON.parse(storedData),
          );
          setNewProducts(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category',
            {
              user_id: '679',
              auth_token:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNjhkOTQzYTY2MzkyZDMwNTliNzA4ZmY4Nzc0MzBkMDE3YTA3MDgzYmZiMWNjNGQwOGNhZDYwM2Y1MTc0ZTg2OTRjYzFlODlhNTE3MjhmMmEiLCJpYXQiOjE3MTc2NTkyMTYuMDg0NzE1LCJuYmYiOjE3MTc2NTkyMTYuMDg0NzE5LCJleHAiOjE3NDkxOTUyMTYuMDc5MDIzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.LHtfJPfYy2ZxIcI91HEqBMDF8mdSK7C6TR21mYWGEC1_de0MhSemP9J-UNGGpf9ABfYaRdTUi00x5ibkxNulkDxvoHFlaHGzOoywZfpYpp-TEUsWD-8sULomMpt4as5EnVgYfug79uRIR9yf57jBaaxlHHakD6TErNObDOIA0c1mdfal1TfKyQoBuNnkfiTUJokqwwso-H-rRBv8w6MisEFaSW0tm-k_RropfbZypXiT5BDFtpxwjo4vzGaWI1JH5b05n__Bj-RCwvq5sQJ0pNLSGOdXxWBnWrd2A3-KDbc-KctL5azYfmNv_YwDDLI7BP0sQnYpmIDqgQ7fYkezLnR99_2g0Hx5hsTYs9EAPBMCUkB3cwnA8XVue3uMbMeD-lPAQNr4RwISi9TAR6PpQt5F_w0W5PV6TYu_NVt1ySbzIeUvMFzNHgyGA5jtIjQBPVVLjXS1OSdqwIbwO5BIlbeEGeBTbv9UAdIZtKBRhHQgLYFM-bUTEIgRqLNGZSe95W__gKS9qmmMjBQYoGhfdJJZSwGZNlHGalkmNZj8-66R-P5ruq50404gG8KawWyR0c0Errl8HXCaLavoBLXrtjveJ_Zse51Qe-eWaUkJxWu2gtz_LtA-T8E7GyHWbl1J8URfGpZuxhbvBIgzXk3LBmROn8bhS6wHfbLxQIG_zuA',
              device_id: '123456',
              category_id: '1',
            },
          );
          console.log('Response from server:', response.data);
          if (
            response.data &&
            response.data.data &&
            response.data.data.length > 0 &&
            response.data.data[0].till_new_products &&
            response.data.data[0].till_new_products.length > 0
          ) {
            const tillNewProducts = response.data.data[0].till_new_products;
            console.log('Till New Products:', tillNewProducts);
            setNewProducts(tillNewProducts);
            await AsyncStorage.setItem(
              'newProducts',
              JSON.stringify(tillNewProducts),
            );
          } else {
            console.error('Invalid response format');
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

         <Grayscale>
         {item.product_id === 1583 && (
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
                      width: '110%',
                      height: 35,
                      borderWidth: 1,
                      borderColor: '#EEEEEE',
                      borderRadius: 8,
                      top: 19,
                      alignSelf: 'center',
                     
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#424242',
                        textAlign: 'center',
                        top: 6,
                        fontWeight: '400',
                      }}>
                      Out of Stock
                    </Text>
                  </TouchableOpacity>
              </View>
            </View>
          )}
         </Grayscale>

          {/* id 2 */}
          {item.product_id === 1581 && (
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
           {item.product_id === 1576 && (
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


           {/* id 4 */}
           {item.product_id === 1572 && (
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

           {/* id 5 */}
         
          {item.product_id === 1571 && (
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
         

            {/* id 6 */}
            {item.product_id === 1563 && (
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
      data={newProducts}
      renderItem={renderItem}
      keyExtractor={(item: any) =>
        item.product_id ? item.product_id.toString() : ''
      }
    />
  );
};

const styles = StyleSheet.create({});
export default CategorieNewProduct7;

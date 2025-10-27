import axios from 'axios';
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width, height} = Dimensions.get('window');

const CategoriesBrand6 = () => {
  const navigation = useNavigation();
  const [brands, setBrands] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedBrands = await AsyncStorage.getItem('brands7');
        if (storedBrands) {
          console.log('Stored brands found:', storedBrands);
          setBrands(JSON.parse(storedBrands));
        } else {
          const token = await AsyncStorage.getItem('userToken');
          if (token) {
            console.log('Token found:', token);
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category',
              {
                user_id: '679',
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiM2UxNDI1YWZiODE5N2NkMjM1NjYxYzg5ZmY5NjBlMTc1MGQ4NjNlODRmY2Q4ZWFhMWE1OWJmNDkxMjUyMmY3NzRmOWIxOTc3NTExMjFiZjYiLCJpYXQiOjE3MTg2OTEwMzUuMDMzMzI3LCJuYmYiOjE3MTg2OTEwMzUuMDMzMzMsImV4cCI6MTc1MDIyNzAzNS4wMjU3OTksInN1YiI6IjY3OSIsInNjb3BlcyI6W119.F6ux-r1oFWAvIKYHhO3QK5m-Lbf5IlDId0Bz1SEQJsH6Y_uTw15jhy2SFlQHMaBzDN6SEXllZ2zpRYCXnfwoYZob66fHKc8wA2ZixDA-PvpcsIxamK-Qx4Qsw0HyBkxlf99V5mfFTjG-0e-n3Uz5wn7ou_axmyDbWmV672k29sDWSaddU0W-IvoS3hB7UdYfkFyquAaInwM_6Lww9kqnkmMTRpPMqwie81nnE6ZbbXMycqigfMwb4FU5pixlIf_Px1ufnBa0ibZy3DpiBaVybTzKO_LBmVA4Xh90KE24LqS2bpWws7YFU9vL4P3fiQ2YSL9Ztouv7gD07nklBtcNFHfHNzedno3RsnG-8T3CA0lKSjkiMtYpIQhS51efMQH-P7ZxHr2m-NbX4y9cvWCJN6yGVJBKWLRujP_7uV3NAmConwK8owusVpWxWvocmHLIymOokzkik377k8wsvVaOK4PWvC8CxQZXp_t00jKXoCLu0fxkxAackk5PYYl4uILm05Y1ksmkb72cjmWXe8r0o3CU8r6L0H0SlrsUbCv608BNnIqG6tz8T2pYKsOF1VSN27Femxsum7FRWo8Bw2o0QYCosjSszP92iisXbACvEdyfxGgrNKk7E8-iYvO4v3xodUs8L6XvaE2B6NMZP86sHqhnMWQXOu6mNhA6lNkIBZs',
                device_id: '123456',
                category_id: '1',
              },
            );
            console.log('API response:', response.data);
            if (
              response.data &&
              response.data.data &&
              response.data.data.length > 0 &&
              response.data.data[0].brands
            ) {
              console.log('Brands data:', response.data.data[0].brands);
              setBrands(response.data.data[0].brands);

              await AsyncStorage.setItem(
                'brands7',
                JSON.stringify(response.data.data[0].brands),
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


  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',
          marginRight: -290,
          marginLeft: 40,
          width: 380,
          // right: 20,
          left: -35,
        }}>
        <View style={{width, height: 185.59}}>

          {item.id === 1 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={2}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 2 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 4 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 25,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 6 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={2}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 19 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 0,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 133 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 135 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 137 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'cover'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 20,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 141 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 27,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 142 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 25,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 152 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={2}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 0,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 155 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 5,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 157 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={2}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 18,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 158 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 30,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 197 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 5,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 204 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 25,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 209 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 25,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 211 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 231 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 5,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 242 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 5,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 252 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 25,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 255 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 269 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 5,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 270 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 275 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 308 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}



{item.id === 310 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 316 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 327 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 20,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 330 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 25,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 331 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 20,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 332 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 345 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 0,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 346 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 20,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 372 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}



{item.id === 383 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 30,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 384 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 30,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 385 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 30,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 389 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 5,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}



{item.id === 391 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 15,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 396 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 30,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 397 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 30,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 401 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 20,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}


{item.id === 412 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

{item.id === 413 && (
            <View>
              <TouchableOpacity
                style={{
                  backgroundColor: 'white',
                  width: 112.22,
                  height: 161.59,
                  bottom: 10,
                  marginLeft: 1,
                  marginTop: 15,
                  borderRadius: 8,
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
                    width: 90.73,
                    height: 90.73,
                    backgroundColor: 'white',
                    left: 0,
                  }}>
                  <Image
                    style={{
                      width: 80,
                      height: 80,
                      top: 6,
                      left: 5,
                      borderRadius: 70,
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_picture }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 10,
                      textAlign: 'center',
                    }}>
                    {item.name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}











        </View>
        {/* </TouchableOpacity> */}
        {/* </View> */}
      </View>
    );
  };

  return (
    <FlatList
    horizontal
    data={brands}
    renderItem={renderItem}
    showsHorizontalScrollIndicator={false}
    keyExtractor={(item: any) => (item.id ? item.id.toString() : '')}
  />
  );
};
export default CategoriesBrand6;

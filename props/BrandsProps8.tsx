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

const BrandsProps8 = () => {
  const navigation = useNavigation();

  const [brands, setBrands] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setSupplier] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const storedData = await AsyncStorage.getItem('supplierDetail620');
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          
          const combinedBrands = parsedData.flatMap(supplier => supplier.brands);
          setBrands(combinedBrands);
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNmUwMzhiMTU3MTA1YTAxNmI4N2U4MTVjMTU3NzJkZWE1Zjk5YzJkYTNlZjdhODJiYTg0ZTNlN2EyMWU3ZDVkZWM3NzgzYzdmMTRkYzMyN2YiLCJpYXQiOjE3MTc0Nzk5MjMuNTU1NDE2LCJuYmYiOjE3MTc0Nzk5MjMuNTU1NDE5LCJleHAiOjE3NDkwMTU5MjMuNTQ5NjU5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.a5V_gffo6ISJ9A_MvGIvZBktTySXD5RqpfsBZWnzDN6Cp2_IMlkWcC99xqX2DVr24hqlg5UHMEbkkuDFB4JtA4MZpAIN0eXIY3hy4Fc8i-8vgWeF_opbCcbNyta5eh9pLRZrJ6zuN22iJ1JBV1A2ZMHfUm8YMTsL7omin-qji7Ln3bEPefr0SPZ7HPXWs-hlZ8FlrVV4v9nbJb9TTvk0HdwRlcTQ3YiCs1p6YujXnkTtD1mxf1aJ-HQWCdU6e07Tt2rrVJJAujDmoaCs1i9QsPvSmlEK8_dDFZVdNGYy1Fyt3dIEMTkZIWswjvg1ltuG4f_svHYA_vhfHvfeP5Z6EBpayq1l2ItsrP8veuQ7wf0umEes8PxrSsVUGfacp2klIoQ5gbCJhomiDguG4gH5mGJam1EGLM1700_wZu9Xu9tQtRlf9fWB3K_XyY2dGfah921ZDl2kqpnQ_-LXhwILM5uDHxAiiTIxifShXeQfw7EZLGCDNYOMLxD5_7mB5l-CjlPkrAIzWPrf6aogm1NSuZdU1zgTv7vetbEK8nL5jwByXGCsbHCTclXwvBdXrV08AfPQ6m9nL2UXlL5rlbC59MzMFxG3IGDfvUZ4ZcLUC06HKZHKTsWwWSXhb-ZTlMuHAXe6uL93qQLABivoRDuyHrgOrqYa45SZKYQi4HDEzqw', // Replace with your actual auth token
              device_id: '123456',
              supplier_id: '620',
            }
          );
  
          if (
            response.data &&
            response.data.message === 'success' &&
            response.data.data &&
            response.data.data.length > 0
          ) {
            const combinedBrands = response.data.data.flatMap(supplier => supplier.brands);
            setBrands(combinedBrands);
            await AsyncStorage.setItem(
              'supplierDetail620',
              JSON.stringify(response.data.data)
            );
       
            await AsyncStorage.setItem(
              'brandDetails',
              JSON.stringify(combinedBrands)
            );
          } else {
            console.error('Invalid response format');
          }
        }
      } catch (error: any) {
        console.error('Error fetching data:', error);
        setError(error);
      } finally {
        setLoading(false);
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
          
              {item.id === 354 && (
            <View>
              <TouchableOpacity
             onPress={() => navigation.navigate('Brand8_D_354')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 14,
                    top: 105,

                    fontWeight: '400',
                    left: 0,
                    textAlign: 'center',
                    marginLeft: 18,
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 309 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 14,
                    top: 105,

                    fontWeight: '400',
                    left: 0,
                    textAlign: 'center',
                    marginLeft: 18,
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
             onPress={() => navigation.navigate('Brand8_D_308')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 14,
                    top: 105,

                    fontWeight: '400',
                    left: 0,
                    textAlign: 'center',
                    marginLeft: 18,
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 307 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                    numberOfLines={2}
                    ellipsizeMode='tail'
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 306 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 305 && (
            <View>
              <TouchableOpacity
             onPress={() => navigation.navigate('Brand8_D_305')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 304 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 303 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 302 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 301 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 300 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 299 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 298 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 297 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 296 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 295 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 294 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 293 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 292 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 291 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 290 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 289 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 288 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 287 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 286 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}


{item.id === 285 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

{item.id === 284 && (
            <View>
              <TouchableOpacity
            //  onPress={() => navigation.navigate('SupplierDetail')}
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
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
                source={{uri: item.brand_picture}}
              />
              
                  <Text
                    numberOfLines={2}
                    ellipsizeMode='tail'
                  style={{
                    fontSize: 13,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 13,
                    top: 105,

                    fontWeight: '400',
                    left: -5,
                    textAlign: 'center',
                    marginLeft: 0,
                    backgroundColor:'pwhiteink',
                    width:100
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
    <View>
      {loading ? (
        <Text>Loading...</Text>
      ) : error ? (
        <Text>Error: {error.message}</Text>
      ) : (
        <FlatList
          data={brands}
          renderItem={renderItem}
          keyExtractor={(item: any) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
        />
      )}
    </View>
  );
};
export default BrandsProps8;

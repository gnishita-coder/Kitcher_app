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
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width, height} = Dimensions.get('window');


const CategoriesBrand1 = () => {
  const navigation = useNavigation();
  const [suppliers, setSuppliers] = useState<any[]>([]);


  useEffect(() => {
    const fetchData = async () => {
      try {
     
        const storedSuppliers = await AsyncStorage.getItem('suppliers');
        if (storedSuppliers) {
        
          setSuppliers(JSON.parse(storedSuppliers));
        } else {
         
          const token = await AsyncStorage.getItem('userToken');
          if (token) {
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_home_list',
              {
                client_id: '679',
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMDU3MTkxM2FlYjk2OWQ2OWEwZTc2ODMyNjU0MDNjNmQ0ZjY3M2VmMmUzZTZmYWMwMTc0YjUxM2IyMTI5M2RjNjRmMDY0Mzk2MTA5YzI2YjQiLCJpYXQiOjE3MTY4MDIzNTMuODU5MTY3LCJuYmYiOjE3MTY4MDIzNTMuODU5MTcsImV4cCI6MTc0ODMzODM1My44NDY2OTUsInN1YiI6IjY3OSIsInNjb3BlcyI6W119.YxtyivnNlprD5avq7fZlaP7T3nZYlKbnEsdMuRHR1cm9aHk3LHH_NVM1Fdl7Nt-jDhumui2D2glmHvfBV4G17alBHQr8vDpZsFxdP68-VE-e7YmBOLLx-DpLl492OdLBfrp9vw0-2OpJtiiPXlXJvN_qRWLIi1iiaNb0xXlidLluFaOQH1xjcKflTpCCL5t3H-wXXPBjLc6rcaOCcb5U6c4TT6KXK5fsoAGzQsWJAKSl36LXjHIW5Fy8J4ev8aV1x-KS6heJ04U5Q7q7hYC_D6PjOHPGExrYMhttELmaiQLBIRVJ7QU-hIjSRmJpCxjAxG3ixEO8AEr00DwpoKuS0UFPHM_RH6aSkS2IteKzGWEXFpvCxGeH1rpFavR48PrAxPaUQZRIl9mdfKXDiL-jNTqUB_pqTTd1y56ylgYhQIv8SFnG57Ig1-06F_XcyXW6Qj1qc77xznrLKan2UJ09NcsksnSgjmIXEyDxO7kmHkBgD7NMksVrwdYh1jIiFNLiAoytAt3s9YaviGc4dEwyTjRPi1T7cwC7wwWYjhCQHd0cdFx8ECVzDREII-5ZRcKWt0wVV1ySTKMD_nsRnK3pELRk04PB8UUo_XZNOl1dk3iYH9Ew93W6nXOck1ZLKVjtG8mW_R40iPgk3Z4D2SWTuDdoJL1oH-dThuwENkBMNro',
                device_id: '123456',
              }
            );
            if (
              response.data &&
              response.data.data &&
              response.data.data.suppliers
            ) {
              setSuppliers(response.data.data.suppliers);
           
              await AsyncStorage.setItem(
                'suppliers',
                JSON.stringify(response.data.data.suppliers)
              );
            } else {
              console.error('Invalid response format');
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
          
              {item.user_id === 678 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
            </View>
              )}

              {item.user_id === 673 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
              </View>
              )}

              {item.user_id === 672 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
               </View>
              )}

              {item.user_id === 631 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
              </View>
              )}

              {item.user_id === 624 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
              </View>
              )}

              {item.user_id === 623 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
               </View>
              )}

              {item.user_id === 622 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
               </View>
              )}

              {item.user_id === 621 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
               </View>
              )}

              {item.user_id === 620 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
             </View>
              )}

              {item.user_id === 618 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
                </Text>
                </View>
                </TouchableOpacity>
              </View>
              )}

{item.user_id === 617 && (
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
                source={require('../assets/muttiimg.png')}
              />
              
                  <Text
                  style={{
                    fontSize: 15,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 110,

                    fontWeight: '400',
                    left: 25,
                    textAlign: 'center',
                    
                  }}>
                  Mutti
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
      data={suppliers}
      renderItem={renderItem}
      keyExtractor={item => item.user_id.toString()}
      showsHorizontalScrollIndicator={false}
    />
  );
};
export default CategoriesBrand1;

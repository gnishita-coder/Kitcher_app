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

const Dish_NewProduct6 = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [till_new_product, setTillNewProduct] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedtillNewProduct = await AsyncStorage.getItem('tillNewProduct10');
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
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
                device_id: '123456',
                dish_id: '10',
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
                'tillNewProduct10',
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
export default Dish_NewProduct6;

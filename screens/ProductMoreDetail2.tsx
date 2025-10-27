import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator} from 'react-native';
import axios from 'axios';

import DropDownProductApi2 from '../props/DropDownProductApi2';
import UsedForProductApi2 from '../props/UsedForProductApi2';
import SimilarProductApi2 from '../props/SimilarProductApi2';
import MoreFromSupplierApi2 from '../props/MoreFromSupplierApi2';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProductMoreDetail2 = ({navigation, route}: any) => {
    const [loading, setLoading] = useState(true);
 
  const [data, setProducts] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { fromHome } = route.params || { fromHome: true };


   useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
  
        const storedData = await AsyncStorage.getItem('productDetails1572');
        if (storedData) {
          setProducts(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/product_more_details',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
              device_id: '123456',
              product_id: '1572',
            }
          );
  
          
      
            
          if (response.data && response.data.message === 'success') {
            const productData = response.data.data;
            console.log('Received product data:', productData);
  
            await AsyncStorage.setItem('productData', JSON.stringify(productData));
  
            console.log('Navigating to ProductMoreDetail2');
            navigation.navigate('ProductMoreDetail2', { product_id: '1572' });
          } else {
            console.error('Invalid response format');
          }
        }
      } catch (error : any) {
        console.error('Error fetching data:', error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };
  

    fetchProductData();
}, []); 
  
const handleBackPress = () => {
  if (fromHome) {
    navigation.navigate('Home');
  } else {
    navigation.navigate('Search');
  }
};




  

  const renderItem = ({item}: any) => (
    <View style={{marginTop: 15, backgroundColor:'#fdfdfd'}}>
      <View
        style={{
          width: '93%',
          height: 391,
          backgroundColor: 'white',
          borderRadius: 10,
          shadowColor: '#000',
          shadowOffset: {width: 2, height: 2},
          shadowOpacity: 0.4,
          shadowRadius: 2,
          elevation: 8,
          justifyContent: 'center',
          paddingHorizontal: 30,
          marginBottom: 12,
          alignSelf: 'center',
          flexDirection: 'column',
        }}>
        <View style={{flexDirection: 'row', top: 30, left: 0}}>
          <View
            style={{
              width: 41,
              height: 26,
              borderWidth: 1,
              borderColor: '#FFCA1B',
              borderRadius: 24,
              backgroundColor: '#FCD965',
              bottom:40
             
            }}>
            <Text
              style={{
                fontSize: 13,
                fontWeight: '500',
                color: 'white',
                textAlign: 'center',
                top: 1,
              }}>
              new
            </Text>
          </View>

          <View
            style={{
              width: 90,
              height: 25,
              borderWidth: 1,
              borderColor: '#DD1732',
              borderRadius: 24,
              left: 5,
              backgroundColor: '#DA5466',
              bottom:40
         
            }}>
            <Text
              style={{
                fontSize: 13,
                color: 'white',
                fontWeight: '500',
                textAlign: 'center',
                top: 1,
                
              }}>
              special offer
            </Text>
          </View>
        </View>
        <Image
          source={{uri: item.product_images}}
          style={{width: 300, height: 300, alignSelf: 'center', top: 20}}
        />
      </View>

      <View
        style={{
          width: '93%',
          height: 240,
          backgroundColor: 'white',
          borderRadius: 10,
          shadowColor: '#000',
          shadowOffset: {width: 2, height: 2},
          shadowOpacity: 0.4,
          shadowRadius: 2,
          elevation: 8,
          justifyContent: 'center',
          paddingHorizontal: 30,
          marginBottom: 12,
          alignSelf: 'center',
          flexDirection: 'column',
        }}>
        <View
          style={{
            width: 330,
            height: 140,
            backgroundColor: 'white',
            alignSelf: 'center',
            flexDirection: 'column',
            bottom:10
          }}>
          <Text style={{fontSize: 16, color: '#757575', fontWeight: '400'}}>
            {item.category_name}
          </Text>

          <Text style={{fontSize: 18, color: '#212121', fontWeight: '700', top:5}}>
            {item.product_name}
          </Text>

          <View
                style={{
                  height: 24,
                  backgroundColor: 'white',
                  top: 30,
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    width: 60,
                    height: 26,
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#757575',
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{
                      width: 13.2,
                      height: 13.2,
                      marginTop: 5,
                      marginLeft: 5,
                    }}
                    source={require('../assets/productDetail/material.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      lineHeight: 18,
                      fontWeight: '400',
                      color: '#757575',
                      left: 0,
                      top: 1,
                    }}>
                      {item.measure}
                  </Text>
                </View>

                <View
                  style={{
                    width: 80,
                    height: 26,
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#757575',
                    left: 15,
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{width: 12, height: 12, marginTop: 5, marginLeft: 5}}
                    source={require('../assets/productDetail/Product.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      lineHeight: 18,
                      fontWeight: '400',
                      color: '#757575',
                      textAlign: 'center',
                      top: 2,
                      left: 5,
                    }}>
                    {item.measure_type}
                  </Text>
                </View>

                <View
                  style={{
                    width: 63,
                    height: 26,
                    borderColor: '#757575',
                    borderRadius: 3,
                    borderWidth: 1,
                    left: 30,
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      lineHeight: 18,
                      fontWeight: '400',
                      textAlign: 'center',
                      top: 2,
                    }}>
                   {item.product_code}
                  </Text>
                </View>
              </View>

            

          <View style={{flexDirection: 'row', top: 70, left: 0}}>
          <View
                style={{
                  width: 193,
                  height: 26,
                  backgroundColor: 'white',
                  position: 'absolute',
                  bottom: 0,
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    width: 135,
                    height: 26,
                    borderWidth: 1,
                    borderRadius: 3,
                    borderColor: '#757575',
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{width: 15, height: 15, marginTop: 4, left: 5}}
                    source={require('../assets/productDetail/code.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      lineHeight: 18,
                      fontWeight: '400',
                      textAlign: 'center',
                      top: 2,
                      left: 0,
                    }}>
                  {item.barcode}
                  </Text>
                </View>

                <View
                  style={{
                    width: 51,
                    height: 26,
                    borderWidth: 1,
                    borderRadius: 3,
                    borderColor: '#757575',
                    flexDirection: 'row',
                    left: 10,
                  }}>
                  <Image
                    style={{width: 12, height: 12, marginTop: 5, left: 2}}
                    source={require('../assets/productDetail/temp.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      lineHeight: 18,
                      fontWeight: '400',
                      textAlign: 'center',
                      top: 2,
                      left: 5,
                    }}>
                    {item.pricePerMeasure}
                  </Text>
                </View>
              </View>
          

          </View>

          
        </View>
      </View>
      
      <View>
        <DropDownProductApi2/>
      </View>

      {/* Used For Data */}
      <View>
        <UsedForProductApi2/>
      </View>

      {/* Similiar Product */}
      <View style={{width:'93%', alignSelf:'center', marginTop:10}}>
        <SimilarProductApi2/>
      </View>

      {/* More from Supplier */}
      <View style={{width:'93%', alignSelf:'center', marginTop:10}}>
        <MoreFromSupplierApi2/>
      </View>


    </View>
  );

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:'#fdfdfd'
      
      }}>
        {loading ? ( 
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
            <View style={{flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor:'#fdfdfd'}}>
                <View
              style={{
                width: '100%',
                height: 80,
                backgroundColor: 'white',
                position: 'absolute',
                top: 0,
              }}>
              <View
              style={{
                width: '100%',
                height: 80,
                backgroundColor: 'white',
                shadowColor: '#000',
              shadowOffset: {width: 2, height: 2},
              shadowOpacity: 0.4,
              shadowRadius: 1,
            
              elevation: 8,
                position: 'absolute',
                bottom: 0,
                flexDirection: 'row',
              }}>
                {/* Backpress image */}
                <TouchableOpacity onPress={handleBackPress}>
                  <Image
                    style={{width: 40, height: 40, alignSelf: 'center', left: 15, top:30}}
                    source={require('../assets/productdet/back.png')}
                  />
                </TouchableOpacity>
      
                {/* Notification Icon */}
                <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                  <Image
                    style={{width: 40, height: 40, marginLeft:230, top:25}}
                    source={require('../assets/productdet/notification.png')}
                  />
                </TouchableOpacity>
      
                {/* Cart Icon */}
                <TouchableOpacity onPress={() => 'Home'}>
                  <Image
                    style={{width: 35, height: 35, marginLeft:10, top:30}}
                    source={require('../assets/productdet/Cart.png')}
                  />
                </TouchableOpacity>

                <View style={{alignSelf:'center', right:230, top:10}}>
         <Text ellipsizeMode='tail' style={{fontSize:18, color:'black', fontWeight:'700', }}>
         Polpa di
          </Text>
         </View>
         
              </View>
            </View>
      
            <View
              style={{
                width: '100%',
                height: 100,
                backgroundColor: '#ADD8E6',
                position: 'absolute',
                bottom: 0,
                flexDirection: 'column',
              }}>
              <View style={{width: '100%', height: 42, backgroundColor: 'white'}}>
                <Text
                  style={{
                    fontSize: 17,
                    color: '#272728',
                    fontWeight: '700',
                    left: 10,
                    top: 5,
                  }}>
                  Price: €5.00 per unit (€21.00/kg)
                </Text>
              </View>
      
              <View
                style={{
                  width: '100%',
                  height: 60,
                  backgroundColor: 'white',
                  flexDirection: 'row',
                }}>
                <TouchableOpacity
                  style={{
                    width: 170,
                    height: 45,
                    borderColor: '#DA5466',
                    borderRadius: 11,
                    borderWidth: 1,
                    left: 10,
                    backgroundColor:'#FDF9FA'
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#DA5466',
                      fontWeight: '500',
                      textAlign: 'center',
                      top: 12,
                    }}>
                    Decline
                  </Text>
                </TouchableOpacity>
      
                <TouchableOpacity
                  style={{
                    width: 180,
                    height: 48,
                    borderWidth: 1,
                    borderRadius: 11,
                    borderColor: '#297948',
                    left: 20,
                    backgroundColor:'#EDF3EF'
                  }}>
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#297948',
                      fontWeight: '500',
                      textAlign: 'center',
                      top: 12,
                    }}>
                    Accept
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
      
            <View style={{width: '100%', height: 498, bottom:10 }}>
              <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={(item: any) => item.product_id.toString()}
              />
            </View>
            </View>
            )}
        
    
    </View>
  );
};
export default ProductMoreDetail2;

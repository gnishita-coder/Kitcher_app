import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList, ActivityIndicator} from 'react-native';
import axios from 'axios';
import DropDownProductApi from '../props/DropDownProductApi';
import UsedForProductApi from '../props/UsedForProductApi';
import SimilarProductApi from '../props/SimilarProductApi';
import MoreFromSupplierApi from '../props/MoreFromSupplierApi';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ProductMoreDetail = ({navigation, route}: any) => {
  const [loading, setLoading] = useState(true);
 
  const [data, setProducts] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { fromHome } = route.params || { fromHome: true };
  

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
  
        const storedData = await AsyncStorage.getItem('productDetails1573');
        if (storedData) {
          setProducts(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/product_more_details',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMzRlZTM5ZDEzMDRlNWVmMDkzZDYwZjBlZWEzYWE3MTE4YmRiNzNmZTYzNjA3N2IxNWU3NGIxYmJhNzUxNTc5ZGMxNTUzMThhOTdhZTM2M2YiLCJpYXQiOjE3MjA1MTA4NjIuNzg5NTMxLCJuYmYiOjE3MjA1MTA4NjIuNzg5NTM0LCJleHAiOjE3NTIwNDY4NjIuNzg1NzM0LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.k6NUpvfRNACVI0Te-cbH1ZpaAJkYcSrtE8gzGPhkMEkM-ARzlSKrjKxCgxhp9Z0fMw78wmOCHM_l-YoiSiwlYHwhwRv-XRPZoF0yRS3NecfEc_jT2ZojicaA6ttZ_pTs7M_yx5osshOcfla195AFwm2nCtUwN96eXSiKzz0EdTTOKo0kdBtjY9YnDeEirc1onqMN785bR6W9ss1mCHq7vFFaj4gzY6VO_nzFyPxc9TyAvCns7kPYSgt_g3ohwQfPjDpY5M_orL6dKI9_osNCwWKIbuASQdd73lcU9kg0hb8gtFg4VfnyQQLd2oF1gGsDe6oWCkE31HEK8wBnbg8bZhxwgU7FWJ-32OfPXcJnNnDih3wqFrdzOGTPc_wBxMAwdw7Mwfx-4LEFD7-UrgDgdHP3IAI8xRq_I_Lh5xq0N6f2m8bnbMmtehkeSXkMv3Z79-_s-jy5m_wJjihkaEdvMDr1JiGLMNo_98knmz6lBwIcP_2O_fyEm-otoJQCBZ_YENGZotaVR2jZ5_3fRLX4tTKtHUMyG8kXDR-B26-ELakUpRM_zaw_aLewzP3Ulg5h86ONlTtwiKzZkHqR8a_XTIKOzSxU_V1zISIiyhVhU8QhENQqi2Lkp_3CNGxl5wjQyrCB91O0QUrCcMPqgkmmiGfU9_TYQWwiWnlAHS8_6jU',
              device_id: '123456',
              product_id: '1573',
            }
          );
  
          
      
            
          if (response.data && response.data.message === 'success') {
            const productData = response.data.data;
            console.log('Received product data:', productData);
  
            await AsyncStorage.setItem('productData', JSON.stringify(productData));
  
            console.log('Navigating to ProductMoreDetail');
            navigation.navigate('ProductMoreDetail', { product_id: '1573' });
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
    <View style={{marginTop: 15, backgroundColor:'#FFFFFF'}}>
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
          height: 210,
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
          }}>
          <Text style={{fontSize: 16, color: '#757575', fontWeight: '400'}}>
            {item.category_name}
          </Text>

          <Text style={{fontSize: 18, color: '#212121', fontWeight: '700', top:5, }}>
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
                    width: 62,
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
                    width: 100,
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
        <DropDownProductApi/>
      </View>

      {/* Used For Data */}
      <View>
        <UsedForProductApi/>
      </View>

      {/* Similiar Product */}
      <View style={{width:'93%', alignSelf:'center', marginTop:10}}>
        <SimilarProductApi/>
      </View>

      {/* More from Supplier */}
      <View style={{width:'93%', alignSelf:'center', marginTop:10}}>
        <MoreFromSupplierApi/>
      </View>


    </View>
  );

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor:'white'
      
      }}>

         {loading ? ( 
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <View style={{ flex: 1,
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

                <View style={{alignSelf:'center', right:260, top:10}}>
         <Text ellipsizeMode='tail' 
         style={{fontSize:18, color:'black', fontWeight:'700', }}>
         Mountain Cheese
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
export default ProductMoreDetail;

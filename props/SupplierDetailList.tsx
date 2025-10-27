import React, { useEffect, useState } from 'react';
import {Image, ScrollView, Text, View, TouchableOpacity} from 'react-native';
import BuyAgainProps from './BuyAgainProps';
import SuppliersProps from './SuppliersProps';
import BrandsProps from './BrandsProps';
import MostPopularProps from './MostPopularProps';
import NewProductsProps from './NewProductsProps';
import SupplierAllProductProps from './SupplierAllProductProps';
import AsyncStorage from '@react-native-async-storage/async-storage';

import axios from 'axios';

const SupplierDetailList = ({navigation} : any) => {
  const [loading, setLoading] = useState(true);

  const [data, setSupplier] = useState<any[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
     
        const storedData = await AsyncStorage.getItem('supplierDetail');
        if (storedData) {
    
          setSupplier(JSON.parse(storedData));
        } else {
         
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiMjVkMWZkODBiZDFkOGU3ZTBjZTYxYTI2ZTAyNGFjYzRiZWE0NmQ3NmI2MzNlNDJiYjRiM2Q5OTg5MTY2NmY4YzdjOGMxMDUwZDJmNWQyZGUiLCJpYXQiOjE3MTc0MDYyNDUuMzU4NjA4LCJuYmYiOjE3MTc0MDYyNDUuMzU4NjEzLCJleHAiOjE3NDg5NDIyNDUuMzQ3OTg5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.QvOkCumJu4x1110LQLB62ywczpsIbQ5bVT2z5pa0EryPPZy7lIgW5c_OUejoGYOxneth_gCRo3NUq_TwFdQYpbIi1qurFyhhsHmfDjyXT5paW5iOPvrakQwRdIE7wmKXBo9yt0To3ytYNzYRITwTvM_-RlHNSi0R4Um88UqRv9Tp4w3BBf2RDzcZgg5sQ9zCcWEZRX2T96POr5gZni8F2-UjshP-0DfagIjbPBNu202vk7vPQgdR9qEMflJp2h11ifT5Et_U7oGhaApMmW9I0nJC_Qk_0cZ6lvjCpZEX3q0-A-zzBHzsLx4wA2nSnJSzRz4YsoYV6URYwAjYZdaVwKBPRNzSugICH5805FVe-c4_kpxIu8N7m6uKfK6NepSt0Q4vW1Ry_Y-bhLQ-C6_INzsMVvwEg5TyndJ9xHXQjk0hQeeXnzJgTEE75JoyGct0KE6voqssl9lVFTR9FA8_oFRM8dS2D3poqeMxl0QtqkGRLu8FG4TkV9h_fj364WO_mEMutmWZQl__i86JV68vuC5HuNK1vF42h9pwaRacC-qmlO1NaRvqPEYoewD1rvwz5Bi-fQzfzOwTsxewLlX3Y4GopoWNewxKKq7hjI1l-50qZnlcQPmIV2G3933PQttSafykgltNuosSmr-dqufwmEiHaTpI0nppsoB83ZeJWlA',
              device_id: '123456',
              supplier_id: '678',
            }
          );

          console.log('Response Data:', response.data);

          if (
            response.data &&
            response.data.message === 'Success' &&
            response.data.data &&
            response.data.data.product_id
          ) {
            setSupplier([response.data.data]);
            await AsyncStorage.setItem('supplierDetail', JSON.stringify([response.data.data]));
          } else {
            console.error('Invalid response format');
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  return (
    
      
      

       
        

     

      <View style={{backgroundColor:'#f9f9f9', top:30}}>
         {/* Buy Again */}

       <View style={{height: 340, top: 25, width: '94%', left: 8, }}>
                <View style={{flexDirection: 'row', width: '100%', height: 40}}>
                  <Text
                    style={{
                      fontSize: 18,
                      color: '#000000',
                      position: 'absolute',
                      top: 0,
                      left: 10,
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
                        fontSize: 14,
                        color: '#424242',
                        top: 2,
                        right: 5,
                        fontWeight: '700',
                      }}>
                      See More
                    </Text>
                    <Image
                      style={{top: 5, left: 10, width: 15, height: 15}}
                      source={require('../assets/Vector.png')}
                    />
                  </TouchableOpacity>
                </View>

               <BuyAgainProps/>
              </View>

              {/* Brands*/}

              <View style={{height: 230, top: 35, width: '94%', left: 8}}>
                <View style={{flexDirection: 'row', width: '100%', height: 40}}>
                  <Text
                    style={{
                      fontSize: 18,
                      color: '#000000',
                      position: 'absolute',
                      top: 0,
                      left: 8,
                      fontWeight: 'bold',
                    }}>
                   Brands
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
                        fontSize: 14,
                        color: '#424242',
                        top: 2,
                        right: 0,
                        fontWeight: '700',
                      }}>
                      See More
                    </Text>
                    <Image
                      style={{top: 5, left: 12, width: 15, height: 15}}
                      source={require('../assets/Vector.png')}
                    />
                  </TouchableOpacity>
                </View>

                <View style={{width: '100%', height: 185.59, left: 0}}>
                  <BrandsProps />
                </View>


              </View>

               {/* Most Popular */}

               <View style={{height: 330, top: 50, width: '94%', left: 8}}>
                <View style={{flexDirection: 'row', width: '100%', height: 40}}>
                  <Text
                    style={{
                      fontSize: 18,
                      color: '#000000',
                      position: 'absolute',
                      top: 0,
                      left: 10,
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
                        fontSize: 14,
                        color: '#424242',
                        top: 2,
                        right: 5,
                        fontWeight: '700',
                      }}>
                      See More
                    </Text>
                    <Image
                      style={{top: 5, left: 10, width: 15, height: 15}}
                      source={require('../assets/Vector.png')}
                    />
                  </TouchableOpacity>
                </View>

                <MostPopularProps />
              </View>

               {/* New Product */}

               <View style={{height: 340, top: 60, width: '94%', left: 8}}>
                <View style={{flexDirection: 'row', width: '100%', height: 40}}>
                  <Text
                    style={{
                      fontSize: 18,
                      color: '#000000',
                      position: 'absolute',
                      top: 0,
                      left: 10,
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
                        fontSize: 14,
                        color: '#424242',
                        top: 2,
                        right: 0,
                        fontWeight: '700',
                      }}>
                      See More
                    </Text>
                    <Image
                      style={{top: 5, left: 12, width: 15, height: 15}}
                      source={require('../assets/Vector.png')}
                    />
                  </TouchableOpacity>
                </View>

                <NewProductsProps />
              </View>

              <View style={{width:'100%', height:950, top:60}}>

                <Text style={{fontSize:20, color:'black', fontWeight:'700', textAlign:'center'}}>
                All Products
                </Text>

               <View style={{top:0}}>
               <SupplierAllProductProps />
               </View>


              </View>
      </View>


  );
};

export default SupplierDetailList;

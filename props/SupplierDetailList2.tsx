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

const SupplierDetailList2 = ({navigation} : any) => {
  const [loading, setLoading] = useState(true);

  const [data, setSupplier] = useState<any[]>([]);
  const [error, setError] = useState(null);


  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('supplierDetail763');
        if (storedData) {
          setSupplier(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNmUwMzhiMTU3MTA1YTAxNmI4N2U4MTVjMTU3NzJkZWE1Zjk5YzJkYTNlZjdhODJiYTg0ZTNlN2EyMWU3ZDVkZWM3NzgzYzdmMTRkYzMyN2YiLCJpYXQiOjE3MTc0Nzk5MjMuNTU1NDE2LCJuYmYiOjE3MTc0Nzk5MjMuNTU1NDE5LCJleHAiOjE3NDkwMTU5MjMuNTQ5NjU5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.a5V_gffo6ISJ9A_MvGIvZBktTySXD5RqpfsBZWnzDN6Cp2_IMlkWcC99xqX2DVr24hqlg5UHMEbkkuDFB4JtA4MZpAIN0eXIY3hy4Fc8i-8vgWeF_opbCcbNyta5eh9pLRZrJ6zuN22iJ1JBV1A2ZMHfUm8YMTsL7omin-qji7Ln3bEPefr0SPZ7HPXWs-hlZ8FlrVV4v9nbJb9TTvk0HdwRlcTQ3YiCs1p6YujXnkTtD1mxf1aJ-HQWCdU6e07Tt2rrVJJAujDmoaCs1i9QsPvSmlEK8_dDFZVdNGYy1Fyt3dIEMTkZIWswjvg1ltuG4f_svHYA_vhfHvfeP5Z6EBpayq1l2ItsrP8veuQ7wf0umEes8PxrSsVUGfacp2klIoQ5gbCJhomiDguG4gH5mGJam1EGLM1700_wZu9Xu9tQtRlf9fWB3K_XyY2dGfah921ZDl2kqpnQ_-LXhwILM5uDHxAiiTIxifShXeQfw7EZLGCDNYOMLxD5_7mB5l-CjlPkrAIzWPrf6aogm1NSuZdU1zgTv7vetbEK8nL5jwByXGCsbHCTclXwvBdXrV08AfPQ6m9nL2UXlL5rlbC59MzMFxG3IGDfvUZ4ZcLUC06HKZHKTsWwWSXhb-ZTlMuHAXe6uL93qQLABivoRDuyHrgOrqYa45SZKYQi4HDEzqw',
              device_id: '123456',
              supplier_id: '673',
            }
          );

          console.log('Response Data:', response.data);

          if (
            response.data &&
            response.data.message === 'success' && 
            response.data.data &&
            response.data.data.length > 0 
          ) {
            setSupplier(response.data.data);
            await AsyncStorage.setItem('supplierDetail763', JSON.stringify(response.data.data));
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


  return (
    
      
      

       
        

     

      <View style={{backgroundColor:'#f9f9f9', top:-170}}>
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
                    Buy category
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

                <BuyAgainProps />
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

export default SupplierDetailList2;

// import React, {useState, useEffect} from 'react';

import React, { useState } from 'react';

import {View, Text, Image, ActivityIndicator, ScrollView, TouchableOpacity} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import SupplierDetailList6 from './SupplierDetailList6';

const SuppliersDetailProp6 = () => {
  const [data, setSupplier] = React.useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('supplierDetail622');
        if (storedData) {
          setSupplier(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNmUwMzhiMTU3MTA1YTAxNmI4N2U4MTVjMTU3NzJkZWE1Zjk5YzJkYTNlZjdhODJiYTg0ZTNlN2EyMWU3ZDVkZWM3NzgzYzdmMTRkYzMyN2YiLCJpYXQiOjE3MTc0Nzk5MjMuNTU1NDE2LCJuYmYiOjE3MTc0Nzk5MjMuNTU1NDE5LCJleHAiOjE3NDkwMTU5MjMuNTQ5NjU5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.a5V_gffo6ISJ9A_MvGIvZBktTySXD5RqpfsBZWnzDN6Cp2_IMlkWcC99xqX2DVr24hqlg5UHMEbkkuDFB4JtA4MZpAIN0eXIY3hy4Fc8i-8vgWeF_opbCcbNyta5eh9pLRZrJ6zuN22iJ1JBV1A2ZMHfUm8YMTsL7omin-qji7Ln3bEPefr0SPZ7HPXWs-hlZ8FlrVV4v9nbJb9TTvk0HdwRlcTQ3YiCs1p6YujXnkTtD1mxf1aJ-HQWCdU6e07Tt2rrVJJAujDmoaCs1i9QsPvSmlEK8_dDFZVdNGYy1Fyt3dIEMTkZIWswjvg1ltuG4f_svHYA_vhfHvfeP5Z6EBpayq1l2ItsrP8veuQ7wf0umEes8PxrSsVUGfacp2klIoQ5gbCJhomiDguG4gH5mGJam1EGLM1700_wZu9Xu9tQtRlf9fWB3K_XyY2dGfah921ZDl2kqpnQ_-LXhwILM5uDHxAiiTIxifShXeQfw7EZLGCDNYOMLxD5_7mB5l-CjlPkrAIzWPrf6aogm1NSuZdU1zgTv7vetbEK8nL5jwByXGCsbHCTclXwvBdXrV08AfPQ6m9nL2UXlL5rlbC59MzMFxG3IGDfvUZ4ZcLUC06HKZHKTsWwWSXhb-ZTlMuHAXe6uL93qQLABivoRDuyHrgOrqYa45SZKYQi4HDEzqw',
              device_id: '123456',
              supplier_id: '622',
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
            await AsyncStorage.setItem('supplierDetail622', JSON.stringify(response.data.data));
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

  if (loading) {
    return <ActivityIndicator size={'large'} />;
  }

  if (error) {
    return <Text>Error: {error.message}</Text>;
  }

  const supplier = data[0]; 

  return (
    <ScrollView
      bounces={false}
      contentContainerStyle={{
        flexGrow: 1,
        maxHeight:'500%',
        backgroundColor: 'white',
        top: 1,
      }}>
      <View
        style={{
          width: '100%',
          height: 375,
          flexDirection: 'column',
        }}>
        <Image
         source={{uri: supplier.banner_image}}
          style={{width: 400, height: 200, resizeMode: 'cover',}}
        />

        <View style={{width: '100%', height: 240,   
             }}>
               
         <View style={{
              shadowColor: '#A6A6A6',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 8,
              elevation: 10, width: 130,borderRadius: 100, alignSelf: 'center',
              bottom: 60,
              height: 130,
             }}>
         <Image
           
           source={{uri: supplier.profile_image}}
           style={{
             alignSelf: 'center',
             
             height: 130,
             width: 130,
             borderRadius: 100,
             
             
           }}
         />
         </View>

          <View
            style={{
              height: 70,
              width: '76%',
              backgroundColor: 'white',
              alignSelf: 'center',
              bottom: 50,
            }}>
            <Text
              numberOfLines={5}
              ellipsizeMode='tail'
              style={{
                fontSize: 13,
                color: '#757575',
                lineHeight: 20,
                fontWeight: '400',
                textAlign: 'center',
              }}>
              {supplier.description}
            </Text>
          </View>

          <View
            style={{
              width: '55%',
              height: 50,
              backgroundColor: 'white',
              alignSelf: 'center',
              position: 'absolute',
              bottom: 0,
              left:80,
              flexDirection: 'row',
            }}>
            <View
              style={{
                width: 75,
                height: 50,
                backgroundColor: 'white',
                flexDirection: 'column',
              }}>
              <Image
                style={{width: 30, height: 30, alignSelf: 'center', top: 5}}
                source={require('../assets/supplierDetail/img3.png')}
              />

              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  fontWeight: '400',
                  textAlign: 'center',
                  top: 5,
                }}>
                Orders
              </Text>
            </View>

            <View style={{width: 75, height: 50, backgroundColor: 'white'}}>
              <Image
                style={{width: 25, height: 25, alignSelf: 'center', top: 10}}
                source={require('../assets/supplierDetail/img4.png')}
              />

              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  fontWeight: '400',
                  textAlign: 'center',
                  top: 10,
                }}>
                Prices
              </Text>
            </View>

            <View style={{width: 75, height: 50, backgroundColor: 'white'}}>
              <Image
                style={{width: 25, height: 25, alignSelf: 'center', top: 10}}
                source={require('../assets/supplierDetail/img5.png')}
              />

              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  fontWeight: '400',
                  textAlign: 'center',
                  top: 10,
                }}>
                Message
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{marginTop: 250}}>
        <SupplierDetailList6 />
      </View>
    </ScrollView>
  );
};

export default SuppliersDetailProp6;

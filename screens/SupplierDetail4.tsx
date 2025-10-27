import React, {useEffect, useState} from 'react';
import {View, Text, SafeAreaView, TouchableOpacity, Image} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

import SupplierDetailTabs4 from '../props/SupplierDetailTabs4';

const SupplierDetail4 = ({navigation}: any) => {
  const [activeTab, setActiveTab] = useState('Tab1');
  const [loading, setLoading] = useState(true);

  const [data, setSupplier] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('supplierDetail624');
        if (storedData) {
          setSupplier(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNmUwMzhiMTU3MTA1YTAxNmI4N2U4MTVjMTU3NzJkZWE1Zjk5YzJkYTNlZjdhODJiYTg0ZTNlN2EyMWU3ZDVkZWM3NzgzYzdmMTRkYzMyN2YiLCJpYXQiOjE3MTc0Nzk5MjMuNTU1NDE2LCJuYmYiOjE3MTc0Nzk5MjMuNTU1NDE5LCJleHAiOjE3NDkwMTU5MjMuNTQ5NjU5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.a5V_gffo6ISJ9A_MvGIvZBktTySXD5RqpfsBZWnzDN6Cp2_IMlkWcC99xqX2DVr24hqlg5UHMEbkkuDFB4JtA4MZpAIN0eXIY3hy4Fc8i-8vgWeF_opbCcbNyta5eh9pLRZrJ6zuN22iJ1JBV1A2ZMHfUm8YMTsL7omin-qji7Ln3bEPefr0SPZ7HPXWs-hlZ8FlrVV4v9nbJb9TTvk0HdwRlcTQ3YiCs1p6YujXnkTtD1mxf1aJ-HQWCdU6e07Tt2rrVJJAujDmoaCs1i9QsPvSmlEK8_dDFZVdNGYy1Fyt3dIEMTkZIWswjvg1ltuG4f_svHYA_vhfHvfeP5Z6EBpayq1l2ItsrP8veuQ7wf0umEes8PxrSsVUGfacp2klIoQ5gbCJhomiDguG4gH5mGJam1EGLM1700_wZu9Xu9tQtRlf9fWB3K_XyY2dGfah921ZDl2kqpnQ_-LXhwILM5uDHxAiiTIxifShXeQfw7EZLGCDNYOMLxD5_7mB5l-CjlPkrAIzWPrf6aogm1NSuZdU1zgTv7vetbEK8nL5jwByXGCsbHCTclXwvBdXrV08AfPQ6m9nL2UXlL5rlbC59MzMFxG3IGDfvUZ4ZcLUC06HKZHKTsWwWSXhb-ZTlMuHAXe6uL93qQLABivoRDuyHrgOrqYa45SZKYQi4HDEzqw',
              device_id: '123456',
              supplier_id: '624',
            },
          );

          console.log('Response Data:', response.data);

          if (
            response.data &&
            response.data.message === 'success' &&
            response.data.data &&
            response.data.data.length > 0
          ) {
            setSupplier(response.data.data);
            await AsyncStorage.setItem(
              'supplierDetail624',
              JSON.stringify(response.data.data),
            );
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
    <SafeAreaView style={{flex: 1, backgroundColor: 'white'}}>
      <View
        style={{
          backgroundColor: 'white',
          height: 50,
          flexDirection: 'row',
          marginTop: 30,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={{position: 'absolute', top: 10, left: 20}}>
          <Image
            style={{width: 25, height: 25}}
            source={require('../assets/quotesImage/backpress.png')}
          />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 19,
            color: '#424242',
            position: 'absolute',
            top: 10,
            left: 80,
            fontWeight: '700',
          }}>
          Warangna Leaves
        </Text>

        <TouchableOpacity style={{position: 'absolute', right: 70, top: 0}}>
          <Image
            style={{width: 40, height: 40}}
            source={require('../assets/quotesImage/notification.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={{position: 'absolute', right: 20, top: 5}}>
          <Image
            style={{width: 38, height: 35.48}}
            source={require('../assets/orders/Cart.png')}
          />
        </TouchableOpacity>
      </View>

      <SupplierDetailTabs4 />
    </SafeAreaView>
  );
};

export default SupplierDetail4;

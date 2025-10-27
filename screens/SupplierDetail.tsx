import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,

} from 'react-native';


import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import SupplierDetailTabs from '../props/SupplierDetailTabs';

const SupplierDetail = ({navigation}: any) => {
  const [activeTab, setActiveTab] = useState('Tab1');
  const [loading, setLoading] = useState(true);

  const [data, setSupplier] = useState<any[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
     
        const storedData = await AsyncStorage.getItem('supplierDetail768');
        if (storedData) {
    
          setSupplier(JSON.parse(storedData));
        } else {
         
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
              device_id: '123456',
              supplier_id: '678',
            }
          );

          console.log('Response Data:', response.data);

          if (
            response.data &&
            response.data.message === 'Success' &&
            response.data.data &&
            response.data.data.supplier_id
          ) {
            setSupplier([response.data.data]);
            await AsyncStorage.setItem('supplierDetail768', JSON.stringify([response.data.data]));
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
    <SafeAreaView style={{flex: 1, backgroundColor:'white'}}>
      <View
        style={{backgroundColor: 'white', height: 50, flexDirection: 'row',  marginTop: 30,}}>
        <TouchableOpacity onPress={() => navigation.navigate('Home')} style={{position: 'absolute', top: 10, left: 20}}>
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
            left: 100,
            fontWeight: '700',
          }}>
          N.K. MODI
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

      <SupplierDetailTabs />
    </SafeAreaView>
  );
};

export default SupplierDetail;

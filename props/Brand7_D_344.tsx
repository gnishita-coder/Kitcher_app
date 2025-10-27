import React, { useState, useEffect } from "react";
import { View, Text, SafeAreaView , TouchableOpacity, Image, } from "react-native";
import Dish_Tab1 from "./Dish_Tab1";

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import Brand_Tab_388 from "./Brand_Tab_388";
import Brand_Tab_363 from "./Brand_Tab_363";
import Brand_Tab_348 from "./Brand_Tab_348";
import Brand_Tab_362 from "./Brand_Tab_362";
import Brand_Tab_346 from "./Brand_Tab_346";
import Brand_Tab_345 from "./Brand_Tab_345";
import Brand_Tab_344 from "./Brand_Tab_344";

const Brand7_D_344 = ({navigation, route}: any) => {

    const [data, setSupplier] = useState<any[]>([]);
    const [brands, setBrands] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const { fromHome } = route.params || { fromHome: true };
    



    useEffect(() => {
        const fetchBrandData = async () => {
          try {
            setLoading(true);
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_brand',
              {
                brand_id: '344', 
                user_id: '679',
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA', 
                device_id: '123456',
              }
            );
            if (response.data && response.data.message === 'success') {
              const brandData = response.data.data;
              setSupplier(brandData);
              await AsyncStorage.setItem('brandData', JSON.stringify(brandData));
            } else {
              console.error('Invalid response format');
            }
          } catch (error : any) {
            console.error('Error fetching data:', error);
            setError(error);
          } finally {
            setLoading(false);
          }
        };
        fetchBrandData();
      }, []);


      const handleBackPress = () => {
        if (fromHome) {
          navigation.navigate('SupplierDetail7');
        } else {
          navigation.navigate('Search');
        }
      };
      


    return(
        <SafeAreaView style={{flex: 1,   shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.5,
            shadowRadius: 2,
            elevation: 2, backgroundColor:'#f9f9f9',}}>
        <View
          style={{backgroundColor: 'white', height: 75, flexDirection: 'row',  marginTop: 0,}}>
          <TouchableOpacity 
              onPress={handleBackPress} 
          style={{position: 'absolute', top: 35, left: 20}}>
            <Image
              style={{width: 25, height: 25}}
              source={require('../assets/quotesImage/backpress.png')}
            />
          </TouchableOpacity>
  
          <Text
            style={{
              fontSize: 20,
              color: '#424242',
              position: 'absolute',
              top: 30,
              left: 110,
              fontWeight: '700',
            }}>
            IndigloLopa
          </Text>
  
          <TouchableOpacity style={{position: 'absolute', right: 70, top: 15}}>
            <Image
              style={{width: 40, height: 40}}
              source={require('../assets/quotesImage/notification.png')}
            />
          </TouchableOpacity>
  
          <TouchableOpacity style={{position: 'absolute', right: 20, top: 20}}>
            <Image
              style={{width: 38, height: 35.48}}
              source={require('../assets/orders/Cart.png')}
            />
          </TouchableOpacity>
        </View>
  
        {/* <OrderTab /> */}
       <Brand_Tab_344/>
      </SafeAreaView>
    )
}
export default Brand7_D_344
import React from "react";
import { View, Text, SafeAreaView , TouchableOpacity, Image} from "react-native";
import axios from 'axios';

import Dish_Tab6 from "../props/Dish_Tab6";

const Brand_1 = ({navigation}: any) => {
  const handleImageClick = async (item: any) => {
    const requestBody = {
      brand_id: '346',
      user_id: '679',
      auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
      device_id: '123456'
    };

    try {
      const response = await axios.post
      ('https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_brand', requestBody);
      const brandData = response.data.data;

      const matchedBrand = brandData.find(
        (brand: any) => brand.model_number === item.model_number && brand.model_name === item.model_name
      );

      if (matchedBrand) {
        navigation.navigate('Brand_Detail_1', { brand_id: matchedBrand.brand_id });
      } else {
        console.log('No matching brand found.');
      }
    } catch (error) {
      console.error('Error fetching brand data:', error);
    }
  };

  return(
    <SafeAreaView style={{flex: 1, backgroundColor:'white'}}>
      <View
        style={{backgroundColor: 'white', height: 50, flexDirection: 'row',  marginTop: 10,}}>
        <TouchableOpacity onPress={() => navigation.navigate('Search')} style={{position: 'absolute', top: 10, left: 20}}>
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
            top: 10,
            left: 140,
            fontWeight: '700',
          }}>
          Dessert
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

      {/* <OrderTab /> */}
      {/* <Dish_Tab6 handleImageClick={handleImageClick} /> */}
    </SafeAreaView>
  );
};

export default Brand_1;

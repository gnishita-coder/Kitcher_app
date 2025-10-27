import React, { useEffect, useState } from "react";
import { View, Text, SafeAreaView, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import CategoriesTab1 from "../props/CategoriesTab1";
import CategoriesTab2 from "../props/CategoriesTab2";
import CategoriesTab6 from "../props/CategoriesTab6";
import CategoriesTab7 from "../props/CategoriesTab7";
import CategoriesTab8 from "../props/CategoriesTab8";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from "axios";

const CategoriesList8 = ({navigation, route}: any) => {

  const [data, setSupplier] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { fromHome } = route.params || { fromHome: true };
  


  useEffect(() => {
    const fetchCategoryData = async () => {
      try {
        setLoading(true);
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category',
          {
            category_id: '133', 
            user_id: '679',
            auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qAr', 
            device_id: '123456',
          }
        );
        if (response.data && response.data.message === 'success') {
          const categoryData = response.data.data;
          console.log('Received category data:', categoryData); 
          setSupplier(categoryData);
          await AsyncStorage.setItem('categoryData', JSON.stringify(categoryData));
          
      
          console.log('Navigating to CategoriesList'); 
          navigation.navigate('CategoriesList', { category_id: '133' }); 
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

    fetchCategoryData();
  }, []);

  const handleBackPress = () => {
    if (fromHome) {
      navigation.navigate('Home');
    } else {
      navigation.navigate('Search');
    }
  };



  return(
    <SafeAreaView style={{flex: 1, backgroundColor:'#f9f9f9'}}>
      <View style={{ backgroundColor: 'white', height: 75, flexDirection: 'row', marginTop: 0 }}>
        <TouchableOpacity  onPress={handleBackPress}  
        style={{ position: 'absolute', top: 24, left: 20 }}>
          <Image style={{ width: 30, height: 30 }} source={require('../assets/quotesImage/backpress.png')} />
        </TouchableOpacity>

        <Text 
        style={{ fontSize: 18, color: '#424242', 
        position: 'absolute', top: 25, left: 110, fontWeight: '700' }}>
        Condiments
        </Text>

        <TouchableOpacity style={{ position: 'absolute', right: 70, top: 15 }}>
          <Image style={{ width: 40, height: 40 }} source={require('../assets/quotesImage/notification.png')} />
        </TouchableOpacity>
 
        <TouchableOpacity style={{ position: 'absolute', right: 20, top: 20 }}>
          <Image style={{ width: 38, height: 35.48 }} source={require('../assets/orders/Cart.png')} />
        </TouchableOpacity>
      </View>

       {/* <OrderTab /> */}
       {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : error ? (
        <Text style={{ color: 'red', textAlign: 'center', marginTop: 20 }}>{error}</Text>
      ) : (
        <CategoriesTab8 />
      )}
    </SafeAreaView>
  )
}
 export default CategoriesList8
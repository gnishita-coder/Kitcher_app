import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import {Image} from 'react-native-elements';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import BuyAgainProps from './BuyAgainProps';
import BuyAgainCategorie from './BuyAgainCategorie';
import CategoriesBrand1 from './CategoriesBrand1';
import CategoriesSpecialOffer1 from './CategoriesSpecialOffer1';
import CategorieNewProduct1 from './CategorieNewProduct1';
import NewProductData from '../screens/NewProductData';
import CategorieAllProduct1 from './CategorieAllProduct1';
import Dish_Brands1 from './Dish_Brands1';
import Dish_All_Product1 from './Dish_All_Product1';
import BrandsProps from './BrandsProps';
import Categories_Brands from './Categories_Brands';
import Categories_new_product_props from './Categories_new_product_props';
import Categories_All_Product10 from './Categories_All_Product10';
import Categories_All_Product9 from './Categories_All_Product9';
import Dish_Brands3 from './Dish_Brands3';
import Categories_Brand8 from './Categories_Brand8';
import Categories_All_Product8 from './Categories_All_Product8';
import CategorieAllProduct2 from './CategorieAllProduct2';

const CategoriesDetail1 = () => {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedCategories = await AsyncStorage.getItem('categories');
        if (storedCategories) {
          setData(JSON.parse(storedCategories));
        } else {
          const token = await AsyncStorage.getItem('userToken');
          if (token) {
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category',
              {
                client_id: '679',
                auth_token:
                  'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
                device_id: '123456',
                dish_id: ['50','49'], 
              },
            );
            if (
              response.data &&
              response.data.data &&
              response.data.data.data
            ) {
              setData(response.data.data.data);
              await AsyncStorage.setItem(
                'categories',
                JSON.stringify(response.data.data.data),
              );
            } else {
              console.error('Invalid response format');
            }
          } else {
            console.log('Token not found');
          }
        }
      } catch (error: any) {
        console.error('Error fetching data:', error);
        setError(error.toString());
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <ScrollView style={{backgroundColor: '#f9f9f9'}}>
      <View style={{flex: 1, alignItems: 'center', marginBottom: -90}}>
        {/* buy again */}
        <View style={{height: 365, top: 20, width: '94%', left: 0}}>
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
                  right: 12,
                  fontWeight: '900',
                }}>
                See More
              </Text>
              <Image
                style={{top: 5, left: 0, width: 15, height: 15}}
                source={require('../assets/Vector.png')}
              />
            </TouchableOpacity>
          </View>

          <BuyAgainCategorie />
        </View>

        {/* brand */}
        <View style={{height: 365, top: 20, width: '94%', left: 0}}>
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
                  fontSize: 15,
                  color: '#424242',
                  top: 2,
                  right: 10,
                  fontWeight: '700',
                }}>
                See More
              </Text>
              <Image
                style={{top: 5, left: 0, width: 15, height: 15}}
                source={require('../assets/Vector.png')}
              />
            </TouchableOpacity>
          </View>

         <View style={{}}>
         <Categories_Brands />
         </View>
        </View>

        {/* Special offer */}
        <View style={{height: 365, top: -100, width: '94%', left: 0}}>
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
              Special offers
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
                  fontSize: 15,
                  color: '#424242',
                  top: 2,
                  right: 10,
                  fontWeight: '700',
                }}>
                See More
              </Text>
              <Image
                style={{top: 5, left: 0, width: 15, height: 15}}
                source={require('../assets/Vector.png')}
              />
            </TouchableOpacity>
          </View>
<CategoriesSpecialOffer1/>
        </View>

        {/* New product  */}
     
        <View style={{height: 365, top: -100, width: '94%', left: 0}}>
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
              style={{
                flexDirection: 'row',
                height: 40,
                position: 'absolute',
                right: 20,
              }}>
              <Text
                style={{
                  fontSize: 15,
                  color: '#424242',
                  top: 2,
                  right: 10,
                  fontWeight: '700',
                }}>
                See More
              </Text>
              <Image
                style={{top: 5, left: 0, width: 15, height: 15}}
                source={require('../assets/Vector.png')}
              />
            </TouchableOpacity>
          </View>
<CategorieNewProduct1/>
        </View>

         {/* all Product */}
   <View style={{ top: -100, width: '94%', left: 0, }}>
          <View style={{ width: '100%', height: 40,}}>
            <Text
              style={{
                fontSize: 18,
                color: '#000000',
                position: 'absolute',
                top: 15,
                left: 130,
                fontWeight: 'bold',
                textAlign:'center'
              }}>
              All Products
            </Text>

            
          
          </View>
         <View style={{top:15}}>
         <CategorieAllProduct1/>
         </View>
        </View>

      </View>
    </ScrollView>
  );
};
export default CategoriesDetail1;

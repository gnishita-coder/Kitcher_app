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
import CategorieAllProduct3 from './CategorieAllProduct3';
import CategorieAllProduct4 from './CategorieAllProduct4';
import CategorieNewProduct5 from './CategorieNewProduct5';
import CategorieAllProduct5 from './CategorieAllProduct5';
import CategoriesBrand6 from './CategoriesBrand6';
import CategorieNewProduct6 from './CategorieNewProduct6';
import CategorieAllProduct6 from './CategorieAllProduct6';
import CategoriesBrand7 from './CategoriesBrand7';
import CategorieAllProduct7 from './CategorieAllProduct7';

const CategoriesDetail7 = () => {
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
                  'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNjhkOTQzYTY2MzkyZDMwNTliNzA4ZmY4Nzc0MzBkMDE3YTA3MDgzYmZiMWNjNGQwOGNhZDYwM2Y1MTc0ZTg2OTRjYzFlODlhNTE3MjhmMmEiLCJpYXQiOjE3MTc2NTkyMTYuMDg0NzE1LCJuYmYiOjE3MTc2NTkyMTYuMDg0NzE5LCJleHAiOjE3NDkxOTUyMTYuMDc5MDIzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.LHtfJPfYy2ZxIcI91HEqBMDF8mdSK7C6TR21mYWGEC1_de0MhSemP9J-UNGGpf9ABfYaRdTUi00x5ibkxNulkDxvoHFlaHGzOoywZfpYpp-TEUsWD-8sULomMpt4as5EnVgYfug79uRIR9yf57jBaaxlHHakD6TErNObDOIA0c1mdfal1TfKyQoBuNnkfiTUJokqwwso-H-rRBv8w6MisEFaSW0tm-k_RropfbZypXiT5BDFtpxwjo4vzGaWI1JH5b05n__Bj-RCwvq5sQJ0pNLSGOdXxWBnWrd2A3-KDbc-KctL5azYfmNv_YwDDLI7BP0sQnYpmIDqgQ7fYkezLnR99_2g0Hx5hsTYs9EAPBMCUkB3cwnA8XVue3uMbMeD-lPAQNr4RwISi9TAR6PpQt5F_w0W5PV6TYu_NVt1ySbzIeUvMFzNHgyGA5jtIjQBPVVLjXS1OSdqwIbwO5BIlbeEGeBTbv9UAdIZtKBRhHQgLYFM-bUTEIgRqLNGZSe95W__gKS9qmmMjBQYoGhfdJJZSwGZNlHGalkmNZj8-66R-P5ruq50404gG8KawWyR0c0Errl8HXCaLavoBLXrtjveJ_Zse51Qe-eWaUkJxWu2gtz_LtA-T8E7GyHWbl1J8URfGpZuxhbvBIgzXk3LBmROn8bhS6wHfbLxQIG_zuA',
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
         <CategoriesBrand7/>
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
<CategorieNewProduct6/>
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
         <CategorieAllProduct7/>
         </View>
        </View>

      </View>
    </ScrollView>
  );
};
export default CategoriesDetail7;

import axios from 'axios';
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width, height} = Dimensions.get('window');

const BrandsProps = () => {
  const navigation = useNavigation();

  const [brands, setBrands] = useState<any[]>([]);
  const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setSupplier] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const storedData = await AsyncStorage.getItem('supplierDetail763');
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          
          const combinedBrands = parsedData.flatMap(supplier => supplier.brands);
          setBrands(combinedBrands);
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNmUwMzhiMTU3MTA1YTAxNmI4N2U4MTVjMTU3NzJkZWE1Zjk5YzJkYTNlZjdhODJiYTg0ZTNlN2EyMWU3ZDVkZWM3NzgzYzdmMTRkYzMyN2YiLCJpYXQiOjE3MTc0Nzk5MjMuNTU1NDE2LCJuYmYiOjE3MTc0Nzk5MjMuNTU1NDE5LCJleHAiOjE3NDkwMTU5MjMuNTQ5NjU5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.a5V_gffo6ISJ9A_MvGIvZBktTySXD5RqpfsBZWnzDN6Cp2_IMlkWcC99xqX2DVr24hqlg5UHMEbkkuDFB4JtA4MZpAIN0eXIY3hy4Fc8i-8vgWeF_opbCcbNyta5eh9pLRZrJ6zuN22iJ1JBV1A2ZMHfUm8YMTsL7omin-qji7Ln3bEPefr0SPZ7HPXWs-hlZ8FlrVV4v9nbJb9TTvk0HdwRlcTQ3YiCs1p6YujXnkTtD1mxf1aJ-HQWCdU6e07Tt2rrVJJAujDmoaCs1i9QsPvSmlEK8_dDFZVdNGYy1Fyt3dIEMTkZIWswjvg1ltuG4f_svHYA_vhfHvfeP5Z6EBpayq1l2ItsrP8veuQ7wf0umEes8PxrSsVUGfacp2klIoQ5gbCJhomiDguG4gH5mGJam1EGLM1700_wZu9Xu9tQtRlf9fWB3K_XyY2dGfah921ZDl2kqpnQ_-LXhwILM5uDHxAiiTIxifShXeQfw7EZLGCDNYOMLxD5_7mB5l-CjlPkrAIzWPrf6aogm1NSuZdU1zgTv7vetbEK8nL5jwByXGCsbHCTclXwvBdXrV08AfPQ6m9nL2UXlL5rlbC59MzMFxG3IGDfvUZ4ZcLUC06HKZHKTsWwWSXhb-ZTlMuHAXe6uL93qQLABivoRDuyHrgOrqYa45SZKYQi4HDEzqw', // Replace with your actual auth token
              device_id: '123456',
              supplier_id: '673',
            }
          );
  
          if (
            response.data &&
            response.data.message === 'success' &&
            response.data.data &&
            response.data.data.length > 0
          ) {
            const combinedBrands = response.data.data.flatMap(supplier => supplier.brands);
            setBrands(combinedBrands);
            await AsyncStorage.setItem(
              'supplierDetail763',
              JSON.stringify(response.data.data)
            );
       
            await AsyncStorage.setItem(
              'brandDetails',
              JSON.stringify(combinedBrands)
            );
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
  

  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',
          alignContent: 'center',
          marginRight: -290,
          marginLeft: 40,
          width: 380,
          // right: 20,
          left: -35,
        }}>
       {brands.map((brand, index) => (
         <View key={index} style={{width, height: 185.59}}>
         <TouchableOpacity
           // onPress={() => navigation.navigate('SupplierDetail')}
           
           style={{
             backgroundColor: 'white',
             width: 112.22,
             height: 161.59,
             bottom: 10,
             marginLeft: 1,
             marginTop: 15,
             borderRadius: 8,
             shadowColor: '#000',
             shadowOffset: {width: 1, height: 2},
             shadowOpacity: 0.25,
             shadowRadius: 10,
             elevation: 5,
             
             padding: 10,
             margin: 1,
           }}>
           <View
             style={{
               borderRadius: 70,
               shadowColor: '#000',
               shadowOffset: {width: 1, height: 2},
               shadowOpacity: 0.25,
               shadowRadius: 20,
               elevation: 5,
               width: 85,
               height: 85,
               backgroundColor: 'white',
               left: 0,
               alignSelf: 'center',
             }}>
             <Image
               style={{
                 width: 80,
                 height: 80,
                 top: 5,
                 borderRadius: 70,
                 alignSelf: 'center',
               }}
               source={{uri: brand.brand_picture}}  />
  
             <Text
               style={{
                 fontSize: 13,
                 color: '#424242',
                 fontWeight: '600',
                 textAlign: 'center',
                 top: 20,
               }}>
               {brand.name}
             </Text>
           </View>
         </TouchableOpacity>
       </View>
       ))}
      </View>
    );
  };
  
  return (
    <View>
      {loading ? (
        <Text>Loading...</Text>
      ) : error ? (
        <Text>Error: {error.message}</Text>
      ) : (
        <FlatList
          data={brands}
          renderItem={renderItem}
          keyExtractor={(item: any) => item.id.toString()}
          horizontal={true}
        />
      )}
    </View>
  );
};
export default BrandsProps;

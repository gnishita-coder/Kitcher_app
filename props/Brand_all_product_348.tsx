import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  StyleSheet,
  ScrollView,
} from 'react-native';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Brand_all_product_348 = () => {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  const [all_product, setProducts] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);

  const flatListRef = useRef<FlatList | null>(null);

  const fetchData = async (pageNum: any) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const storedData = await AsyncStorage.getItem('all_product348');

      if (storedData) {
        setProducts(JSON.parse(storedData));
        setIsLoading(false);
        return;
      }

      if (token) {
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_brand_all_product',
          {
            user_id: '679',
            auth_token:
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
            device_id: '123456',
            current_page: pageNum,
            per_page: '10',
            brand_id: '348',
          },
        );

        console.log('API Response:', response.data);

        if (response.data?.data?.[0]?.all_product) {
          const newProducts = response.data.data[0].all_product;
          setProducts(prevProducts => {
            const updatedProducts = [...prevProducts, ...newProducts];
            AsyncStorage.setItem(
              'all_product348',
              JSON.stringify(updatedProducts),
            );
            return updatedProducts;
          });
        } else {
          console.error('Invalid response format - all_product missing');
          setError('Invalid response format');
        }
      } else {
        console.error('Token not found');
        setError('Token not found');
      }
    } catch (error) {
      console.error('Error fetching data:', error);
      setError('Error fetching data');
    } finally {
      setIsLoading(false);
      setIsFetching(false);
      setIsInitialLoading(false);
    }
  };

  useEffect(() => {
    fetchData(page);
  }, [page]);

  const handleLoadMore = () => {
    if (isFetching) {
      setIsFetching(true);
      setPage(prevPage => prevPage + 1);
    }
  };

  const renderFooter = () => {
    if (isFetching) {
      return (
        <View style={{marginVertical: 10}}>
          <ActivityIndicator size="large" color="#ADD8E6" />
        </View>
      );
    } else {
      return null;
    }
  };

  const renderItem = ({item}: any) => (
    <View style={styles.itemContainer}>
      {item.is_active === 'Inactive' ? (
        <Grayscale>
          <Image
            source={{uri: item.product_images}}
            style={{
              width: 80,
              height: 100,
              resizeMode: 'contain',
              position: 'absolute',
              right: 5,
              top: 10,
            }}
          />
        </Grayscale>
      ) : (
        <Image
          source={{uri: item.product_images}}
          style={styles.productImage}
        />
      )}

      <View
        style={{
          width: 180,
          height: 110,
          alignSelf: 'center',
          left: 5,
          flexDirection: 'column',
        }}>
        <Text style={{fontSize: 14, color: 'gray', fontWeight: '700'}}>
          {item.product_name}
        </Text>

        <View
          style={{width: 180, height: 40, backgroundColor: 'white', top: 5}}>
          <Text
            style={{
              fontSize: 14,
              color: '#212121',
              fontWeight: '800',
              lineHeight: 18,
            }}>
            {item.product_description}
          </Text>
        </View>

        <View
          style={{
            width: 100,
            height: 20,
            borderRadius: 4,
            borderWidth: 1,
            borderColor: '#EEEEEE',
            position: 'absolute',
            bottom: 5,
          }}>
          <Text
            style={{
              fontSize: 13,
              color: 'gray',
              fontWeight: '700',
              textAlign: 'center',
            }}>
            {item.measure} {item.measure_type}
          </Text>
        </View>
      </View>

      {item.is_active === 'Inactive' && (
        <View
          style={{
            width: 67,
            height: 50,
            borderRadius: 11,
            borderWidth: 1.2,
            borderColor: '#424242',
            position: 'absolute',
            right: 10,
            top: 10,
            backgroundColor: '#F9F9F9',
            justifyContent: 'center',
          }}>
          <Image
            style={{width: 15, height: 15, alignSelf: 'center'}}
            source={require('../assets/big.png')}
          />
          <Text
            style={{
              color: '#424242',
              fontSize: 8,
              fontWeight: '800',
              textAlign: 'center',
              top: 0,
            }}>
            OOS
          </Text>
        </View>
      )}

      {item.is_active !== 'Inactive' && (
        <View
          style={{
            width: 67,
            height: 50,
            borderRadius: 11,
            borderWidth: 1.2,
            borderColor: '#DA5466',
            position: 'absolute',
            right: 10,
            top: 10,
            backgroundColor: '#FCF2F4',
            justifyContent: 'center',
          }}>
          <Image
            style={{width: 15, height: 15, alignSelf: 'center'}}
            source={require('../assets/tag2.png')}
          />
          <Text
            style={{
              color: '#DA5466',
              fontSize: 8,
              fontWeight: '800',
              textAlign: 'center',
              top: 0,
            }}>
            Get Quote
          </Text>
        </View>
      )}
    </View>
  );

  if (error) {
    return (
      <View>
        <Text>Error fetching data</Text>
      </View>
    );
  }

  return (
    <View style={{backgroundColor: '#f9f9f9', top: -170}}>
      <View style={{width: '100%', height: 40, top: -20}}>
        <Text
          style={{
            fontSize: 18,
            color: 'black',
            fontWeight: '700',
            textAlign: 'center',
          }}>
          All Products
        </Text>
      </View>
      {isInitialLoading ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#ADD8E6" />
        </View>
      ) : (
        <View style={{bottom: 30, backgroundColor: '#f9f9f9'}}>
          <FlatList
            data={all_product}
            renderItem={renderItem}
            keyExtractor={item => item.product_id.toString()}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 20,
  },
  itemContainer: {
    width: '98%',
    height: 130,
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {width: 2, height: 2},
    shadowOpacity: 0.4,
    shadowRadius: 2,
    elevation: 4,
    justifyContent: 'center',
    paddingHorizontal: 30,
    marginBottom: 12,
    alignSelf: 'center',
    flexDirection: 'row',
  },
  productImage: {
    width: '30%',
    height: 100,
    resizeMode: 'center',
    position: 'absolute',
    left: 0,
    top: 10,
  },
});

export default Brand_all_product_348;

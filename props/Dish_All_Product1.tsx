import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  Image,
  StyleSheet,
  ScrollView
} from 'react-native';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Dish_All_Product1 = () => {



  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const perPage = 10;
  const [isFetching, setIsFetching] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);




  

  const fetchData = async (pageNum: any) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const storedData = await AsyncStorage.getItem('products50');


      if (storedData) {
        setProducts(JSON.parse(storedData));
        setIsLoading(false);
        return;
      }
  
      if (token) {
        const response = await axios.post('https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_dish_all_product', {
          user_id: '679',
          auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiZDFkZDFhMzZmMzI1N2Y0ODAwNTIxMjAwNmVmNTEyZDI1NzM0NmM1NTk4MWVhNTQ4ODA2MDY2ZTczZWI3NTg0ZjQxOTBiNGU3OTMyMjA0NmUiLCJpYXQiOjE3MTgwOTE0MjYuNDU5OTQ1LCJuYmYiOjE3MTgwOTE0MjYuNDU5OTQ4LCJleHAiOjE3NDk2Mjc0MjYuNDQ5NzY1LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.CLGv3vc7sXEhoTZ6f_WQImwHH7CIHH0MXj_fZTQknJ1UQBAeC7QFxq3GQyiPwHQort79ZTHXAC1fwHKxCgj7daZz65oxvkLcOcZnmMZGjYgx02GdQ1COjboM04cWaic9i-qHyqrCpf0GfABRUHQlPJd6mD-7-YN8nBjLlTloQJaxt5t68wpusUf835esb-LBNPqgVXEgp0oAym-X5-XSot9TDiVzRZBhCdEvNlgpdfgi48Vc6cQgOi_AQEddwr0DammBrV-OOcAKar3qs7K5IZztRxrnSyxMmD7ANPVwRNe5oGWF7zkAneFFTetg3potdoKF9fJCDMLUTZ8QIskp6oAfLBcbdR70O6l8_dYWt5Mx3H0fzxjsVLws60_nsZS9EDoTr3kouG69nDZAX4J-6T5q1ptAGiCZxY3SIqHUeMSNWeQO5krGpgzdn9z2Ty_MmuoSME8x0qw-F7aBRn1pUjD65JqmPbhxH4xZCiHaC1c1cUjmfKPEiVyaR4XZWRWV22WwOYtT6QnTA-klBVwh3FcFAeAK7Lw4Nzsgzp_AjJktKH8vRi5814-axmKc83lhYS8Bwf5yrpQut11Lx9YHyjacBFAFNIy2by5Mk_hMx2k1ESHBRdaQTLRckJtbAXtJagVlwk5pg2aA3XyUCwW8nVsQolFKRs4oSrN8z39j57E',
          device_id: '123456',
          current_page: pageNum,
          per_page: perPage.toString(),
          dish_id: '50',
        });
  
        if (response.data?.data?.[0]?.products) {
          const newProducts = response.data.data[0].products;
          setProducts(prevProducts => {
            const updatedProducts = [...prevProducts, ...newProducts];
            AsyncStorage.setItem('products49', JSON.stringify(updatedProducts));
            return updatedProducts;
          });
        } else {
          setError('Invalid response format');
        }
      } else {
        setError('Token not found');
      }
    } catch (error) {
      setError('Error fetching data');
    } finally {
      setIsLoading(true);
      setIsFetching(false);
      setIsInitialLoading(false);
    }
  };

 useEffect(() => {
    fetchData(page);
  }, [page]);

  const handleLoadMore = () => {
    if (!isFetching) {
      setIsFetching(true);
      setPage(prevPage => prevPage + 1);
    }
  };

  const renderFooter = () => {
    if (!isFetching) return null;
    return <ActivityIndicator size="large" color="#ADD8E6"  style={{ marginVertical: 10 }} />;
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

    <View>
      {isInitialLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ADD8E6" />
        </View>
      ) : (
        <View>
          <FlatList
            data={products}
            renderItem={renderItem}
            keyExtractor={(item: any) => item.product_id.toString()}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            contentContainerStyle={styles.listContainer}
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
  textContainer: {
    flex: 1,
    marginLeft: 10,
  },
  productName: {
    fontSize: 16,
    color: 'gray',
    fontWeight: '700',
  },
  productDescription: {
    fontSize: 14,
    color: '#212121',
    fontWeight: '800',
    marginVertical: 5,
  },
  measureContainer: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 4,
    padding: 5,
  },
  measureText: {
    fontSize: 13,
    color: 'gray',
    textAlign: 'center',
  },
  oosContainer: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#F9F9F9',
    borderWidth: 1.2,
    borderColor: '#424242',
    borderRadius: 11,
    padding: 5,
    alignItems: 'center',
  },
  oosIcon: {
    width: 15,
    height: 15,
  },
  oosText: {
    color: '#424242',
    fontSize: 8,
    fontWeight: '800',
    textAlign: 'center',
  },
  quoteContainer: {
    position: 'absolute',
    right: 10,
    top: 10,
    backgroundColor: '#FCF2F4',
    borderWidth: 1.2,
    borderColor: '#DA5466',
    borderRadius: 11,
    padding: 5,
    alignItems: 'center',
  },
  quoteIcon: {
    width: 15,
    height: 15,
  },
  quoteText: {
    color: '#DA5466',
    fontSize: 8,
    fontWeight: '800',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingBottom: 10,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    color: 'red',
    fontSize: 16,
  },
});

export default Dish_All_Product1;

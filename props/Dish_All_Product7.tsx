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

const Dish_All_Product7 = () => {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  const [products, setProducts] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);


  const fetchData = async (pageNum : any) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const storedData = await AsyncStorage.getItem('products9');

      if (storedData) {
        setProducts(JSON.parse(storedData));
        setIsLoading(false);
        return;
      }

      if (token) {
        const response = await axios.post('https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_dish_all_product', {
          user_id: '679',
          auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNTc4YjhlMDg5NDljM2I4ZmRkZGIzNzAzMWU1YWY0MzBiZWIwZTAyZmFhZDUwYzJhMTI4MDI0YzRkYWFkZWRhYzNlMWUxOTc1YmY0NmU0Y2QiLCJpYXQiOjE3MTgwOTM2NzguOTUyMjEzLCJuYmYiOjE3MTgwOTM2NzguOTUyMjE2LCJleHAiOjE3NDk2Mjk2NzguOTQ2MzA0LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.pCcytcmIcvCzJNfNFN8IdZfMh33EM722lLVk2xsjYj0uCu88N4CaNwrj-dsLu0tTOP-gOrLcWgfVHJDIa0PWww7UgxCXkwSWkU71R4UCcU-5Gi3uO7LNmhIJLQi112uxnNUzG2lwfv1ge0PkJnlmf0Sr7vv6AVfcUfH2YfX4LPwUcuILepuTbMzGUd9DV6OGahghQlIir3Sq74NndFthZDMIwcZSakpRGCldjT7hUSVpomuENjv5Z_JwIT0NeVxk3m4O9UoUbz4J8vdJHndf1mERL1LsVXHL06AT1hdG1oEK924nNlUURAzPTBVj9ub4jSaYrQwNoDrobCf-x36CYKIb4v5dKVLsRsZscKsOoWAHITdAetHhJbZAxbQYJXiReD6x2v5faSePg4kQOoUsdqtn-Q8YNA3Qhv0tYrn_isoI49l73iEU5qJwsb6GAKX99W_3S6F7X8t9G_bBqO0N5hhGw_VRk5mPbqo-tnZIPahTc22k2WuEhHAR3eAlbQL-APkOzNw7exd3dAK-Ck6WlBelN_8Jg3hmOgCTa11IGfT33fooBPvNKqPeZdt9NGCU9kHqbehHNUjkpvVUpyE5e5ErEw16LX0bnIZ9b467yzk2_hDoCBCLtALWght6kkQ2VZLYt80UAHL5BqhCvdK6quCygd7htQ2ixMVeyIxNlJY',
          device_id: '123456',
          current_page: pageNum,
          per_page: '10',
          dish_id: '9',
        });

        if (response.data?.data?.[0]?.products) {
          const newProducts = response.data.data[0].products;
          setProducts(prevProducts => {
            const updatedProducts = [...prevProducts, ...newProducts];
            AsyncStorage.setItem('products9', JSON.stringify(updatedProducts));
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
      setIsLoading(false);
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
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#ADD8E6" />
      </View>
    ) : (
        <View>

        <FlatList
        data={products}
        renderItem={renderItem}
        keyExtractor={(item) => item.product_id.toString()}
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={renderFooter}
   
      />
        </View>
    )
}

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

export default Dish_All_Product7;

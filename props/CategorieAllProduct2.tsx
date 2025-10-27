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

const CategorieAllProduct2 = () => {
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  const [all_products, setProducts] = useState<any[]>([]);
  const [isFetching, setIsFetching] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [hasMoreItems, setHasMoreItems] = useState(true);


  const fetchData = async (pageNum : any) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      const storedData = await AsyncStorage.getItem('all_products44');

      if (storedData && pageNum === 1) {
        setProducts(JSON.parse(storedData));
        setIsLoading(false);
        return;
      }

      if (token) {
        const response = await axios.post
        ('https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category_all_product', {
          user_id: '679',
          auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiZGQ1ZWFkYzNhZjkwYzAwZTRlOTJhMzIyNjIxYjVlMzAwYjMxMjY5NjNhZDhhM2U0MDExNzhhNTRhODc4Y2RmOTZkNjcxY2YyZGNiNzYzMzciLCJpYXQiOjE3MTgwOTc3OTUuNTI5MzUsIm5iZiI6MTcxODA5Nzc5NS41MjkzNTMsImV4cCI6MTc0OTYzMzc5NS41MjMxMDUsInN1YiI6IjY3OSIsInNjb3BlcyI6W119.OUoKg_XLqeEYzjjL1IqmJW7yRo04NyoT_drZR_L6dZea7KWdNUr5WZufmkgGNvjbEfGjmqDiZ3-RxL0ARyC4MfEFpgWl0BiAPBWJF3GGXwlwEmRZe3SNNzSiJkbPKiILYx0pIY5SzsxetDMpa537blfeJ8QGRVaBGtwOtWz8uJjJiqwwEWBmqlpc3rOmZ0dB24PSBVpNxyy_GBfsQgMS9qtOmZ2Gk0H5j7GpcLR7a6sf1RQPXHtu9RKCeFyVEs9lY5g3cod-dqvuowEW7CyMigBCJcnZpssWgO8kvcG6JUTlL6UPQYShlSmfahUfOIY_wniiwE_Hcf-nZ_hnWCvsJmJgJYLH6c30a2YCLWvZvUBgzaRMSoO9qLHFkYcJGWBHHydes-mWi90pPSonJDjJDta1opS72D84EbNy_pFk0Z5KHDT66HsJtwusUuz-W9e5J91fY83VVhV5mFAo5tM5pLjB2E9METmnYpe4se7XTmVAtKIa_NwjPAqkLUAZG7e-vIGZgvmCjhUKqnMEnT252nzzDZ7firar9qsZnl4T5U9FhVjv1Ez7efkPG62M2G4FZIXub-gfE6Tg0yqfOxtL3NEOD1mzDfs2jx8HbdEPAJMwiBV8RBvk3pHk04AVO0qqG7FQ0SAD8UWaZ1xvMz_AKckgCxs8Iku9osd_datAems',
          device_id: '123456',
          current_page: pageNum,
          per_page: '10',
          category_id: '44',
        });

        if (response.data?.data?.[0]?.all_products) {
          const newProducts = response.data.data[0].all_products;
          if (newProducts.length > 0) {
            setProducts(prevProducts => {
              const updatedProducts = [...prevProducts, ...newProducts];
              AsyncStorage.setItem('all_products44', JSON.stringify(updatedProducts));
              return updatedProducts;
            });
          } else {
            setHasMoreItems(true);
          }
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
    fetchData(1); 
  }, []);

  const handleLoadMore = () => {
    if (!isFetching) {
      setIsFetching(false);
      setPage(prevPage => prevPage + 1);
    }
  };


  


  const renderFooter = () => {
    if (isFetching) {
      return <ActivityIndicator size="large" color="#ADD8E6" style={{ marginVertical: 10 }} />;
    } else if (!hasMoreItems) {
      return <Text style={{ textAlign: 'center', marginVertical: 10 }}>No more items to load</Text>;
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

    <View>
   {isInitialLoading ? (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <ActivityIndicator size="large" color="#ADD8E6" />
      </View>
    ) : (
        <View>

        <FlatList
        data={all_products}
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

export default CategorieAllProduct2;

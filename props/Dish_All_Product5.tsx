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

const Dish_All_Product5 = () => {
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
      const storedData = await AsyncStorage.getItem('products11');

      if (storedData) {
        setProducts(JSON.parse(storedData));
        setIsLoading(false);
        return;
      }

      if (token) {
        const response = await axios.post('https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_dish_all_product', {
          user_id: '679',
          auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNmZmZGE0ZTE0ZWZkY2U4MmIwODZlZDA0ODM0Y2ZiNzRjMmE2MjgzMzc4OWI0MzA3NGNmYjRkMGFjZTYxODkxNmFlODQyZTcwNWIxMGQ5MjEiLCJpYXQiOjE3MTgwOTM4MzIuOTMwMTM1LCJuYmYiOjE3MTgwOTM4MzIuOTMwMTM5LCJleHAiOjE3NDk2Mjk4MzIuOTE4MDcsInN1YiI6IjY3OSIsInNjb3BlcyI6W119.qFutoIKi9rZE2Ab_RSqKBjkCr4jxQoAiCZx3oO-h3Ya-HI50eHxYCSlH-licsGrMJGyPsoraZIHQ5cu_aGHfXjVhqniW7VCwaJQHT0tQiwZ0iwQRSqgdmah1GsXeAUfWV1D2_k_jdF894z1gY2wflXT_vXduJF7IzZDCuok-W5DYmwimmQBQGwK4IgPoijRjPZGIsw70YxbMxo0rRYtEX3sHv3oLbCwKqAhpzHacw6-DrbRoMDTYaSrEr1HT9iYjRI9BVEGlmNXnG5hjXr8Gzh_nmghlVB-NZERYiu-tuOuE7S4qiVR5xAwCfCYwJ_mQAjbtE_SfEfu4LcwN-p5_bWJ-mjrS3fz2qnfVnR2ozHvLwn2BBFIwBHU-zo3lVeeTpxv-EuKQe1PJ2OyO-usnVjPxek-u9bVHRrIXKdDqEAS_veiHsRyddU3OVrz1WxxCS_n6qySyyEsdoLW-Eovw4_jBjI97XZOpb3jk5Axp_Ik3WnbHA3CdTQLMf2DEybJS1TXKmb3PBR80601r02crt3MWoxePpIJ78noX6bv3V1GPFSOAA0YIoPfN2QmsZn1rNekHf2slkXjivzisXumzKk0fTG4xuYme2BtrrjBqwGZx3oi5J_i463DMrZUtyorRjPQcs0edhD3dMbWItM15qV1-mC_etr4qoryZY0tk0MY',
          device_id: '123456',
          current_page: pageNum,
          per_page: '10',
          dish_id: '11',
        });

        if (response.data?.data?.[0]?.products) {
          const newProducts = response.data.data[0].products;
          setProducts(prevProducts => {
            const updatedProducts = [...prevProducts, ...newProducts];
            AsyncStorage.setItem('products11', JSON.stringify(updatedProducts));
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

export default Dish_All_Product5;

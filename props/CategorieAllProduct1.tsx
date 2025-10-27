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

const CategorieAllProduct1 = () => {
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
      const storedData = await AsyncStorage.getItem('all_products65');

      if (storedData && pageNum === 1) {
        setProducts(JSON.parse(storedData));
        setIsLoading(false);
        return;
      }

      if (token) {
        const response = await axios.post
        ('https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category_all_product', {
          user_id: '679',
          auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiM2UxNDI1YWZiODE5N2NkMjM1NjYxYzg5ZmY5NjBlMTc1MGQ4NjNlODRmY2Q4ZWFhMWE1OWJmNDkxMjUyMmY3NzRmOWIxOTc3NTExMjFiZjYiLCJpYXQiOjE3MTg2OTEwMzUuMDMzMzI3LCJuYmYiOjE3MTg2OTEwMzUuMDMzMzMsImV4cCI6MTc1MDIyNzAzNS4wMjU3OTksInN1YiI6IjY3OSIsInNjb3BlcyI6W119.F6ux-r1oFWAvIKYHhO3QK5m-Lbf5IlDId0Bz1SEQJsH6Y_uTw15jhy2SFlQHMaBzDN6SEXllZ2zpRYCXnfwoYZob66fHKc8wA2ZixDA-PvpcsIxamK-Qx4Qsw0HyBkxlf99V5mfFTjG-0e-n3Uz5wn7ou_axmyDbWmV672k29sDWSaddU0W-IvoS3hB7UdYfkFyquAaInwM_6Lww9kqnkmMTRpPMqwie81nnE6ZbbXMycqigfMwb4FU5pixlIf_Px1ufnBa0ibZy3DpiBaVybTzKO_LBmVA4Xh90KE24LqS2bpWws7YFU9vL4P3fiQ2YSL9Ztouv7gD07nklBtcNFHfHNzedno3RsnG-8T3CA0lKSjkiMtYpIQhS51efMQH-P7ZxHr2m-NbX4y9cvWCJN6yGVJBKWLRujP_7uV3NAmConwK8owusVpWxWvocmHLIymOokzkik377k8wsvVaOK4PWvC8CxQZXp_t00jKXoCLu0fxkxAackk5PYYl4uILm05Y1ksmkb72cjmWXe8r0o3CU8r6L0H0SlrsUbCv608BNnIqG6tz8T2pYKsOF1VSN27Femxsum7FRWo8Bw2o0QYCosjSszP92iisXbACvEdyfxGgrNKk7E8-iYvO4v3xodUs8L6XvaE2B6NMZP86sHqhnMWQXOu6mNhA6lNkIBZs',
          device_id: '123456',
          current_page: pageNum,
          per_page: '10',
          category_id: '65',
        });

        if (response.data?.data?.[0]?.all_products) {
          const newProducts = response.data.data[0].all_products;
          if (newProducts.length > 0) {
            setProducts(prevProducts => {
              const updatedProducts = [...prevProducts, ...newProducts];
              AsyncStorage.setItem('all_products65', JSON.stringify(updatedProducts));
              return updatedProducts;
            });
          } else {
            setHasMoreItems(false);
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

  

  // useEffect(() => {
  //   fetchData(page);
  // }, [page]);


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

export default CategorieAllProduct1;

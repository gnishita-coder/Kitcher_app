import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from 'react-native';
import axios from 'axios';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NewProductData = ({navigation}: any) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const [totalLoaded, setTotalLoaded] = useState(0);
  const [offset, setOffset] = useState(1);

  useEffect(() => {
    getDataFromStorage();
  }, []);

  useEffect(() => {
    if (totalLoaded < 71) {
      fetchData();
    }
  }, [currentPage]);

  const getDataFromStorage = async () => {
    try {
      const storedData = await AsyncStorage.getItem('fetchedData');
      const storedPage = await AsyncStorage.getItem('currentPage');
      if (storedData) {
        const parseData = JSON.parse(storedData);
        setData(parseData);
        setTotalLoaded(parseData.length);
      }
      if (storedPage) {
        setCurrentPage(parseInt(storedPage));
      }
    } catch (error) {
      console.error('Error retrieving data from storage: ', error);
    } finally {
      setIsInitialLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_new_product_data ' 
        //+ offset
        ,
        {
          client_id: '679',
          auth_token:
            'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiZTNiYTdjNWU5MDJjNDEyMzNjZmQ5ZDJjZDNjNWVlMDM1MTM2NjY1NGNkNGM0ZDMwYTMxYjk0OTFkNTA4YjZkNWQ5ZGVmM2RjNzVkOWQyN2MiLCJpYXQiOjE3MTcwNjUyMzIuMjc4MTA4LCJuYmYiOjE3MTcwNjUyMzIuMjc4MTEyLCJleHAiOjE3NDg2MDEyMzIuMjcwODg1LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.Lgr5EJltW7jAslL554eBQqxBSay2hupIdhEO8aOX-26_J04YSpfxYzsbMXDWU5uP-aZ7SMVFWgqyCV-FSOKwULnhsFBLgqSVAa9gppAc6UGjC5aB1qXiLMyroS7tVgNGpdknQvdFXMO87vqlnevvCZClJmjMS_Y8zQwkXSXw2FJsh-SgH_V2gyxZpfBTDfAvoiTJnWHOwIWTW3krNEE0V809WUlmZe660NW-OSkJ0MCBXRd0-RUvf2GSrYOfA2z2JUylIbBbPqdw9lLVIG2LYOXF2zup-fbqqTnaQ50jxMa3LMitY_LRjeNc-p9oe-_fXY0NbgrtWQMeMDqaClR8dpd08YVYkEH5euGzr0fMfq8iYglFt2wc1cXnmvqtUCabSzZ7FFxoJayJH5N438hdIv0pykyZlHCcj6ag5P6QpEf722vf-wBhn-ixbVt0Fo6d3tYD0EzVmNT7PDNX49ktZZJ058byk9Qf3AkI_xJ39VwxkDrHL5v7z2nSARJTUz5CCdhgFAllPotsc4sRY5CNqysKux9ysUfOoCj6xCdbcGwdZHsRcFFTyb6OJQ8y-zH0Zwej1rOuWg_IK7LFs4LNqx6lELtvry8A8mCHuUTaJvk06_vfRiSJHtoFk6vdOjKzrSn9vuNJuY34Q1--MWIvsnaqr5_b_-SI4d5ODFrY-FE',
          device_id: '123456',
          current_page: currentPage.toString(),
          per_page: '10',
        },
      );

      if (response.data && Array.isArray(response.data.data)) {
        const newData = [...data, ...response.data.data];
        await AsyncStorage.setItem('fetchedData', JSON.stringify(newData));
        setData(newData);
     //   setOffset(offset + 1);
        setTotalLoaded(newData.length);
      } else {
        throw new Error('Response data is undefined or malformed.');
      }
    } catch (error) {
      console.error('Error fetching data: ', error);
    } finally {
      setIsLoading(false);
      setIsInitialLoading(false);
    }
  };

  const renderItem = ({item}: {item: any}) => (
    <View style={styles.itemContainer}>
      {item.is_active === 'Inactive' ? (
        <Grayscale>
          <Image
            source={{uri: item.product_images}}
            style={{
              width: 80,
              height: 100,
              resizeMode: 'center',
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
            height: 25,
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

  const handleLoadMore = () => {
    if (!isLoading && totalLoaded < 71) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleScroll = ({nativeEvent}: any) => {
    const {contentOffset, layoutMeasurement, contentSize} = nativeEvent;
    const distanceFromBottom =
      contentSize.height - layoutMeasurement.height - contentOffset.y;
    if (distanceFromBottom < 100 && distanceFromBottom >= 0) {
      handleLoadMore();
    }
  };

  return (
    <View style={styles.container}>
      {isInitialLoading ? (
        <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
          <ActivityIndicator size="large" color="#ADD8E6" />
        </View>
      ) : (
        <View style={{flex: 1, paddingTop: 0}}>
          <View
            style={{
              width: '100%',
              height: 90,
              backgroundColor: 'white',
              top: -22,
            }}>
            <View
              style={{
                width: '100%',
                height: 50,
                backgroundColor: 'white',
                position: 'absolute',
                bottom: 0,
                flexDirection: 'row',
              }}>
              <TouchableOpacity onPress={() => navigation.navigate('Home')}>
                <Image
                  style={{width: 50, height: 50}}
                  source={require('../assets/back.png')}
                />
              </TouchableOpacity>

              <Text
                style={{
                  fontSize: 18,
                  color: '#424242',
                  fontWeight: '900',
                  alignSelf: 'center',
                  left: 20,
                }}>
                Product More Details
              </Text>

              <View style={{flexDirection: 'row', left: -25}}>
                <TouchableOpacity>
                  <Image
                    style={{width: 35, height: 35, left: 80, top: 0}}
                    source={require('../assets/notify.png')}
                  />
                </TouchableOpacity>

                <TouchableOpacity>
                  <Image
                    style={{width: 30, height: 30, left: 90, top: 5}}
                    source={require('../assets/cart1.png')}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(item, index) => `${item.product_id}_${index}`}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.1}
            onScroll={handleScroll}
            ListFooterComponent={
              isLoading ? (
                <ActivityIndicator size="large" color="#ADD8E6" />
              ) : null
            }
          />

          {totalLoaded >= 71 && (
            <View
              style={{
                paddingVertical: 0,
                alignItems: 'center',
                position: 'absolute',
                bottom: -15,
                left: 0,
                right: 0,
              }}>
              <Text style={{fontSize: 14, color: 'gray', fontWeight: '600'}}>
                All items have been loaded.
              </Text>
            </View>
          )}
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
    width: '93%',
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

export default NewProductData;

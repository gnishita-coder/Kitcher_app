import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import axios from 'axios';
import {Divider} from 'react-native-paper';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import GetQuoteModal from './GetQuoteModal';
import SendRequestModal from './SendRequestModal';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SimilarProductApi2 = ({navigation}: any) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [getQuoteModalVisible, setGetQuoteModalVisible] = useState(false);
  const [sendRequestModalVisible, setSendRequestModalVisible] = useState(false);

  const openGetQuoteModal = () => {
    setGetQuoteModalVisible(true);
  };

  const closeGetQuoteModal = () => {
    setGetQuoteModalVisible(false);
  };

  const openSendRequestModal = () => {
    setGetQuoteModalVisible(false);
    setSendRequestModalVisible(true);
  };

  const closeSendRequestModal = () => {
    setSendRequestModalVisible(false);
  };

  const [ismodalVisible, setIsModalVisible] = useState(false);
  const toggleModal = (item: any) => {
    setSelectedItem(item);
    setGetQuoteModalVisible(true);
  };

  const [similarProducts, setSimilarProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('similarProducts1572');
        if (storedData) {
          setSimilarProducts(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/product_more_details',
            {
              user_id: '679',
              auth_token:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiZDdmYmZiZWMxMjFkYjAwNjRmYWM0Y2Q1Mjg1ODc3MWJiNTY2MWRlMDkyODU2ZGViNWNkYjMxNDFjNTRlYzc4NDQ0MzUxN2QwOGQ3ZDE2NWIiLCJpYXQiOjE3MTY4MDc0MjIuMzU4NDkyLCJuYmYiOjE3MTY4MDc0MjIuMzU4NDk1LCJleHAiOjE3NDgzNDM0MjIuMzU0MDEzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.ndg1JPpseLgcDjuVGeGbYvOALXrIDh-CM8KK_aPk4onelSomNBojXCXjhZbJ01hU7-WjXkTCn6Nne9lSnc1md6EV-qsulurTXR1Dv-ZB_5-sMYgkXrUJflVMraDCUZ9P2E5NY2E0b-u416lqza-WCYGV9qtvrbNusKEyzXxXjH1KWPth26xs5s1yuPm6tdAOb5zNZHpLjpyeiCJlKDOtoLcsq_m4IhgmSshoO9rseHXRggQT-oD9E4F1faoQlZcJQBUdggF-dFHgdxR5l1UZ6kDaP9k-5jzP4LWctViFPitL5Sb0cXBBhohZ6JxNET9OkeLaMVEnXu5ojBYu5fvHnZLgpfl4IbBfg99pZ6hbJLvrHoYZBvvFlQK-VnPT0BN_KyW6gESInCaUwDHkgKa6LUSAPy2BS9sVwkWiU79wcNl6L6FwCookCJbrtefscpas6pZ90_L6GOEdDDQXeVj6v3iNHgI6PMoCCroeiikL4dFPwKQ_y0Eqm_nC64DXfrN_VRSiVPlaoNou8jsnuUs11dKUlVel-5BQMAqyJRIIfvRh8IWabRaQ5DkD_QHUi_Wr6YPb3NhuYXf4helG90neXVH9nsEjxp5pGU8SGLMp0l6L2xc5qpJt85w6G9aWoWmosU5pJuP0jILuuXcvQxNSDZrrN04fhjLaDmSZoB8E24w',
              device_id: '123456',
              product_id: '1572',
            }
          );

          console.log('Response Data:', response.data);

          if (
            response.data &&
            response.data.message === 'Success' &&
            response.data.data &&
            response.data.data.similar_products
          ) {
            setSimilarProducts(response.data.data.similar_products);
            await AsyncStorage.setItem(
              'similarProducts1572',
              JSON.stringify(response.data.data.similar_products)
            );
          } else {
            console.error('Invalid response format');
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  const renderSuggestedDish = ({item}: any) => (
    <View
      style={{
        flex: 1,
        justifyContent: 'space-around',

        alignContent: 'center',

        marginRight: -170,
        marginLeft: 10,
        width: 380,
        right: 18,
        left: -15,
      }}>
      <View
        style={{
          backgroundColor: 'white',
          width: 205,
          height: 261,
          bottom: 15,
          marginLeft: 15,
          marginTop: 15,
          borderRadius: 16,
          shadowColor: '#000',
          shadowOffset: {width: 1, height: 2},
          shadowOpacity: 0.25,
          shadowRadius: 20,
          elevation: 10,

          padding: 10,
          margin: 15,
        }}>
        <View
          style={{
            backgroundColor: 'white',
            borderRadius: 16,
            padding: 10,
            margin: 0,
            position: 'absolute',
            top: 10,
            left: 8,
          }}>
          <View
            style={{
              height: 115,
              width: 174,
              position: 'absolute',
              left: 8,
              top: 2,
            }}>
            {item.is_active === 'Inactive' ? (
              <Grayscale>
                <Image
                  style={{
                    resizeMode: 'contain',
                    width: 115,
                    height: 115,
                    position: 'absolute',
                    alignSelf: 'center',
                  }}
                  source={{uri: item.product_images}}
                />
              </Grayscale>
            ) : (
              <Image
                style={{
                  resizeMode: 'contain',
                  width: 115,
                  height: 115,
                  position: 'absolute',
                  alignSelf: 'center',
                }}
                source={{uri: item.product_images}}
              />
            )}

            {item.product_id === 1571 && (
              <View>
                <View
                  style={{
                    width: 40,
                    height: 25,
                    borderWidth: 1,
                    borderColor: '#FFCA1B',
                    borderRadius: 24,
                    backgroundColor: '#FCD965',
                    marginLeft: 130,
                  }}>
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '500',
                      color: 'white',
                      textAlign: 'center',
                      top: 1,
                    }}>
                    new
                  </Text>
                </View>

                <View
                  style={{
                    width: 90,
                    height: 25,
                    borderWidth: 1,
                    borderColor: '#DD1732',
                    borderRadius: 24,

                    backgroundColor: '#DA5466',
                    marginLeft: 10,
                    bottom: 20,
                  }}>
                  <Text
                    style={{
                      fontSize: 13,
                      color: 'white',
                      fontWeight: '500',
                      textAlign: 'center',
                      top: 1,
                    }}>
                    special offer
                  </Text>
                </View>
              </View>
            )}

            <Divider
              style={{
                borderWidth: 1,
                width: 189,
                borderColor: '#EEEEEE',
                position: 'absolute',
                top: 120,
                left: -8,
              }}
            />
          </View>

          <View
            style={{
              width: 189,
              height: 110,
              backgroundColor: 'white',
              position: 'absolute',
              top: 130,
            }}>
            <View
              style={{
                width: 80,
                height: 18,
                borderWidth: 1,
                borderColor: '#EEEEEE',
                borderRadius: 4,
                flexDirection: 'row',
              }}>
              <Image
                style={{position: 'absolute', top: 2, left: 3}}
                source={require('../assets/productdet/mesure.png')}
              />
              <Text
                style={{
                  fontSize: 12,
                  color: '#757575',
                  position: 'absolute',
                  left: 25,
                  textAlign: 'center',
                }}>
                {item.measure}
              </Text>
            </View>

            <View
              style={{
                width: 189,
                height: 54,
                backgroundColor: 'white',
                position: 'absolute',
                top: 20,
              }}>
              <Text style={{fontSize: 12, color: '#757575'}}>
                {item.product_name}
              </Text>
              <Text
                 numberOfLines={1}
                 ellipsizeMode='tail'
                style={{
                  fontSize: 12,
                  color: '#212121',
                  lineHeight: 18,
                  fontWeight: '900',
                }}>
                {item.product_description}
              </Text>
            </View>

            {item.is_active === 'Inactive' && (
              <TouchableOpacity
                style={{
                  width: 189,
                  height: 28,
                  borderRadius: 8,
                  borderColor: '#c7c7c7',
                  borderWidth: 1,
                  position: 'absolute',
                  bottom: 0,
                  backgroundColor: 'white',
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: '#424242',
                    position: 'absolute',
                    top: 4,
                    left: 55,
                    textAlign: 'center',
                    fontWeight: '900',
                  }}>
                  Out of Stock
                </Text>
                <Image
                  style={{
                    width: 15,
                    height: 15,
                    position: 'absolute',
                    top: 4,
                    right: 10,
                  }}
                  source={item.image4}
                />
              </TouchableOpacity>
            )}

            {item.is_active !== 'Inactive' && (
              <TouchableOpacity
                onPress={() => toggleModal(item)}
                style={{
                  width: 189,
                  height: 28,
                  borderRadius: 8,
                  borderColor: '#DA5466',
                  borderWidth: 1,
                  position: 'absolute',
                  bottom: 0,
                  backgroundColor: '#FBEDEF',
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: '#DA5466',
                    position: 'absolute',
                    top: 4,
                    left: 10,
                    fontWeight: '800',
                  }}>
                  Get Quote
                </Text>
                <Image
                  style={{
                    width: 15,
                    height: 15,
                    position: 'absolute',
                    top: 4,
                    right: 10,
                  }}
                  source={require('../assets/tag1.png')}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View>
      <View
        style={{
          width: '100%',
          height: 40,
          bottom: 5,
          flexDirection: 'row',
          alignSelf: 'center',
        }}>
        <Text
          style={{
            fontSize: 19,
            color: '#000000',
            position: 'absolute',
            top: 0,
            left: 10,
            textAlign: 'center',
            fontWeight: '700',
          }}>
          Similar Products
        </Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('NewProductData')}
          style={{
            flexDirection: 'row',
            height: 40,
            position: 'absolute',
            right: 10,
          }}>
          <Text
            style={{
              fontSize: 15,
              color: '#424242',
              top: 2,
              right: 0,
              fontWeight: '500',
            }}>
            See More
          </Text>
          <Image
            style={{top: 5, left: 12, width: 15, height: 15}}
            source={require('../assets/Vector.png')}
          />
        </TouchableOpacity>
      </View>
      <FlatList
        horizontal={true}
        data={similarProducts}
        renderItem={renderSuggestedDish}
        keyExtractor={(item: any) => (item.id ? item.id.toString() : '')}
      />

      {/* getQuote model */}
      <GetQuoteModal
        selectedItem={selectedItem}
        isVisible={getQuoteModalVisible}
        onClose={closeGetQuoteModal}
        openSendRequestModal={openSendRequestModal}
      />

      {/* send Request MOdal */}
      <SendRequestModal
        isVisible={sendRequestModalVisible}
        onClose={closeSendRequestModal}
      />
    </View>
  );
};

export default SimilarProductApi2;

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {Divider} from 'react-native-paper';
import SendRequestModal from './SendRequestModal';
import GetQuoteModal from './GetQuoteModal';
// import axios from 'axios';
import {Grayscale} from 'react-native-color-matrix-image-filters';
import {useNavigation} from '@react-navigation/native';

import https from 'https';
import GetQuote_BottomSheet from './GetQuote_BottomSheet';
import AddToCart_Bs from './AddToCart_Bs';
import UpdateQuantity_BS from './UpdateQuantity_BS';
import AwaitingQuote_BS from './AwaitingQuote_BS';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, {AxiosResponse} from 'axios';
import {tokens} from 'react-native-paper/lib/typescript/styles/themes/v3/tokens';
import {fetchDataFromAPI} from '../ApiService';

type Product = {
  product_id: number;
  product_name: string;
  product_images: string;
  product_description: string;
  measure: string;
  supplier_profile_image: string;

  supplier_name: string;
  moq: string;
  measure_type: string;
  price?: number;
  hasPrice: boolean;
  pending_quote?: string;
  temp_vat_total?: string;
  temp_quantity?: string;
  request_qty?: number;
  frequency?: string;
};

type FetchProductsResponse = {
  auth_token?: string;
  status_code: number;
  data: {
    products: Product[];
  };
  message?: string;
};

const NewProductsProps = ({products}: any) => {
  const [isVisible, setIsVisible] = useState(false);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  // const [products, setProducts] = useState<Product[]>([]);
  const [isAddToCartVisible, setAddToCartVisible] = useState(false);

  const [isVisibleUQ, setIsVisibleUQ] = useState(false);
  const [isAwaitingVisible, setIsAwaitingVisible] = useState(false);
  const [isToken, setIsToken] = useState('');
  const [apiData, setApiData] = useState<any>(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchDataFromAPI();
        setApiData(data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const openAwaitingQuoteBottomSheet = (product: Product) => {
    setSelectedProduct(product);
    setIsAwaitingVisible(true);
  };

  const closeUQBottomSheet = () => {
    setIsVisibleUQ(false);
  };

  const [sendModalVisible, setSendModalVisible] = useState(false);

  const [buttonWidth, setButtonWidth] = useState<string | undefined>('90%');

  const [isModalVisible, setModalVisible] = useState(false);

  const [getQuoteModalVisible, setGetQuoteModalVisible] = useState(false);
  const [getQuoteBottomsheetVisible, setGetQuoteBottomsheetVisible] =
    useState(false);
  const [sendRequestModalVisible, setSendRequestModalVisible] = useState(false);

  const openGetQuoteModal = (product: Product) => {
    setGetQuoteModalVisible(true);
    setSelectedProduct(product);
  };

  const closeGetQuoteModal = () => {
    setGetQuoteModalVisible(false);
  };

  const openGetQuoteBottomsheet = (product: Product) => {
    console.log('Opening get quote bottom sheet with product:', product);
    setGetQuoteBottomsheetVisible(true);
    setSelectedProduct(product);
  };

  const closeGetQuoteBottomsheet = () => {
    setGetQuoteBottomsheetVisible(false);
  };

  const openSendRequestModal = () => {
    setGetQuoteModalVisible(false);
    setSendRequestModalVisible(true);
  };

  const closeSendRequestModal = () => {
    setSendRequestModalVisible(false);
  };
  const [ismodalVisible, setIsModalVisible] = useState(false);

  const [selectedItem, setSelectedItem] = useState<Product | null>(null);

  const toggleModal = (item: Product) => {
    setSelectedProduct(item);
    setGetQuoteModalVisible(true);
  };

  const openAddToCartBottomSheet = (product: Product) => {
    setSelectedProduct(product);
    setAddToCartVisible(true);
  };

  const openUQBottomSheet = (product: Product) => {
    setSelectedProduct(product);
    setIsVisibleUQ(true);
  };

  const renderItem = ({item}: any) => {
    const tempVatTotalString = item.temp_vat_total || '';
    const tempVatTotal = parseFloat(
      tempVatTotalString.replace(/,/g, '') || '0',
    );

    const tempQuantity = parseInt(item.temp_quantity || '0', 10);

    const hasDecimalPoint = /\.\d+/.test(tempVatTotalString);

    const showAwaitingQuoteButton = item.pending_quote === 'await_quote';

    const showUpdateQuantityButton =
      item.pending_quote === 'active_quote' &&
      ((tempVatTotal >= 1 && tempVatTotal <= 9) ||
        item.temp_vat_total === '45,666' ||
        hasDecimalPoint);

    const measureInKg = (parseFloat(item.measure) / 1000).toFixed(2);
    const productWithMeasureInKg = {...item, measureInKg};

    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',

          marginRight: -170,
          marginLeft: 10,
          width: 375,
          right: 18,
          top: 10,

          // left:1
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: 205,
            height: 275,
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
          {/* Image and button */}

          <View>
            <TouchableOpacity
            //  onPress={() => openBottomSheet(item)}
            >
              <View
                style={{
                  backgroundColor: 'white',
                  borderRadius: 16,
                  padding: 10,
                  margin: 0,
                  position: 'absolute',
                  top: 1,
                  left: 0,
                  width: '100%',
                  height: 115,
                  alignSelf: 'center',
                }}>
                <Divider
                  style={{
                    borderWidth: 1,
                    width: 188,
                    borderColor: '#EEEEEE',
                    position: 'absolute',
                    top: 125,
                    left: 0,
                    alignSelf: 'center',
                  }}
                />

                <Image
                  style={{
                    width: 115,
                    height: 109,
                    alignSelf: 'center',
                    position: 'absolute',
                    top: 0,
                    resizeMode: 'contain',
                  }}
                  source={{uri: item.product_images}}
                />

                <Image
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 70,
                    borderWidth: 1,
                    right: 10,
                    bottom: 10,
                  }}
                  source={{uri: item.supplier_profile_image}}
                />
              </View>
            </TouchableOpacity>

            <View
              style={{
                width: '100%',
                height: 110,
                backgroundColor: 'white',
                alignSelf: 'center',
                top: 140,
                flexDirection: 'column',
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  width: 70,
                  height: 18,
                  borderRadius: 4,
                  borderWidth: 1,
                  borderColor: '#EEEEEE',
                }}>
                <Image
                  style={{width: 10, height: 10, left: 5, top: 3}}
                  source={require('../assets/kg.png')}
                />

                <Text
                  style={{
                    fontSize: 12,
                    color: '#757575',
                    textAlign: 'center',
                    left: 15,
                  }}>
                  (kg): {measureInKg}
                </Text>
              </View>

              <View
                style={{
                  width: '100%',
                  height: 54,
                  backgroundColor: 'white',
                  top: 10,
                  flexDirection: 'column',
                }}>
                <View style={{width: '100%', height: 18}}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      fontWeight: '400',
                    }}>
                    {item.product_name}
                  </Text>
                </View>

                <View
                  style={{
                    width: '100%',
                    height: 35,
                    backgroundColor: 'white',
                    top: 3,
                  }}>
                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 12,
                      color: '#212121',
                      fontWeight: '700',
                    }}>
                    {item.product_description}
                  </Text>
                </View>
              </View>

              {item.price ? (
                <TouchableOpacity
                  onPress={() => openAddToCartBottomSheet(item)}
                  style={{
                    width: '100%',
                    height: 28,
                    borderRadius: 8,
                    borderColor: '#297948',
                    borderWidth: 1,
                    position: 'absolute',
                    bottom: 0,
                    backgroundColor: '#E9F1EC',
                    alignSelf: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#297948',
                      position: 'absolute',
                      top: 4,
                      left: 10,
                    }}>
                    Add to Cart
                  </Text>
                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      position: 'absolute',
                      top: 6,
                      right: 10,
                    }}
                    source={require('../assets/green_cart.png')}
                  />
                </TouchableOpacity>
              ) : (
                <TouchableOpacity
                  onPress={() => {
                    console.log('Button Pressed');
                    if (item.moq === 'Units' || item.moq === 'Cartons') {
                      console.log('Calling openGetQuoteModal');
                      openGetQuoteModal(item);
                    } else if (item.measure_type === 'Variable') {
                      console.log('Calling openGetQuoteBottomsheet');
                     //openGetQuoteBottomsheet(item);
                     openGetQuoteModal(item);
                    }
                  }}
                  style={{
                    width: '100%',
                    height: 28,
                    borderRadius: 8,
                    borderColor: '#DA5466',
                    borderWidth: 1,
                    position: 'absolute',
                    bottom: 0,
                    backgroundColor: '#FBEDEF',
                    alignSelf: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#DA5466',
                      position: 'absolute',
                      top: 4,
                      left: 10,
                    }}>
                    Get Quote
                  </Text>
                  <Image
                    style={{
                      width: 15,
                      height: 15,
                      position: 'absolute',
                      top: 6,
                      right: 10,
                    }}
                    source={require('../assets/tag1.png')}
                  />
                </TouchableOpacity>
              )}

              {/* update quantity button */}
              {showUpdateQuantityButton && (
                <View
                  style={{width: '100%', height: 40, backgroundColor: 'white'}}>
                  <TouchableOpacity
                    //   onPress={() => openUQBottomSheet(item)}
                    onPress={() => openUQBottomSheet(item)}
                    style={{
                      width: '100%',
                      height: 40,
                      backgroundColor: '#3B8D5A',
                      borderRadius: 10,
                      borderColor: '#3B8D5A',
                      alignSelf: 'center',
                      top: 0,
                      flexDirection: 'row',
                    }}>
                    <Text
                      style={{
                        fontSize: 10,
                        color: 'white',
                        fontWeight: '800',
                        textAlign: 'center',
                        top: 12,
                        left: 15,
                      }}>
                      Update Quantity
                    </Text>
                    {tempQuantity > 0 && (
                      <View
                        style={{
                          width: 40,
                          height: 20,
                          backgroundColor: '#297948',
                          borderRadius: 8,
                          alignSelf: 'center',
                          left: 50,
                        }}>
                        <Text
                          style={{
                            fontSize: 9,
                            color: 'white',
                            fontWeight: '500',
                            textAlign: 'center',
                            top: 3,
                          }}>
                          {tempQuantity} Ctn
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                </View>
              )}

              {/* Awaiting Quote */}
              {showAwaitingQuoteButton && (
                <TouchableOpacity
                  onPress={() => openAwaitingQuoteBottomSheet(item)}
                  style={{
                    width: '100%',
                    height: 28,
                    borderRadius: 10,
                    borderWidth: 1,
                    borderColor: '#B93547',
                    backgroundColor: '#DA5466',
                    top: 10,
                    flexDirection: 'row',
                  }}>
                  <Text
                    style={{
                      fontSize: 11,
                      color: 'white',
                      textAlign: 'center',
                      top: 4,
                      left: 10,
                    }}>
                    Awaiting Quote
                  </Text>
                  <Image
                    style={{
                      position: 'absolute',
                      right: 10,
                      top: 5,
                      width: 20,
                      height: 15,
                    }}
                    source={require('../assets/await.png')}
                  />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
      </View>
    );
  };
  return (
    <View>
      <FlatList
        horizontal
        data={products}
        renderItem={renderItem}
        keyExtractor={item => item.product_id.toString()}
        showsHorizontalScrollIndicator={false}
      />
      {/* Get Quote Modal */}
      {getQuoteModalVisible && (
        <GetQuoteModal
          // isVisible={getQuoteModalVisible}
          // closeModal={closeGetQuoteModal}
          // selectedProduct={selectedProduct}
          isVisible={getQuoteModalVisible}
          onClose={() => setGetQuoteModalVisible(false)}
          selectedProduct={selectedProduct}
          openSendRequestModal={() => setSendRequestModalVisible(true)}
        />
      )}

      {/* {getQuoteBottomsheetVisible && (
      <GetQuote_BottomSheet
        isVisible={getQuoteBottomsheetVisible}
        selectedProduct={selectedProduct}
        closeBottomSheet={() => setGetQuoteBottomsheetVisible(false)}
      />
    )} */}

      {isAwaitingVisible && (
        <AwaitingQuote_BS
          isVisible={isAwaitingVisible}
          selectedProduct={selectedProduct}
          closeBottomSheet={() => setIsAwaitingVisible(false)}
        />
      )}

      <AddToCart_Bs
        isVisible={isAddToCartVisible}
        loading={loading}
        selectedProduct={selectedProduct}
        closeBottomSheet={() => setAddToCartVisible(false)}
      />

<UpdateQuantity_BS
        isVisible={isVisibleUQ}
        loading={loading}
        selectedProduct={selectedProduct}
        onClose={closeUQBottomSheet}
      />
    </View>
  );
};
export default NewProductsProps;

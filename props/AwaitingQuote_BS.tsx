// BottomSheetComponent.tsx
import React, {useState} from 'react';
import {BottomSheet, ListItem} from '@rneui/themed';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import axios, {AxiosResponse} from 'axios';

type Product = {
  product_id: number;
  product_name: string;
  product_images: string;
  product_description: string;
  supplier_profile_image: string;
  measure: number;
  request_qty: number;
  frequency: string;
};

type BottomSheetComponentProps = {
  isVisible: boolean;
  setIsVisible: (visible: boolean) => void;
  //   product_images: string
  //   product_description: string
  //   product_name: string
  //   supplier_profile_image: string
  selectedProduct: Product | null;
  closeBottomSheet: () => void;
};

const AwaitingQuote_BS = ({
  isVisible,
  setIsVisible,
  selectedProduct,
  closeBottomSheet,
}: any) => {
  if (!isVisible || !selectedProduct) return null;

  const [selectedPieces, setSelectedPieces] = useState('');

  const handlePiecesChange = (pieces: string) => {
    setSelectedPieces(pieces);
    console.log('selectedPieces >> ', selectedPieces);
  };

  // const sendPendingQuoteRequest = async () => {
  //   try {
  //     const auth_token = await AsyncStorage.getItem('auth_token');

  //     const apiUrl =
  //       'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/pending_quote';

  //     const requestData = {
  //       user_id: 679,
  //       auth_token:
  //         'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzlmNTg4OGNmOTk0ZTA2MjNlN2ZhZjJiMmFiODY5MGIxNTkxYmM4NDBiMWJhNTE2MWJkOWY3MmZkYzcwNTE1ODZhZjMzNmE1NGE2OTQyOTciLCJpYXQiOjE3MjEwMjM0ODAuMDU5NzU5LCJuYmYiOjE3MjEwMjM0ODAuMDU5NzYyLCJleHAiOjE3NTI1NTk0ODAuMDU0NDMzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.HOhH36IkyIvdr2-FXkih_nNDW2rjyn8nXi7wR8mW2APWDg35J7lw75stdrCdpa7RkYvEmLjFER0u1ycJsuf-3_QoE8GgHQCP6i6maQ3m0qnhmd782zZGSJ6RdFPo_kHczFuSsXexSJUjZ1K55TtVyeJlk-uy_9POJ6Tadz1TO5dROp3-izSAOqVgYm74iGba6ibcRpbvZjuDx1fO8-6B0xEQj263GzZy99kNTx2UYDD1oknvXUTAdfEVueqFMOSLz4FHqvJ8RrZANg3vlDuyjL0iu_yRpKkGKYw6BkYiAYskeVBrxhXzJtKAVoU1pDty_tZ7Ktf7XrHqLYUtslL9y9J6LTBaUkOzQEhXwI0IEc9fjwf--YuLJLviQ9HplhHggDudFAJkZCDJD0LC7Rqey-mtNNeMD7vZks6W2pMKpNeH3wp9kVTw6bI5Z5c_VVuTo6CrfcaaDoFilhFh0XhW2bW9wedqTlnDRrFcCeKkOcwGNFqf94M60MpQsccet7cxq6iV_YgZfbmvpfeSum-bLpr2Asrk3n6kBhX-q-Ngtdfr8p3iyqdiSAj7oDQAjZagEY_lpbPiu1cWXr3Lffq4s6U9RY-o_3mD-LSqf2LT3Wilf-BURFcY9mQ_UVPpvKGLiRrw94Y_sYg78St6-3MKkdMFDwW28BKV9XNVWaQC9FI',
  //       device_id: 123456,
  //       supplier_id: selectedProduct.supplier_id,
  //       product_id: selectedProduct.product_id,
  //       measurement_type: selectedProduct.measure,
  //     };

  //     const response = await Axios.post(apiUrl, requestData);
  //     console.log('Pending quote request sent successfully:', response.data);
  //   } catch (error) {
  //     console.error('Error sending pending quote request:', error);
  //   }
  // };

  const sendPendingQuoteRequest = async () => {
    try {
      const user_id = await AsyncStorage.getItem('user_id');
      const auth_token = await AsyncStorage.getItem('auth_token');
      const device_id = await AsyncStorage.getItem('device_id') || '123456';
  
      console.log('user_id:', user_id);
      console.log('auth_token:', auth_token);
      console.log('device_id:', device_id);
      console.log('selectedProduct:', selectedProduct);
  
      if (!user_id || !auth_token || !device_id || !selectedProduct) {
        throw new Error('Required data is missing');
      }
  
      const apiUrl = 'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/pending_quote';
  
      const requestData = {
        user_id: user_id,
        auth_token: auth_token,
        device_id: device_id,
        supplier_id: selectedProduct.supplier_id,
        product_id: selectedProduct.product_id,
        measurement_type: selectedProduct.measure,
      };
  
      const response = await axios.post(apiUrl, requestData);
      console.log('Pending quote request sent successfully:', response.data);
    } catch (error : any) {
      console.error('Error sending pending quote request:', error.message);
    }
  };
  

  const cancelQuoteRequest = async () => {
    try {
      const auth_token = await AsyncStorage.getItem('auth_token');
      const apiUrl =
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/delete_quatations';
      const requestData = {
        user_id: 679,
        auth_token:
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzlmNTg4OGNmOTk0ZTA2MjNlN2ZhZjJiMmFiODY5MGIxNTkxYmM4NDBiMWJhNTE2MWJkOWY3MmZkYzcwNTE1ODZhZjMzNmE1NGE2OTQyOTciLCJpYXQiOjE3MjEwMjM0ODAuMDU5NzU5LCJuYmYiOjE3MjEwMjM0ODAuMDU5NzYyLCJleHAiOjE3NTI1NTk0ODAuMDU0NDMzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.HOhH36IkyIvdr2-FXkih_nNDW2rjyn8nXi7wR8mW2APWDg35J7lw75stdrCdpa7RkYvEmLjFER0u1ycJsuf-3_QoE8GgHQCP6i6maQ3m0qnhmd782zZGSJ6RdFPo_kHczFuSsXexSJUjZ1K55TtVyeJlk-uy_9POJ6Tadz1TO5dROp3-izSAOqVgYm74iGba6ibcRpbvZjuDx1fO8-6B0xEQj263GzZy99kNTx2UYDD1oknvXUTAdfEVueqFMOSLz4FHqvJ8RrZANg3vlDuyjL0iu_yRpKkGKYw6BkYiAYskeVBrxhXzJtKAVoU1pDty_tZ7Ktf7XrHqLYUtslL9y9J6LTBaUkOzQEhXwI0IEc9fjwf--YuLJLviQ9HplhHggDudFAJkZCDJD0LC7Rqey-mtNNeMD7vZks6W2pMKpNeH3wp9kVTw6bI5Z5c_VVuTo6CrfcaaDoFilhFh0XhW2bW9wedqTlnDRrFcCeKkOcwGNFqf94M60MpQsccet7cxq6iV_YgZfbmvpfeSum-bLpr2Asrk3n6kBhX-q-Ngtdfr8p3iyqdiSAj7oDQAjZagEY_lpbPiu1cWXr3Lffq4s6U9RY-o_3mD-LSqf2LT3Wilf-BURFcY9mQ_UVPpvKGLiRrw94Y_sYg78St6-3MKkdMFDwW28BKV9XNVWaQC9FI',
        device_id: 123456,
        supplier_id: selectedProduct.supplier_id,
        product_id: selectedProduct.product_id,
        quotation_id: selectedProduct.quotation_id,
      };

      const response = await Axios.post(apiUrl, requestData);
      console.log('Quote request canceled successfully:', response.data);
      closeBottomSheet();
    } catch (error) {
      console.error('Error canceling quote request:', error);
    }
  };

  return (
    <SafeAreaProvider>
      <BottomSheet modalProps={{}} isVisible={isVisible}>
        <View style={styles.centeredView}>
          {/* API */}

          <View
            style={{
              width: '100%',
              height: 185,
              backgroundColor: 'white',
              top: 170,
              flexDirection: 'column',
              borderWidth: 1,
              borderColor: '#EBE9E9',
            }}>
            <View
              style={{
                width: '100%',
                height: 70,
                backgroundColor: 'white',
                borderBottomColor: '#EBE9E9',
                borderBottomWidth: 1,
              }}>
              <View
                style={{
                  width: '85%',
                  height: 70,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  flexDirection: 'row',
                  borderBottomColor: '#EBE9E9',
                  borderBottomWidth: 1,
                }}>
                <View
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 42,
                    shadowColor: '#000',
                    shadowOffset: {width: 0, height: 2},
                    shadowOpacity: 0.5,
                    shadowRadius: 2,
                    elevation: 8,
                    backgroundColor: 'white',
                    top: 11,
                  }}>
                  {/* supplier_profile_image */}
                  <Image
                    style={{width: 48, height: 48, borderRadius: 42}}
                    source={{uri: selectedProduct.supplier_profile_image}}
                  />
                </View>

                <View
                  style={{
                    width: 111,
                    height: 35,
                    backgroundColor: 'white',
                    top: 18,
                    left: 15,
                    flexDirection: 'column',
                  }}>
                  <Text
                    style={{fontSize: 10, fontWeight: '400', color: '#757575'}}>
                    Supplier
                  </Text>

                  {/* product_name */}
                  <Text
                    numberOfLines={1}
                    style={{fontSize: 14, fontWeight: '400', color: '#212121'}}>
                    {selectedProduct.product_name}
                  </Text>
                </View>
              </View>
            </View>

            <View
              style={{
                width: '100%',
                height: 120,
                backgroundColor: 'white',
                borderBottomColor: '#EBE9E9',
                borderBottomWidth: 1,
              }}>
              <View
                style={{
                  width: '90%',
                  height: 120,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  flexDirection: 'row',
                  borderBottomColor: '#EBE9E9',
                  borderBottomWidth: 1,
                }}>
                {/* product_images */}
                <Image
                  style={{
                    width: 61,
                    height: 58,
                    backgroundColor: 'white',
                    top: 30,
                  }}
                  source={{uri: selectedProduct.product_images}}
                />

                <View
                  style={{
                    width: 245,
                    height: 120,
                    backgroundColor: 'white',
                    left: 10,
                    flexDirection: 'column',
                    borderBottomColor: '#EBE9E9',
                    borderBottomWidth: 1,
                  }}>
                  <Text
                    style={{
                      fontSize: 10,
                      color: '#757575',
                      fontWeight: '400',
                      top: 10,
                      left: 5,
                    }}>
                    Product
                  </Text>

                  {/* product_description */}
                  <Text
                    numberOfLines={2}
                    style={{
                      fontSize: 14,
                      color: '#212121',
                      fontWeight: '400',
                      top: 15,
                      left: 5,
                      lineHeight: 21,
                    }}>
                    {selectedProduct.product_description}
                  </Text>

                  <View style={{flexDirection: 'row'}}>
                    <View
                      style={{
                        width: 68,
                        height: 25,
                        borderRadius: 3,
                        borderWidth: 1,
                        borderColor: '#EBE9E9',
                        top: 20,
                        left: 5,
                        flexDirection: 'row',
                      }}>
                      <Image
                        style={{width: 12, height: 12, top: 5, left: 5}}
                        source={require('../assets/Box1.png')}
                      />

                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '400',
                          left: 8,
                          top: 2,
                        }}>
                        {selectedPieces} 3 bags
                      </Text>
                    </View>

                    <View
                      style={{
                        width: 145,
                        height: 25,
                        borderRadius: 3,
                        borderWidth: 1,
                        borderColor: '#EBE9E9',
                        top: 20,
                        left: 15,
                        flexDirection: 'row',
                      }}>
                      <Image
                        style={{width: 12, height: 12, top: 5, left: 5}}
                        source={require('../assets/Vect.png')}
                      />

                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '400',
                          left: 9,
                          top: 2,
                        }}>
                        {/* {selectedPieces} */}
                        {selectedProduct.measure} kg (per unit)
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              <View></View>
            </View>
          </View>

          {/* Estimated Consumption */}

          <View
            style={{
              width: '100%',
              height: 22,
              backgroundColor: 'white',
              top: 210,
            }}>
            <Text
              style={{
                color: '#272728',
                fontSize: 16,
                fontWeight: '600',
                left: 20,
              }}>
              Estimated Consumption
            </Text>
          </View>

          {/* Quantity & Frequency */}

          <View
            style={{
              width: '100%',
              height: 78,
              backgroundColor: 'white',
              top: 230,
              flexDirection: 'column',
            }}>
            <View
              style={{
                width: '85%',
                height: 22,
                backgroundColor: 'white',
                alignSelf: 'center',
                top: 15,
                flexDirection: 'row',
              }}>
              <Text style={{fontSize: 16, color: '#272728', fontWeight: '600'}}>
                Quantity
              </Text>

              <Text
                style={{
                  fontSize: 16,
                  color: '#272728',
                  fontWeight: '600',
                  position: 'absolute',
                  right: 0,
                }}>
                {/* 100 Cartons */}
                {selectedProduct.request_qty} Cartons
              </Text>
            </View>

            <View
              style={{
                width: '85%',
                height: 22,
                backgroundColor: 'white',
                alignSelf: 'center',
                top: 25,
                flexDirection: 'row',
              }}>
              <Text style={{fontSize: 16, color: '#272728', fontWeight: '600'}}>
                Frequency
              </Text>

              <Text
                style={{
                  fontSize: 16,
                  color: '#272728',
                  fontWeight: '600',
                  position: 'absolute',
                  right: 0,
                }}>
                {selectedProduct.frequency}
              </Text>
            </View>
          </View>

          {/* Button */}

          <View
            style={{
              width: '100%',
              height: 155,
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 0,
              flexDirection: 'column',
            }}>
            <View
              style={{
                width: '100%',
                height: 65,
                backgroundColor: 'white',
                top: 5,
              }}>
              <TouchableOpacity
                onPress={sendPendingQuoteRequest}
                style={{
                  width: '85%',
                  height: 50,
                  borderRadius: 10,
                  borderWidth: 1,
                  borderColor: '#DA5466',
                  alignSelf: 'center',
                  top: 8,
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '800',
                    color: '#DA5466',
                    textAlign: 'center',
                    top: 13,
                  }}>
                  Continue
                </Text>
              </TouchableOpacity>
            </View>

            <View
              style={{
                width: '100%',
                height: 65,
                backgroundColor: 'white',
                top: 5,
              }}>
              <TouchableOpacity
                onPress={cancelQuoteRequest}
                style={{
                  width: '85%',
                  height: 50,
                  borderRadius: 10,
                  borderColor: '#DA5466',
                  borderWidth: 1,
                  alignSelf: 'center',
                  top: 7,
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '800',
                    color: '#DA5466',
                    textAlign: 'center',
                    top: 12,
                  }}>
                  Cancel Request
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Awaiting Quote */}
          <View
            style={{
              width: '100%',
              height: 95,
              backgroundColor: 'white',
              position: 'absolute',
              top: 40,
              flexDirection: 'column',
            }}>
            <View
              style={{
                width: '85%',
                height: 40,
                backgroundColor: 'white',
                flexDirection: 'row',
                alignSelf: 'center',
              }}>
              <Text style={{fontSize: 25, color: '#111827', fontWeight: '700'}}>
                Awaiting Quote
              </Text>

              <TouchableOpacity onPress={closeBottomSheet}>
                <Image
                  style={{width: 40, height: 40, left: 95}}
                  source={require('../assets/cross.png')}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                width: '85%',
                height: 40,
                backgroundColor: 'white',
                flexDirection: 'row',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text style={{fontSize: 14, color: '#272728', fontWeight: '400'}}>
                You have requested a quote for the following product.
              </Text>
            </View>
          </View>

          {/* LIne */}
          <View
            style={{
              width: 334,
              height: 25,
              backgroundColor: 'white',
              position: 'absolute',
              top: 0,
              alignSelf: 'center',
            }}>
            <Image
              style={{alignSelf: 'center', top: 10}}
              source={require('../assets/Line.png')}
            />
          </View>
        </View>
      </BottomSheet>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    width: '100%',
    height: 690,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
});

export default AwaitingQuote_BS;

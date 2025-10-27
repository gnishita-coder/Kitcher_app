import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import {BottomSheet, Button} from '@rneui/themed';
import GetQuote_WheelPicker from './GetQuote_WheelPicker';
import Axios from 'axios';
import SendRequestModal from './SendRequestModal';

import { sendQuoteRequest } from '../QuoteService';
import { fetchDataFromAPI } from '../ApiService';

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
  supplier_id: number;
  approx_weight: number;
};

type Props = {
  isVisible: boolean;
  onClose: () => void;
  selectedProduct: Product | null;
  openSendRequestModal: () => void;
};

const GetQuote_BottomSheet = ({
  isVisible,
  onClose,
  selectedProduct,
  openSendRequestModal,
}: Props) => {
  
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [measureInKg, setMeasureInKg] = useState<number>(0);
  const [apiData, setApiData] = useState<any>(null);
  const [selectedQuantity, setSelectedQuantity] = useState(1); 
    const [sendRequestModalVisible, setSendRequestModalVisible] = useState(false);
  
    const handleQuantityChange = (quantity: number) => {
      setSelectedQuantity(quantity);
    };



  useEffect(() => {
    if (selectedProduct?.measure) {
      const measureInGrams = parseFloat(selectedProduct.measure);
      setMeasureInKg(measureInGrams / 1000);
    }
  }, [selectedProduct]);

  const estimatedWeight = measureInKg * selectedQuantity;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await fetchDataFromAPI();
        setApiData(data);
      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to fetch data.');
      }
    };

    fetchData();
  }, []);

  const handleSendRequest = async () => {
    if (!selectedProduct) return;
  
    try {
      const result = await sendQuoteRequest({
        selectedProduct,
        quantity: selectedQuantity, 
        unit: '', 
        frequency: '', 
        approx_weight: measureInKg * selectedQuantity, 
      });
  
      if (result.success) {
        setMessage(result.message);
        setError('');
        onClose();
  
        setTimeout(() => {
          setSendRequestModalVisible(true); // Show SendRequestModal
        }, 500);
      } else {
        setMessage('');
        setError(result.message);
      }
    } catch (error) {
      console.error('Error in handleSendRequest:', error);
      setMessage('');
      setError('Error sending quote request. Please try again.');
    }
  };
  
  
  if (!isVisible) return null;

  return (
    <BottomSheet isVisible={isVisible}>
      selectedProduct ? (
        <View style={styles.bottomSheetContent}>
          <View
            style={{
              width: '90%',
              height: 25,
              position: 'absolute',
              top: 0,
              backgroundColor: 'white',
            }}>
            <Image
              style={{alignSelf: 'center', top: 10}}
              source={require('../assets/Line.png')}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 95,
              backgroundColor: 'white',
              position: 'absolute',
              top: 50,
              flexDirection: 'column',
            }}>
            <View
              style={{
                width: '90%',
                height: 40,
                backgroundColor: 'white',
                alignSelf: 'center',
                flexDirection: 'row',
              }}>
              <Text style={{fontSize: 25, color: '#111827', fontWeight: '700'}}>
                Get Quote
              </Text>

              <TouchableOpacity 
               onPress={onClose}
              >
                <Image
                  style={{marginLeft: 180}}
                  source={require('../assets/cross.png')}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                width: '90%',
                height: 40,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text style={{fontSize: 14, color: '#272728', fontWeight: '400', }}>
                Request a quote from the supplier by providing your estimated
                consumption.
              </Text>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              height: 160,
              backgroundColor: 'pink',
              position: 'absolute',
              top: 390,
            }}>
            <View
              style={{
                width: '100%',
                height: 115,
                backgroundColor: 'white',
                position: 'absolute',
                bottom: 27,
              }}>
              <GetQuote_WheelPicker 
              //totalConsumption={totalConsumption}
              totalConsumption={measureInKg} 
              onSendRequest={handleSendRequest}
              selectedProduct={selectedProduct}
             // onQuantityChange={yourQuantityChangeFunction}
              measureInKg={measureInKg}
               />
            </View>

            <View
              style={{
                width: '100%',
                height: 60,
                backgroundColor: 'white',
                alignSelf: 'center',
                bottom: 42,
              }}>
              <View
                style={{
                  width: '90%',
                  height: 22,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  top: 30,
                }}>
                <Text
                  style={{fontSize: 16, color: '#272728', fontWeight: '400'}}>
                  Estimated Consumption
                </Text>
              </View>
            </View>

            <View
              style={{
                width: '100%',
                height: 45,
                borderWidth: 1,
                borderColor: '#BEBEBE',
                bottom: 22,
              }}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 80,
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 0,
            }}>
            <TouchableOpacity
              onPress={() => {
               // sendQuoteRequest();
                openSendRequestModal();
              }}
              style={{
                width: '80%',
                height: 48,
                backgroundColor: '#FBEDEF',
                borderRadius: 10,
                borderWidth: 1,
                borderColor: '#DA5466',
                alignSelf: 'center',
                top: 5,
              }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '800',
                  color: '#DA5466',
                  textAlign: 'center',
                  top: 10,
                }}>
                Send Request
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              width: '100%',
              height: 170,
              backgroundColor: 'white',
              marginBottom: 140,
              flexDirection: 'column',
              borderWidth: 1,
              borderColor: '#EBE9E9',
            }}>
            {/* hii */}
            <View
              style={{
                width: 380,
                height: 68,
                alignSelf: 'center',
                backgroundColor: 'white',
                borderBottomColor: '#EBE9E9',
                borderBottomWidth: 1,
              }}>
              <View
                style={{
                  width: '85%',
                  height: 68,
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
                    borderWidth: 1,
                    borderColor: 'white',
                    shadowOffset: {
                      width: 0,
                      height: 2,
                    },

                    shadowOpacity: 0.21,
                    shadowRadius: 6.65,
                    elevation: 6,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    marginLeft: 0,
                  }}>

{selectedProduct && (
                  <Image
                    style={{width: 45, height: 45, borderRadius: 40}}
                    source={{ uri: selectedProduct.supplier_profile_image }}
                  />

)}
                </View>

                <View
                  style={{
                    width: 200,
                    height: 27,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    marginLeft: 15,
                    flexDirection: 'column',
                    marginBottom: 8,
                  }}>
                  <Text
                    style={{color: '#757575', fontSize: 10, fontWeight: '400'}}>
                    Supplier
                  </Text>

                  {selectedProduct && (
                  <Text
                    style={{fontSize: 14, color: '#212121', fontWeight: '500'}}>
                  {selectedProduct.product_name}
                  </Text>
                  )}

                </View>
              </View>
            </View>

            <View
              style={{
                width: '90%',
                height: 100,
                backgroundColor: 'white',
                position: 'absolute',
                bottom: 0,
                alignSelf: 'center',
                flexDirection: 'row',
                borderTopColor: '#EBE9E9',
                borderTopWidth: 1,
              }}>

{selectedProduct && (
              <Image
                style={{width: 61, height: 61, marginTop: 20, marginLeft: 5}}
                source={{uri: selectedProduct.product_images}}
              />

)}

              <View
                style={{
                  width: '70%',
                  height: 99,
                  backgroundColor: 'white',
                  marginLeft: 10,
                  flexDirection: 'column',
                }}>
                <Text
                  style={{
                    fontSize: 10,
                    color: '#757575',
                    fontWeight: '400',
                    marginTop: 10,
                  }}>
                  Product
                </Text>

                {selectedProduct && (
                <Text
                  numberOfLines={1}
                  style={{
                    fontSize: 14,
                    color: '#212121',
                    fontWeight: '400',
                    marginTop: 10,
                  }}>
                 {selectedProduct.product_description}
                </Text>

                )}

                <View
                  style={{
                    width: 155,
                    height: 24,
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#EBE9E9',
                    marginTop: 10,
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{width: 15, height: 15, marginTop: 3, marginLeft: 5}}
                    source={require('../assets/Vect.png')}
                  />

                  <Text
                    style={{
                      fontSize: 14,
                      color: '#757575',
                      marginLeft: 5,
                      textAlign: 'center',
                      fontWeight: '400',
                    }}>
                 approx. {measureInKg} kg
                  </Text>
                </View>
              </View>
            </View>
          </View>

          {/* <SendRequestModal
          isVisible={sendRequestModalVisible}
          onClose={() => setSendRequestModalVisible(true)}
           message={message}
           error={error}
           responseData={apiData}

          /> */}

<SendRequestModal
  isVisible={sendRequestModalVisible}
  onClose={() => setSendRequestModalVisible(false)}
/>



<TouchableOpacity
          // onPress={openSendRequestModal}

          onPress={handleSendRequest}
          // openSendRequestModal();

          style={{
            width: '85%',
            height: 48,
            borderColor: '#DA5466',
            borderWidth: 1,
            borderRadius: 10,
            position: 'absolute',
            bottom: 30,
            backgroundColor: '#FCF4F5',
            alignSelf: 'center',
          }}>
          <Text
            style={{
              fontSize: 14,
              color: '#DA5466',
              textAlign: 'center',
              marginTop: 10,
              fontWeight: '700',
            }}>
            Send Request
          </Text>
        </TouchableOpacity>

          {/* <Text>{selectedProduct.product_name}</Text>
          <Button title="Close" /> */}
        </View>
      ) : null
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  bottomSheetContent: {
    width: '100%',
    height: 670,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default GetQuote_BottomSheet;

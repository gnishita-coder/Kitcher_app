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

import SendRequestModal from './SendRequestModal';
import Axios from 'axios';
import Pieces_Picker from './Pieces_Picker';
import AddedToCartModal from './AddedToCartModal';
import Unit_Picker from './Unit_Picker';
import axios, {AxiosResponse} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {fetchDataFromAPI} from '../ApiService';
import { useNavigation } from '@react-navigation/native';

type ProductData = {
  supplier_id: number;
  product_id: number;
  quantity: number;
  unit: string;
  price: number;
  total: number;
  vat: number;
  vat_total: number;
};

const vatRate = 0.18;

const calculateVatTotal = (price: number, quantity: number) => {
  return price * quantity * vatRate;
};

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
  price: number;
};

type Props = {
  isVisible: boolean;
  loading: boolean;
  selectedProduct: Product | null;
  closeBottomSheet: () => void;
  supplier_profile_image: string;
  openSendRequestModal: () => void;
};

const  AddToCart_Bs = ({
  isVisible,
  selectedProduct,

  closeBottomSheet,
  openSendRequestModal,
}: Props) => {
  const [selectedPieces, setSelectedPieces] = useState('1');
  const [totalConsumption, setTotalConsumption] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const measureValue = selectedProduct?.measure ?? 0;

  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState<any>(null);
  // const vatRate = 0.18;
  const [selectedNumber, setSelectedNumber] = useState(1);

  // New Code
  const [measureInKg, setMeasureInKg] = useState<number>(0);
  const [apiData, setApiData] = useState<any>(null);
  const [sendRequestModalVisible, setSendRequestModalVisible] = useState(false);

  const weightNumber: number[] = [];
  const [selectedWeight, setSelectedWeight] = useState(0);
  const [weightsArray, setWeightsArray] = useState<string[]>([]);
  const navigation = useNavigation();

  useEffect(() => {
    if (selectedProduct) {
      const measureInGrams = parseFloat(selectedProduct.measure);
      setMeasureInKg(measureInGrams / 1000);

      if (selectedProduct.measure_type === 'Variable') {
        const approxWeight = selectedProduct.approx_weight || 1;
        const newWeightsArray = Array.from({length: 5}, (_, index) => {
          const pieces = index + 1;
          return `${pieces} piece${pieces > 1 ? 's' : ''} (est. ${(
            pieces * approxWeight
          ).toFixed(1)} kg)`;
        });
        setWeightsArray(newWeightsArray);
      }
    }
  }, [selectedProduct]);

  const calculateTotal = () => {
    if (!selectedProduct) return 0;

    const basePrice = selectedProduct.price;
    const units = selectedNumber;

    const totalPrice = basePrice * units;
    const tax = totalPrice * vatRate;
    return totalPrice + tax;
  };

  const totalCost = calculateTotal();

  if (!isVisible) return null;

  const closeModal = () => {
    setModalVisible(false);
  };

  const onNumberChange = (number: any) => {
    setSelectedNumber(number);
  };

  const handleNumberChange = (number: number) => {
    setSelectedNumber(number);
  };

  if (!isVisible) return null;

  const handleWeightChange = (weight: number) => {
    // setTotalConsumption(weight);
    setSelectedWeight(weight);
  };

  const handlePiecesChange = (pieces: string) => {
    setSelectedPieces(pieces);
    console.log('selectedPieces >> ', selectedPieces);
  };

  const handleContinue = async () => {
    try {
     
      const client_id = await AsyncStorage.getItem('client_id');
      const token = await AsyncStorage.getItem('userToken');
      const device_id = (await AsyncStorage.getItem('device_id')) || '123456';

      if (!client_id || !token || !device_id) {
        throw new Error('Client ID, token, or device ID is missing');
      }


      const price = selectedProduct?.price || 0;
      const total = quantity * price;
      const vat_total = total * vatRate;

      const cartData = {
        user_id: client_id,
        auth_token: token,
        device_id: device_id,
        supplier_id: selectedProduct?.supplier_id,
        product_id: selectedProduct?.product_id,
        quantity: quantity || 1,
        unit: 'Units',
        price: price,
        total: total,
        vat: vatRate,
        vat_total: vat_total,
      };

      // Send POST request to save data
      const response = await Axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/temp_cart',
        cartData,
      );

      if (response.status === 200) {
        console.log('Data successfully saved in temp_cart:', response.data); 
        setResponseData(response.data);
        setMessage('Product added to cart successfully.');
        setError('');
        closeBottomSheet();

        navigation.navigate('Cart2');
       

      } else {
        console.log('Unexpected response status:', response.status); 
        setMessage('');
        setError('Unexpected response status.');
      }
    } catch (error) {
      console.error('Error adding product to cart:', error); 
      setMessage('');
      setError('Error adding product to cart. Please try again.');
    }
  };

  return (
    <BottomSheet isVisible={isVisible}>
      {loading ? (
        <View style={styles.centeredView}>
          <ActivityIndicator size="large" color="#0000ff" />
        </View>
      ) : selectedProduct ? (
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
              top: 40,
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
                Add to Cart
              </Text>

              <TouchableOpacity onPress={closeBottomSheet}>
                <Image
                  style={{marginLeft: 160}}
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
              <Text style={{fontSize: 14, color: '#272728', fontWeight: '400'}}>
                Products will automatically be sorted into a dedicated sub-cart
                for each supplier.
              </Text>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              height: 160,
              backgroundColor: 'white',
              position: 'absolute',
              top: 355,
            }}>
            <View
              style={{
                width: '100%',
                height: 115,
                backgroundColor: 'white',
                position: 'absolute',
                bottom: 27,
              }}>
              {selectedProduct?.moq === 'Cartons' ? (
                <Unit_Picker
                  totalConsumption={totalConsumption}
                  onNumberChange={onNumberChange}
                />
              ) : selectedProduct?.measure_type === 'Variable' ? (
                <Pieces_Picker
                  totalConsumption={totalConsumption}
                  onWeightChange={handleWeightChange}
                  onPiecesChange={handlePiecesChange}
                  weightsArray={weightsArray}
                  weightNumber={weightNumber}
                />
              ) : null}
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
                  Quantity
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
              height: 92,
              backgroundColor: 'pink',
              position: 'absolute',
              bottom: 130,
              flexDirection: 'column',
            }}>
            <View style={{width: '100%', height: 46, backgroundColor: 'white'}}>
              <View
                style={{
                  width: '85%',
                  height: 22,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  top: 12,
                  flexDirection: 'row',
                }}>
                <Text
                  style={{
                    color: '#272728',
                    fontSize: 16,
                    fontWeight: '400',
                    position: 'absolute',
                    left: 0,
                    textAlign: 'center',
                  }}>
                  Quantity
                </Text>
                {selectedProduct?.moq === 'Cartons' ? (
                  <Text
                    style={{
                      fontSize: 16,
                      color: '#272728',
                      fontWeight: '400',
                      position: 'absolute',
                      right: 0,
                      textAlign: 'center',
                    }}>
                    €{selectedProduct.price} x ({selectedNumber} units)
                  </Text>
                ) : (
                  <Text
                    style={{
                      fontSize: 16,
                      color: '#272728',
                      fontWeight: '400',
                      position: 'absolute',
                      right: 0,
                      textAlign: 'center',
                    }}>
                    €{selectedProduct.price} x ({measureInKg} kg)
                  </Text>
                )}
              </View>
            </View>

            <View style={{width: '100%', height: 46, backgroundColor: 'white'}}>
              <View
                style={{
                  width: '85%',
                  height: 22,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  top: 12,
                  flexDirection: 'row',
                }}>
                <Text
                  style={{fontSize: 16, color: '#272728', fontWeight: '400'}}>
                  Tax
                </Text>

                <Text
                  style={{
                    fontSize: 16,
                    color: '#272728',
                    fontWeight: '400',
                    position: 'absolute',
                    right: 0,
                  }}>
                  {/* {totalCost.toFixed(2)} */}
                  {(totalCost * vatRate).toFixed(2)}
                </Text>
              </View>
            </View>

            <View style={{width: '100%', height: 46, backgroundColor: 'white'}}>
              <View
                style={{
                  width: '85%',
                  height: 22,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  top: 12,
                  flexDirection: 'row',
                }}>
                <Text
                  style={{fontSize: 16, color: '#272728', fontWeight: '400'}}>
                  Subtotal
                </Text>
                {selectedProduct?.moq === 'Cartons' ? (
                  <Text
                    style={{
                      fontSize: 16,
                      color: '#272728',
                      fontWeight: '400',
                      position: 'absolute',
                      right: 0,
                    }}>
                    €{(selectedProduct.price * selectedNumber).toFixed(2)}
                  </Text>
                ) : (
                  <Text
                    style={{
                      fontSize: 16,
                      color: '#272728',
                      fontWeight: '400',
                      position: 'absolute',
                      right: 0,
                    }}>
                    €{(selectedProduct.price * selectedNumber).toFixed(2)}
                  </Text>
                )}
              </View>
            </View>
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
              // onPress={toggleContinueModal}
              onPress={handleContinue}
              style={{
                width: '80%',
                height: 48,
                backgroundColor: '#E9F1EC',
                borderRadius: 10,
                borderWidth: 1,
                borderColor: '#297948',
                alignSelf: 'center',
                top: 5,
              }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '800',
                  color: '#297948',
                  textAlign: 'center',
                  top: 10,
                }}>
                Add to cart
              </Text>
            </TouchableOpacity>

            {/* <AddedToCartModal
              isVisible={modalVisible}
              // onClose={closeModal}
              onClose={() => setModalVisible(false)}
              closeAddToCart={closeBottomSheet}
              productData={{
                supplier_id: selectedProduct.supplier_id,
                product_id: selectedProduct.product_id,
                quantity: quantity,
                unit: '',
                price: selectedProduct.price,
                total: '',
                vat: '',
                vat_total: '',
              }}
            /> */}
          </View>

          <View
            style={{
              width: '100%',
              height: 170,
              backgroundColor: 'white',
              marginBottom: 255,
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
                  <Image
                    style={{width: 45, height: 45, borderRadius: 40}}
                    source={{uri: selectedProduct.supplier_profile_image}}
                  />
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

                  <Text
                    style={{fontSize: 14, color: '#212121', fontWeight: '500'}}>
                    {selectedProduct.product_name}
                  </Text>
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
              <Image
                style={{width: 61, height: 61, marginTop: 20, marginLeft: 5}}
                source={{uri: selectedProduct.product_images}}
              />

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
                  {selectedProduct.product_name}
                </Text>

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

                <View style={{flexDirection: 'row'}}>
                  <View
                    style={{
                      width: 70,
                      height: 24,
                      borderRadius: 3,
                      borderColor: '#EBE9E9',
                      borderWidth: 1,
                      marginTop: 10,
                      flexDirection: 'row',
                    }}>
                    <Image
                      style={{width: 13, height: 13, top: 5, left: 5}}
                      source={require('../assets/Box1.png')}
                    />

                    <Text
                      style={{
                        fontSize: 12,
                        color: '#757575',
                        fontWeight: '400',
                        left: 10,
                        top: 2,
                      }}>
                      3 units
                    </Text>
                  </View>

                  <View
                    style={{
                      width: 155,
                      height: 24,
                      borderRadius: 3,
                      borderWidth: 1,
                      borderColor: '#EBE9E9',
                      marginTop: 10,
                      marginLeft: 10,
                      flexDirection: 'row',
                    }}>
                    <Image
                      style={{
                        width: 15,
                        height: 15,
                        marginTop: 3,
                        marginLeft: 5,
                      }}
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
                      {/* approx. {measureInKg} kg */}
                      {measureInKg} kg (per unit)
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <SendRequestModal
            isVisible={sendRequestModalVisible}
            onClose={() => setSendRequestModalVisible(true)}
            message={message}
            error={error}
            responseData={apiData}
          />

          {/* <Text>{selectedProduct.product_name}</Text>
          <Button title="Close" /> */}
        </View>
      ) : null}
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
    height: 750,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AddToCart_Bs;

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
import axios from 'axios';
import SendRequestModal from './SendRequestModal';
import Axios from 'axios';
import Pieces_Picker from './Pieces_Picker';
import AddedToCartModal from './AddedToCartModal';
import Unit_Picker from './Unit_Picker';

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

type Product = {
  product_id: number;
  product_name: string;
  product_images: string;
  product_description: string;
  // measure: number;
  supplier_profile_image: string;
  supplier_name: string;
  supplier_id?: number;
  approx_weight?: number;
  price: number;
  vat: number;
  temp_cart_id?: number;
  moq?: string;
  measure_type?: string;
  measure: string;
};

type Props = {
  isVisible: boolean;
  loading: boolean;
  selectedProduct: Product | null;
  onClose: () => void;
};

const UpdateQuantity_BS = ({
  isVisible,

  selectedProduct,
  onClose,
}: Props) => {
  const [selectedPieces, setSelectedPieces] = useState('');
  const [totalConsumption, setTotalConsumption] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState<number>(1);
  const measureValue = selectedProduct?.measure ?? 0;
  const [selectedWeight, setSelectedWeight] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [responseData, setResponseData] = useState<any>(null);
  const [showUpdateButton, setShowUpdateButton] = useState(false);

  const [measureInKg, setMeasureInKg] = useState<number>(0);
  const weightNumber: number[] = [];
  const [weightsArray, setWeightsArray] = useState<string[]>([]);
  const [selectedNumber, setSelectedNumber] = useState(1);

  const onNumberChange = (number: number) => {
    setSelectedNumber(number);
    
 };

 const handleNumberChange = (number: number) => {
  setSelectedNumber(number);
};
 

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

  // const cartData = {
  //   user_id: 679,
  //   auth_token:
  //     'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzlmNTg4OGNmOTk0ZTA2MjNlN2ZhZjJiMmFiODY5MGIxNTkxYmM4NDBiMWJhNTE2MWJkOWY3MmZkYzcwNTE1ODZhZjMzNmE1NGE2OTQyOTciLCJpYXQiOjE3MjEwMjM0ODAuMDU5NzU5LCJuYmYiOjE3MjEwMjM0ODAuMDU5NzYyLCJleHAiOjE3NTI1NTk0ODAuMDU0NDMzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.HOhH36IkyIvdr2-FXkih_nNDW2rjyn8nXi7wR8mW2APWDg35J7lw75stdrCdpa7RkYvEmLjFER0u1ycJsuf-3_QoE8GgHQCP6i6maQ3m0qnhmd782zZGSJ6RdFPo_kHczFuSsXexSJUjZ1K55TtVyeJlk-uy_9POJ6Tadz1TO5dROp3-izSAOqVgYm74iGba6ibcRpbvZjuDx1fO8-6B0xEQj263GzZy99kNTx2UYDD1oknvXUTAdfEVueqFMOSLz4FHqvJ8RrZANg3vlDuyjL0iu_yRpKkGKYw6BkYiAYskeVBrxhXzJtKAVoU1pDty_tZ7Ktf7XrHqLYUtslL9y9J6LTBaUkOzQEhXwI0IEc9fjwf--YuLJLviQ9HplhHggDudFAJkZCDJD0LC7Rqey-mtNNeMD7vZks6W2pMKpNeH3wp9kVTw6bI5Z5c_VVuTo6CrfcaaDoFilhFh0XhW2bW9wedqTlnDRrFcCeKkOcwGNFqf94M60MpQsccet7cxq6iV_YgZfbmvpfeSum-bLpr2Asrk3n6kBhX-q-Ngtdfr8p3iyqdiSAj7oDQAjZagEY_lpbPiu1cWXr3Lffq4s6U9RY-o_3mD-LSqf2LT3Wilf-BURFcY9mQ_UVPpvKGLiRrw94Y_sYg78St6-3MKkdMFDwW28BKV9XNVWaQC9FI',
  //   device_id: 123456,
  //   supplier_id: selectedProduct?.supplier_id,
  //   product_id: selectedProduct?.product_id,
  //   quantity: quantity || 1,
  //   unit: 'Units',
  //   price: selectedProduct?.price || 0,
  //   total: quantity * (selectedProduct?.price || 0),
  //   vat: vatRate * 100,
  //   vat_total: quantity * (selectedProduct?.price || 0) * 0.18,
  // };

  // const saveCartData = async () => {
  //   try {
  //     const response = await axios.post(
  //       'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/temp_cart',
  //       cartData,
  //     );
  //     console.log('Data saved successfully:', response.data);
  //   } catch (error) {
  //     console.error('Error saving data:', error);
  //   }
  // };

  const handleTotalConsumptionChange = (weight: number) => {
    setTotalConsumption(weight);
    console.log('selectedWeight >> ', selectedPieces);
  };

  const totalConsumptions = '1 piece (est. 2.1 kg)';
  const match = selectedPieces.match(/\(([^)]+)\)/);
  const estimatedWeight = match ? parseFloat(match[1].split(' ')[1]) : 0;

  console.log('estimatedWeight>> ', estimatedWeight);

  // const handlePiecesChange = (pieces: string) => {
  //   setSelectedPieces(pieces);
  //   console.log('selectedPieces >> ', selectedPieces);
  // };

  const handleWeightChange = (weight: number) => {
    // setTotalConsumption(weight);
    setSelectedWeight(weight);
  };

  // const toggleContinueModal = () => {
  //   setModalVisible(!modalVisible);
  // };

  // const toggleContinueModal = async () => {
  //   try {
  //     await saveCartData();

  //     Alert.alert('Success', 'Data has been saved successfully');

  //     setModalVisible(true);
  //   } catch (error) {
  //     console.error('Error saving data:', error);
  //     Alert.alert('Error', 'Failed to save data. Please try again.');
  //   }
  // };

  const closeModal = () => {
    setModalVisible(false);
  };

  // const calculateTotals = (
  //   price: number,
  //   quantity: number,
  //   estimatedWeight: number,
  // ) => {
  //   const total = price * estimatedWeight;
  //   const vat_total = total * vatRate;
  //   return {total, vat_total};
  // };

  const calculateTotals = (
    price: number,
    quantity: number,
    estimatedWeight: number,
  ) => {
    const total = price * estimatedWeight;
    const vat_total = total * vatRate;
    return {total, vat_total};
  };

  const updateCartData = async () => {
    if (!selectedProduct) return;

    const {price} = selectedProduct;
    const {total, vat_total} = calculateTotals(
      price,
      quantity,
      estimatedWeight,
    );

    console.log('Updating cart with:', {
      total,
      vat_total,
      quantity,
      price,
    });

    const requestData = {
      user_id: '679',
      auth_token:
        'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzlmNTg4OGNmOTk0ZTA2MjNlN2ZhZjJiMmFiODY5MGIxNTkxYmM4NDBiMWJhNTE2MWJkOWY3MmZkYzcwNTE1ODZhZjMzNmE1NGE2OTQyOTciLCJpYXQiOjE3MjEwMjM0ODAuMDU5NzU5LCJuYmYiOjE3MjEwMjM0ODAuMDU5NzYyLCJleHAiOjE3NTI1NTk0ODAuMDU0NDMzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.HOhH36IkyIvdr2-FXkih_nNDW2rjyn8nXi7wR8mW2APWDg35J7lw75stdrCdpa7RkYvEmLjFER0u1ycJsuf-3_QoE8GgHQCP6i6maQ3m0qnhmd782zZGSJ6RdFPo_kHczFuSsXexSJUjZ1K55TtVyeJlk-uy_9POJ6Tadz1TO5dROp3-izSAOqVgYm74iGba6ibcRpbvZjuDx1fO8-6B0xEQj263GzZy99kNTx2UYDD1oknvXUTAdfEVueqFMOSLz4FHqvJ8RrZANg3vlDuyjL0iu_yRpKkGKYw6BkYiAYskeVBrxhXzJtKAVoU1pDty_tZ7Ktf7XrHqLYUtslL9y9J6LTBaUkOzQEhXwI0IEc9fjwf--YuLJLviQ9HplhHggDudFAJkZCDJD0LC7Rqey-mtNNeMD7vZks6W2pMKpNeH3wp9kVTw6bI5Z5c_VVuTo6CrfcaaDoFilhFh0XhW2bW9wedqTlnDRrFcCeKkOcwGNFqf94M60MpQsccet7cxq6iV_YgZfbmvpfeSum-bLpr2Asrk3n6kBhX-q-Ngtdfr8p3iyqdiSAj7oDQAjZagEY_lpbPiu1cWXr3Lffq4s6U9RY-o_3mD-LSqf2LT3Wilf-BURFcY9mQ_UVPpvKGLiRrw94Y_sYg78St6-3MKkdMFDwW28BKV9XNVWaQC9FI',
      device_id: '123456',
      temp_cart_id: selectedProduct?.temp_cart_id || '744',
      supplier_id: selectedProduct?.supplier_id,
      product_id: selectedProduct?.product_id,
      quantity: quantity.toString(),
      price: price.toFixed(2),
      tax_vat: vatRate * 100,
      moq: 'Cartons',
      measure_type: 'Fixed',
      total: total.toFixed(2),
      vat_total: vat_total.toFixed(2),
    };

    try {
      setLoading(true);
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/edit_temp_cart',
        requestData,
      );
      if (response.status === 200) {
        console.log('Cart data updated successfully:', response.data);
        setMessage('Cart updated successfully');
        setError('');
      } else {
        console.error('Unexpected response status:', response.status);
        setMessage('');
        setError('Error updating cart. Please try again.');
        setShowUpdateButton(false);
      }
    } catch (error) {
      console.error('Error updating cart:', error);
      setMessage('');
      setError('Error updating cart. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePiecesChange = (pieces: string) => {
    setSelectedPieces(pieces);
    const match = pieces.match(/\(([^)]+)\)/);
    const weight = match ? parseFloat(match[1].split(' ')[1]) : 0;
    setSelectedWeight(weight);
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
                Update Quantity
              </Text>

              <TouchableOpacity onPress={onClose}>
                <Image
                  style={{marginLeft: 90}}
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
                Adjust your order quantity as needed; the supplier will be
                notified of any changes.
              </Text>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              height: 160,
              backgroundColor: 'white',
              position: 'absolute',
              top: 250,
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
                  // totalConsumption={10}
                  totalConsumption={totalConsumption}
                  onWeightChange={handleWeightChange}
                  onPiecesChange={handlePiecesChange}
                  weightsArray={weightsArray}
                  weightNumber={weightNumber}
                />
              ) : null}

              {/* <Pieces_Picker
                totalConsumption={10}
                onWeightChange={handleWeightChange}
                onPiecesChange={handlePiecesChange}
                weightsArray={weightsArray}
                weightNumber={weightNumber}
              /> */}
            </View>

            <View
              style={{
                width: '100%',
                height: 60,
                backgroundColor: 'white',
                alignSelf: 'center',
                bottom: 42,
              }}></View>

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
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 90,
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
              onPress={updateCartData}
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
                Update
              </Text>
            </TouchableOpacity>

            {/* <AddedToCartModal
              isVisible={modalVisible}
              onClose={closeModal}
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
              height: 102,
              backgroundColor: 'white',
              marginBottom: 235,
              flexDirection: 'column',
              borderWidth: 1,
              borderColor: '#EBE9E9',
              top: 15,
            }}>
            {/* hii */}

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
                      width: 71,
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
                      numberOfLines={1}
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
                      width: 140,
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
                      {/* approx. {selectedProduct.measure} kg */}
                      {measureInKg} kg (per unit)
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </View>

          <SendRequestModal
            isVisible={message || error}
            onClose={() => {
              setMessage('');
              setError('');
            }}
            message={message}
            error={error}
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
    height: 630,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,

    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default UpdateQuantity_BS;

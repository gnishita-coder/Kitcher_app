import React, {useEffect, useState} from 'react';
import Modal from 'react-native-modal';
import {View, Text, Button, Image, TouchableOpacity} from 'react-native';
import GetQuoteProps from './GetQuoteProps';
import Axios from 'axios';
import SendRequestModal from './SendRequestModal';
import {fetchDataFromAPI} from '../ApiService';
import {sendQuoteRequest} from '../QuoteService';
import GetQuote_WheelPicker from './GetQuote_WheelPicker';

type Props = {
  isVisible: boolean;
  onClose: () => void;
  selectedProduct: Product | null;
  openSendRequestModal: () => void;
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
};

const GetQuoteModal: React.FC<Props> = ({
  isVisible,
  onClose,
  selectedProduct,
  openSendRequestModal,
}) => {
  const [measureInKg, setMeasureInKg] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [apiData, setApiData] = useState<any>(null);
  const [quantity, setQuantity] = useState<number>(0);
  const [unit, setUnit] = useState<string>('');
  const [frequency, setFrequency] = useState<string>('');
  const [sendRequestModalVisible, setSendRequestModalVisible] = useState(false);

  useEffect(() => {
    if (selectedProduct?.measure) {
      const measureInGrams = parseFloat(selectedProduct.measure);
      setMeasureInKg(measureInGrams / 1000);
    }
  }, [selectedProduct]);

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

  // const handleSendRequest = async () => {
  //   if (!selectedProduct) return;

  //   try {
  //     const result = await sendQuoteRequest({
  //       selectedProduct,
  //       quantity,
  //       unit,
  //       frequency,
  //     });

  //     if (result.success) {
  //       setMessage(result.message);
  //       setError('');
  //       onClose();

  //       setTimeout(() => {
  //         setSendRequestModalVisible(true);
  //       }, 500);
  //     } else {
  //       setMessage('');
  //       setError(result.message);
  //     }
  //   } catch (error) {
  //     console.error('Error in handleSendRequest:', error);
  //     setMessage('');
  //     setError('Error sending quote request. Please try again.');
  //   }
  // };

  const handleSendRequest = async () => {
    if (!selectedProduct) return;

    try {
      const result = await sendQuoteRequest({
        selectedProduct,
        quantity,
        unit,
        frequency,
      });

      if (result.success) {
        setMessage(result.message);
        setError('');
        onClose();

        setTimeout(() => {
          setSendRequestModalVisible(true); 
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

  if (!isVisible || !selectedProduct) return null;

  return (
    <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
      <Modal
        isVisible={isVisible}
        animationIn="bounceInUp"
        animationOut="bounceOutDown"
        animationInTiming={900}
        animationOutTiming={500}
        backdropOpacity={0.5}
        backdropColor="rgba(0, 0, 0, 0.2)"
        onBackdropPress={onClose}
        onBackButtonPress={onClose}
        // swipeDirection="down"
        // onSwipeComplete={onClose}
        style={{justifyContent: 'flex-end', margin: 0}}>
        <View
          style={{
            backgroundColor: 'white',
            padding: 22,
            justifyContent: 'center',
            alignItems: 'center',
            borderRadius: 4,
            borderColor: 'rgba(0, 0, 0, 0.2)',
            height: 650,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            top: 45,
          }}>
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
              height: 95,
              width: '120%',
              backgroundColor: 'white',
              position: 'absolute',
              top: 50,
            }}>
            <View
              style={{
                height: 40,
                width: '85%',
                backgroundColor: 'white',
                alignSelf: 'center',
                flexDirection: 'row',
              }}>
              {/* Cross Button */}
              <TouchableOpacity
                onPress={onClose}
                style={{position: 'absolute', right: 0}}>
                <Image source={require('../assets/cross.png')} />
              </TouchableOpacity>

              <Text
                style={{
                  fontSize: 22,
                  color: '#111827',
                  position: 'absolute',
                  top: 5,
                  fontWeight: '900',
                }}>
                Get Quote
              </Text>
            </View>

            <View
              style={{
                height: 45,
                width: '85%',
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text
                style={{
                  fontWeight: '400',
                  fontSize: 14,
                  color: '#272728',
                  lineHeight: 19.6,
                }}>
                Request a quote from the supplier by providing your estimated
                consumption.
              </Text>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              height: 160,
              backgroundColor: 'white',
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
              {/* <GetQuoteProps
                onChangeQuantity={(value: any) => setQuantity(value)}
                onChangeUnit={(value: any) => setUnit(value)}
                onChangeFrequency={(value: any) => setFrequency(value)}
                onSendRequest={handleSendRequest}
                selectedProduct={selectedProduct}
              /> */}

              {/* <GetQuote_WheelPicker
                //totalConsumption={totalConsumption}
                onSendRequest={handleSendRequest}
                selectedProduct={selectedProduct}
              /> */}

{selectedProduct?.moq === 'Cartons' || selectedProduct?.moq === 'Unit' ? (
    <GetQuoteProps
    onChangeQuantity={(value: any) => setQuantity(value)}
    onChangeUnit={(value: any) => setUnit(value)}
    onChangeFrequency={(value: any) => setFrequency(value)}
    onSendRequest={handleSendRequest}
    selectedProduct={selectedProduct}
  />
) : selectedProduct?.measure_type === 'Variable' ? (
  <GetQuote_WheelPicker
                //totalConsumption={totalConsumption}
                onSendRequest={handleSendRequest}
                selectedProduct={selectedProduct}
              />
) : null}

            </View>

            <View
              style={{
                width: '100%',
                height: 50,
                backgroundColor: 'white',
                position: 'absolute',
                bottom: 150,
              }}>
              <View
                style={{
                  width: '85%',
                  height: 25,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  right: 30,
                }}>
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: '400',
                    color: '#272728',
                    position: 'absolute',
                    top: 30,
                  }}>
                  Estimated Consumption
                </Text>
              </View>
            </View>

            <View
              style={{
                width: '120%',
                height: 45,
                borderWidth: 1,
                borderColor: '#BEBEBE',
                top: 38,
                alignSelf: 'center',
              }}
            />
          </View>

          {/* hii */}
          <View
            style={{
              width: 380,
              height: 170,
              alignSelf: 'center',
              backgroundColor: 'white',
              // borderBottomColor: '#EBE9E9',
              borderColor: '#EBE9E9',
              // borderBottomWidth: 1,
              borderWidth: 1,
              bottom: 60,
              flexDirection: 'column',
            }}>
            <View
              style={{
                width: '100%',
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
                  marginLeft: 30,
                }}>
                <Image
                  style={{
                    width: 45,
                    height: 45,
                    borderRadius: 40,
                    resizeMode: 'center',
                  }}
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
              width: '100%',
              height: 100,
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 300,
              alignSelf: 'center',
              flexDirection: 'row',
              // borderTopColor: '#EBE9E9',
              // borderTopWidth: 1,
              borderBottomColor: '#EBE9E9',
              borderBottomWidth: 1,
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
                Product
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

              <View
                style={{
                  width: 68,
                  height: 24,
                  borderRadius: 3,
                  borderWidth: 1,
                  borderColor: '#EBE9E9',
                  position: 'absolute',
                  bottom: 10,
                  left: 10,
                  flexDirection: 'row',
                }}>
                <Image
                  style={{width: 12, height: 12, alignSelf: 'center', left: 5}}
                  source={require('../assets/Box1.png')}
                />

                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: '#757575',
                    textAlign: 'center',
                    left: 10,
                    top: 1,
                  }}>
                  3 bags
                </Text>
              </View>

              <View
                style={{
                  width: 119,
                  height: 24,
                  borderRadius: 3,
                  borderWidth: 1,
                  borderColor: '#EBE9E9',
                  bottom: 10,
                  position: 'absolute',
                  right: 30,
                  flexDirection: 'row',
                }}>
                <Image
                  style={{width: 12, height: 12, marginTop: 3, marginLeft: 5}}
                  source={require('../assets/Vect.png')}
                />

                <Text
                  style={{
                    fontSize: 12,
                    color: '#757575',
                    marginLeft: 10,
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

        <View
          style={{
            width: '150%',
            height: 45,
            borderWidth: 1,
            borderColor: '#BEBEBE',
            top: 130,
          }}
        />

        {/* send Request button */}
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

        {/* <Text>{selectedItem ? selectedItem.name : 'No item selected'}</Text> */}
        {/* <Button title="Close" onPress={onClose} /> */}
      </Modal>
    </View>
  );
};

export default GetQuoteModal;

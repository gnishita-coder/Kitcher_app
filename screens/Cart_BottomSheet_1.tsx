import React, {useEffect, useState} from 'react';
import {BottomSheet} from '@rneui/themed';
import {StyleSheet, View, Image, TouchableOpacity, Text} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {Picker, DatePicker} from 'react-native-wheel-pick';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const Cart_BottomSheet_1 = ({
  isVisible,
  setIsVisible,
  setDisplayedAddress,
  setAddressSelected,
}: any) => {
  const [selectedValue, setSelectedValue] = useState('');

  const [loading, setLoading] = useState(true);

  const [selectedAddress, setSelectedAddress] = useState<any>(null);

  const [pickerItems, setPickerItems] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);

  const handleContinue = () => {
    if (selectedValue) {
      setDisplayedAddress(selectedValue);
      setAddressSelected(true);
      setIsVisible(false);
      console.log('Selected address:', selectedValue);
      //  console.log('Selected address ID:', selected.id);
    }
  };

  const staticPickerItems = [
    'ABC, Japan Earth Quick, Los Angeles, 845230',
    'Pizzeria 8452, 100 meadow city, Birgu, VLT-8451',
    'Pizzeria 10, Saint Albert Road, Valletta, 778678',
    'Pizzeria 20, Straight Street, Sliema, 900807',
  ].map(item => item.trim());

  // useEffect(() => {
  //   const fetchDeliveryDetails = async () => {
  //     try {
  //       const token = await AsyncStorage.getItem('userToken');
  //       const user_id = await AsyncStorage.getItem('client_id');
  //       const device_id = (await AsyncStorage.getItem('device_id')) || '123456';

  //       if (!token || !user_id) {
  //         console.error('No token or user ID available');
  //         return;
  //       }

  //       const response = await axios.post(
  //         'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_user_delivery_details',
  //         {
  //           user_id: user_id,
  //           auth_token: token,
  //           device_id: device_id,
  //         },
  //       );

  //       if (response.data && response.data.status_code === 200) {
  //         const addresses = response.data.addresses || [];
  //         const formattedAddresses = addresses.map((address: any) => {
  //           return `${address.street_address}, ${address.city}, ${address.pincode}`;
  //         });
  //         setPickerItems([...staticPickerItems, ...formattedAddresses]);
  //       } else {
  //         setPickerItems(staticPickerItems);
  //       }
  //     } catch (error) {
  //       console.error('Error fetching delivery details:', error);
  //       setPickerItems(staticPickerItems);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchDeliveryDetails();
  // }, []);

  useEffect(() => {
    const fetchDeliveryDetails = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        const user_id = await AsyncStorage.getItem('client_id');
        const device_id = (await AsyncStorage.getItem('device_id')) || '123456';
  
        if (!token || !user_id) {
          console.error('No token or user ID available');
          return;
        }
  
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_user_delivery_details',
          {
            user_id: user_id,
            auth_token: token,
            device_id: device_id,
          },
        );
  
        if (response.data && response.data.status_code === 200) {
          const addresses = response.data.data || [];
          const formattedAddresses = addresses.map((address : any) => {
            return {
              id: address.id, 
              display: `${address.street_address}, ${address.city}, ${address.pincode}`,
            };
          });
          setPickerItems([...staticPickerItems, ...formattedAddresses]);
        } else {
          setPickerItems(staticPickerItems);
        }
      } catch (error) {
        console.error('Error fetching delivery details:', error);
        setPickerItems(staticPickerItems );
      } finally {
        setLoading(false);
      }
    };
  
    fetchDeliveryDetails();
  }, []);
  
  


  const handleAddressChange = (itemValue: any) => {
    setSelectedAddressId(itemValue);
    // fetchDeliveryDays(itemValue);
  };

  return (
    <SafeAreaProvider>
      <BottomSheet modalProps={{}} isVisible={isVisible}>
        <View
          style={{
            backgroundColor: 'white',
            width: '100%',
            height: 535,
            alignItems: 'center',
            borderRadius: 20,
          }}>
          <View style={{width: '85%', height: 25, backgroundColor: 'white'}}>
            <Image
              style={{alignSelf: 'center', top: 15}}
              source={require('../assets/cart/Home.png')}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 200,
              backgroundColor: 'white',
              top: 20,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {loading ? (
              <Text>Loading...</Text>
            ) : (
              <Picker
                style={{
                  height: 214,
                  width: '100%',
                  backgroundColor: 'white',
                  top: 160,

                  fontSize: 16,

                  // left: 20,
                }}
                isShowSelectBackground={false}
                selectedValue={selectedValue}
                pickerData={pickerItems}
                // onValueChange={(value : any) => setSelectedValue(value)}
                onValueChange={(value: any) => {
                  setSelectedValue(value);
                  setSelectedAddress(value);
                }}
                selectLineSize={6}
                isShowSelectLine={false}
                selectLineColor="black"
                textSize={16}
                selectTextColor="black"
              />
            )}

            <View
              style={{
                width: '100%',
                height: 45,
                borderColor: '#BEBEBE',
                borderTopWidth: 1.5,
                borderBottomWidth: 1,
                top: 29,
              }}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 140,
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 0,
            }}>
            <TouchableOpacity
              onPress={handleContinue}
              style={{
                width: '85%',
                height: 48,
                borderRadius: 10,
                borderWidth: 1.5,
                borderColor: '#297948',
                alignSelf: 'center',
                marginTop: 6,
              }}>
              <Text
                style={{
                  color: '#297948',
                  fontSize: 15,
                  fontWeight: '700',
                  top: 10,
                  textAlign: 'center',
                }}>
                Continue
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                width: '85%',
                height: 48,
                borderRadius: 10,
                borderWidth: 1.5,
                borderColor: '#297948',
                alignSelf: 'center',
                marginTop: 10,
              }}>
              <Text
                style={{
                  color: '#297948',
                  fontSize: 15,
                  fontWeight: '700',
                  top: 10,
                  textAlign: 'center',
                }}>
                Add Delivery Address
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              width: '100%',
              height: 115,
              backgroundColor: 'white',
              bottom: 187,
            }}>
            <View
              style={{
                width: '90%',
                height: 40,
                backgroundColor: 'white',
                alignSelf: 'center',
                flexDirection: 'row',
              }}>
              <Text style={{fontSize: 27, fontWeight: '700', color: '#111827'}}>
                Delivery Address
              </Text>

              <TouchableOpacity
                style={{position: 'absolute', right: 0}}
                onPress={() => setIsVisible(false)}>
                <Image
                  style={{width: 40, height: 40}}
                  source={require('../assets/cross.png')}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                width: '90%',
                height: 64,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text
                style={{
                  fontSize: 14,
                  fontWeight: '400',
                  color: '#272728',
                  lineHeight: 21.3,
                }}>
                Delivery dates depend on supplier availability {'\n'}and may
                change, but you'll be promptly notified{'\n'}of any updates
              </Text>
            </View>
          </View>
        </View>
      </BottomSheet>
    </SafeAreaProvider>
  );
};


const styles = StyleSheet.create({
  content: {
    backgroundColor: 'white',
    padding: 16,
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
  label: {
    fontSize: 18,
    marginVertical: 10,
  },
});

export default Cart_BottomSheet_1;

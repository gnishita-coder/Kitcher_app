import React, {useEffect, useState} from 'react';

import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Text,
  TextInput,
  Platform,
} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {fetchDataFromAPI} from '../ApiService';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import {color} from '@rneui/base';
import { BottomSheet } from '@rneui/themed';  
import { Picker } from 'react-native-wheel-pick'; 

const Cart_BottomSheet_2 = ({
  isVisible,
  setIsVisible,
  selectedAddressId,
  supplier_id,
  setSelectedDate,
}: any) => {
  const [text, setText] = useState('');
  // const [selectedDate, setSelectedDate] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedValue, setSelectedValue] = useState('');
  //const [pickerItems, setPickerItems] = useState<{id: string; address: string}[]>([]);
  const [deliverySlots, setDeliverySlots] = useState<any>(null);
  const [pickerItems, setPickerItems] = useState<string[]>([]);
  

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  const handleContinue = async () => {
    if (selectedValue) {
      setSelectedDate(selectedValue);
      setIsVisible(false);
      console.log('Selected delivery date:', selectedValue);
      return;
    }

    setLoading(true);
    setError(null);

    if (!supplier_id) {
      setError('Supplier ID is not provided.');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('userToken');
      const user_id = await AsyncStorage.getItem('client_id');
      const device_id = (await AsyncStorage.getItem('device_id')) || '123456';

      if (!token || !user_id) {
        setError('Authentication token or user ID missing.');
        return;
      }

      const requestBody = {
        user_id,
        auth_token: token,
        device_id,
        supplier_id: supplier_id || '887',
        location_id: selectedAddressId || '471',
      };

      console.log('API Request Body:', JSON.stringify(requestBody, null, 2));

      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_request_slot',
        requestBody,
      );

      console.log('Full API Response:', response.data);
      console.log(BottomSheet, Picker);

      if (response.data && response.data.status_code === 200) {
        const deliveryDays = response.data.data.delivery_days || [];
        const deliveryDates = getNextDeliveryDates(deliveryDays);

        setPickerItems(deliveryDates);
        setSelectedValue(deliveryDates[0] || '');

        setSelectedValue(deliveryDates[0]);
        setSelectedDate(deliveryDates[0]);

        setIsVisible(true);
      } else {
        setError('Failed to fetch delivery slots.');
      }
    } catch (error) {
      console.error('Error fetching delivery slots:', error);
      setError('Error fetching delivery slots. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isVisible) {
      handleContinue();
    }
  }, [isVisible]);

  const handlePickerValueChange = (value: string) => {
    setSelectedValue(value);
    setSelectedDate(value);
  };

  const getNextDeliveryDates = (deliveryDays: any) => {
    const today = new Date();
    const deliveryDates = [];

    const getOrdinal = day => {
      const suffixes = [
        'th',
        'st',
        'nd',
        'rd',
        'th',
        'th',
        'th',
        'th',
        'th',
        'th',
      ];
      return (
        day +
        (suffixes[day % 100 > 10 && day % 100 < 14 ? 0 : day % 10] || 'th')
      );
    };

    deliveryDays.forEach(day => {
      const dayIndex = [
        'sunday',
        'monday',
        'tuesday',
        'wednesday',
        'thursday',
        'friday',
        'saturday',
      ].indexOf(day.toLowerCase());

      for (let week = 0; week < 4; week++) {
        const currentDate = new Date(today);
        currentDate.setDate(
          today.getDate() + week * 7 + ((dayIndex + 7 - today.getDay()) % 7),
        );

        if (currentDate.getMonth() === 9 || currentDate.getMonth() === 10) {
          const formattedDate = `${
            day.charAt(0).toUpperCase() + day.slice(1)
          } ${getOrdinal(currentDate.getDate())} ${currentDate.toLocaleString(
            'default',
            {month: 'short'},
          )}, ${currentDate.getFullYear()}`;
          deliveryDates.push(formattedDate);
        }
      }
    });

    return deliveryDates;
  };

  return (
    <SafeAreaProvider>
      <BottomSheet modalProps={{}} isVisible={isVisible}>
        <View
          style={{
            backgroundColor: 'white',
            width: '100%',
            height: 465,
            alignItems: 'center',
            borderRadius: 20,
          }}>
          <View style={{width: '85%', height: 25, backgroundColor: 'white'}}>
            <Image
              style={{alignSelf: 'center', top: 10}}
              source={require('../assets/cart/Home.png')}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 120,
              backgroundColor: 'white',
              top: 20,
            }}>
            <View
              style={{
                width: '90%',
                height: 40,
                backgroundColor: 'white',
                alignSelf: 'center',
                flexDirection: 'row',
              }}>
              <Text style={{fontSize: 26, fontWeight: '700', color: '#111827'}}>
                Delivery Date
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
                height: 68,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '400',
                  color: '#272728',
                  lineHeight: 22,
                }}>
                Delivery dates depend on supplier availability {'\n'}and may
                change, but you'll be promptly notified {'\n'}of any updates
              </Text>
            </View>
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
            <Picker
              style={{
                height: 197,
                width: '100%',
                backgroundColor: 'white',
                top: 30,
                color: 'black',

                fontSize: 16,
              }}
              onValueChange={handlePickerValueChange}
              //  onValueChange={(value: any) => setSelectedValue(value)}
              isShowSelectBackground={false}
              selectedValue={selectedValue}
              pickerData={pickerItems}
              selectLineSize={6}
              isShowSelectLine={false}
              selectLineColor="black"
              textSize={16}
              selectTextColor="black">
              {pickerItems.map((item, index) => (
                <Picker.Item key={index} label={item} value={item} />
              ))}
            </Picker>

            <View
              style={{
                width: '100%',
                height: 45,
                borderColor: '#BEBEBE',
                borderTopWidth: 1.5,
                borderBottomWidth: 1,
                bottom: 92,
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
              onPress={handleContinue}
              style={{
                width: '85%',
                height: 48,
                borderRadius: 10,
                borderColor: '#176C37',
                borderWidth: 1.3,
                alignSelf: 'center',
                top: 8,
              }}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: '700',
                  color: '#297948',
                  textAlign: 'center',
                  top: 10,
                }}>
                Continue
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </BottomSheet>
    </SafeAreaProvider>
  );
};

export default Cart_BottomSheet_2;

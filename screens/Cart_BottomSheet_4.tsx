import React, {useState} from 'react';
import {BottomSheet} from '@rneui/themed';
import {StyleSheet, View, Image, TouchableOpacity, Text} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

import {Picker, DatePicker} from 'react-native-wheel-pick';

const Cart_BottomSheet_4 = ({isVisible, setIsVisible, icon}: any) => {
  const [selectedValue, setSelectedValue] = useState('Sunday');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const pickerItems = ['Cash on Delivery', '1-Week', '2-Week'];
  return (
    <SafeAreaProvider>
      <BottomSheet modalProps={{}} isVisible={isVisible}>
        <View
          style={{
            backgroundColor: 'white',
            width: '100%',
            height: 360,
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
            <Picker
              style={{
                height: 200,
                width: '100%',
                backgroundColor: 'white',
                top: 90,
              }}
              selectedValue={selectedValue}
              pickerData={pickerItems}
              onValueChange={value => setSelectedValue(value)}
              selectLineSize={6}
              isShowSelectLine={false}
              selectLineColor="black"
              textSize={18}
              // itemSpace={20}
              selectTextColor="black"
              isShowSelectBackground={false}
              
            />

            <View
              style={{
                width: '100%',
                height: 45,
                borderColor: '#BEBEBE',
                borderTopWidth: 1.5,
                borderBottomWidth: 1.5,
                bottom: 34,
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
              style={{
                width: '85%',
                height: 48,
                borderRadius: 10,
                borderWidth: 1.5,
                borderColor: '#297948',
                alignSelf: 'center',
                marginTop: 8,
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
          </View>

          <View
            style={{
              width: '100%',
              height: 135,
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
                Payment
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
                height: 80,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text
                numberOfLines={2}
                style={{
                  fontSize: 16,
                  fontWeight: '400',
                  color: '#272728',
                  lineHeight: 22,
                }}>
                Payment options are set by the supplier. Confirm payment
                directly with the supplier.
              </Text>

              <Text
                style={{
                  color: '#297948',
                  fontSize: 16,
                  fontWeight: '700',
                  position: 'absolute',
                  bottom: 0,
                }}>
                In-app payment coming soon.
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

export default Cart_BottomSheet_4;

import React from 'react';
import {View, Text} from 'react-native';
import {Image} from 'react-native-elements';

const OrderProgress = () => {
  return (
    <View
      style={{
        width: '94%',
        height: 309,
        backgroundColor: '#fff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {width: 1, height: 2},
        shadowOpacity: 0.25,

        elevation: 10,
        alignSelf: 'center',
        marginTop: 10,
      }}>
      <View style={{height: 25, backgroundColor: 'white', top: 20}}>
        <Text
          style={{
            fontSize: 20,
            color: '#474747',
            fontWeight: '600',
            lineHeight: 25.2,
            position: 'absolute',
            left: 20,
        
          }}>
          Order Progress
        </Text>
      </View>

      <View
        style={{
          width: 192,
          height: 174,
          backgroundColor: 'white',
          position: 'absolute',
          top: 60,
          left: 30,
        }}>
        <View
          style={{
            width: 24,
            height: 157,
            backgroundColor: 'white',
            position: 'absolute',
            top: 8,
          }}>
          <Image
            style={{width: 24, height: 24}}
            source={require('../assets/orders/Component.png')}
          />
          <View
            style={{
              width: 8,
              height: 40,
              borderWidth: 1,
              backgroundColor: '#474747',
              alignSelf: 'center',
              borderColor: '#474747',
            }}
          />
          <Image
            style={{width: 24, height: 24, marginTop: 0}}
            source={require('../assets/orders/Component.png')}
          />
          <View
            style={{
              width: 8,
              height: 40,
              borderWidth: 1,
              backgroundColor: '#474747',
              alignSelf: 'center',
              borderColor: '#474747',
            }}
          />
          <Image
            style={{width: 24, height: 24, marginTop: 0}}
            source={require('../assets/orders/Component.png')}
          />
        </View>

        <View
          style={{
            width: 135,
            height: 157,
            backgroundColor: 'white',
            top: 8,
            left: 26.44,
            flexDirection: 'column',
          }}>
          <View
            style={{
              height: 40,
              width: 122,
              backgroundColor: 'white',
              alignSelf: 'flex-end',
              right: 10,
            }}>
            <Text
              style={{
                fontSize: 14,
                color: '#474747',
                fontWeight: '500',
                lineHeight: 19.6,
              }}>
              Order Requested
            </Text>

            <Text
              style={{
                fontSize: 10,
                color: '#747474',
                fontWeight: '400',
                lineHeight: 15,
                top: 5,
              }}>
              21st Sept, 2021 l 15:02
            </Text>
          </View>

          <View
            style={{
              height: 37,
              width: 140,
              backgroundColor: 'white',
              alignSelf: 'flex-end',
              top: 20,
              left: 10,
            }}>
            <Text
              style={{fontSize: 14, color: '#474747', fontWeight: '500'}}
              numberOfLines={1}>
              Supplier Confirmation
            </Text>

            <Text
              style={{
                fontSize: 10,
                color: '#747474',
                fontWeight: '400',
                lineHeight: 15,
                top: 5,
              }}>
              21st Sept, 2021 l 15:02
            </Text>
          </View>

          <View
            style={{
              height: 40,
              width: 122,
              backgroundColor: 'white',
              alignSelf: 'flex-end',
              top: 40,
              right: 10,
            }}>
            <Text
              style={{
                fontSize: 14,
                color: '#474747',
                fontWeight: '500',
                lineHeight: 19.6,
              }}>
              Order Delivered
            </Text>

            <Text
              style={{
                fontSize: 10,
                color: '#747474',
                fontWeight: '400',
                lineHeight: 15,
                top: 2,
              }}>
              21st Sept, 2021 l 15:02
            </Text>
          </View>
        </View>
      </View>

      <View style={{height: 40, backgroundColor: 'white', top: 225}}>
        <View
          style={{
            width: 140,
            height: 20,
            backgroundColor: 'white',
            position: 'absolute',
            top: 10,
            left: 30,
            flexDirection: 'row',
          }}>
          <Text
            style={{
              fontSize: 15,
              color: '#424242',
              lineHeight: 16.8,
              fontWeight: '500',
            }}>
            See Activity Log
          </Text>

          <View
            style={{
              width: 20,
              height: 20,
              borderRadius: 50,
              backgroundColor: '#DA5466',
              borderColor: '#DA5466',
              position: 'absolute',
              left:130,
            }}>
            <Text style={{fontSize: 15, textAlign: 'center', color: 'white', fontWeight:'700', bottom:2}}>
              6
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
export default OrderProgress;

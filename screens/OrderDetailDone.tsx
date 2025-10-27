import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import OrderProgress from '../props/OrderProgress';
import OrderLink from '../props/OrderLink';
import OrderReturnReceive from '../props/OrderReturnReceive';
import {TouchEventType} from 'react-native-gesture-handler/lib/typescript/TouchEventType';
import { useNavigation } from '@react-navigation/native';

const OrderDetailDone = () => {
  const navigation = useNavigation();
  return (
    <View style={styles.mainBody}>
    
      <View style={{height:20, backgroundColor:'white',}}/>
        <View
          style={{
            width: '100%',
            height: 82,
            backgroundColor: 'white',
           
          }}>
          <Image
            style={{position: 'absolute', top: 10, left: 10}}
            source={require('../assets/orders/ca.png')}
          />
          <Text
            style={{
              position: 'absolute',
              top: 10,
              left: 80,
              fontSize: 16,
              color: '#212121',
              fontWeight: '800',
              lineHeight: 22.4,
            }}>
            Carmelo Abela Marketing
          </Text>

          <View style={{flexDirection: 'column'}}>
            <View
              style={{
                borderWidth: 1,
                width: 80,
                height: 32,
                borderRadius: 8,
                borderColor: '#E5E7EB',
                position: 'absolute',
                top: 40,
                left: 80,
              }}>
              <Text
                style={{
                  textAlign: 'center',
                  position: 'absolute',
                  top: 4,
                  left: 5,
                  color: '#4B5563',
                }}>
                CA12345
              </Text>
            </View>

            <View
              style={{
                borderWidth: 1,
                width: 80,
                height: 32,
                borderRadius: 8,
                borderColor: 'white',
                position: 'absolute',
                top: 40,
                left: 160,
              }}>
              <View
                style={{
                  borderWidth: 1,
                  width: 6,
                  height: 6,
                  borderRadius: 8,
                  backgroundColor: '#10B981',
                  borderColor: '#10B981',
                  position: 'absolute',
                  top: 12,
                  left: 20,
                }}
              />
              <Text
                style={{
                  fontSize: 13,
                  color: '#4B5563',
                  fontWeight: '500',
                  lineHeight: 20,
                  position: 'absolute',
                  top: 4,
                  right: 10,
                }}>
                Done
              </Text>
            </View>
          </View>

          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              style={{position: 'absolute', right: 15, top: 25}}
              source={require('../assets/orders/big.png')}
            />
          </TouchableOpacity>
        </View>

        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{flexGrow: 1, }}>

        <View
          style={{
            width: '100%',
            height: '42%',
            backgroundColor: 'white',
            marginTop: 3,
          }}>
          <OrderProgress />

          <OrderLink />
        </View>

        <View style={{borderRadius: 20, marginTop:40}}>
          <OrderReturnReceive />
        </View>

        <View style={{height: 40, backgroundColor: 'white', marginTop: 4}}>
          <View
            style={{
              width:'86%',
              height: 22,
              backgroundColor: 'white',
              alignSelf: 'center',
              top: 10,
              flexDirection: 'row',
            }}>
            <Text
              style={{
                fontSize: 16,
                color: '#272728',
                fontWeight: '400',
                lineHeight: 22.4,
                
              }}>
              Subtotal (VAT included)
            </Text>

            <Text
              style={{
                fontSize: 16,
                color: '#272728',
                lineHeight: 22.4,
                fontWeight: '400',
                position: 'absolute',
                right: 0,
              }}>
              €14,045
            </Text>
          </View>
        </View>

        <View style={{height:80, backgroundColor: 'white', top: 0}}>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              width: 340,
              height: 48,
              borderColor: '#297948',
              borderRadius: 10,
              borderWidth: 1,
              alignSelf: 'center',
              top: 10,
              backgroundColor: '#e9f1ec',
            }}>
            <Text
              style={{
                fontSize: 14,
                color: '#297948',
                textAlign: 'center',
                top: 11,
                fontWeight: '600',
              }}>
              Repeat Order
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',
    // backgroundColor: 'white',
    alignContent: 'center',
  },
});
export default OrderDetailDone;

import React, {useEffect, useRef, useState} from 'react';
import {View, Text, TouchableOpacity, Image, ScrollView} from 'react-native';
import Cart_BottomSheet from './Cart_BottomSheet';
import {useRoute} from '@react-navigation/native';
import {useNavigation} from '@react-navigation/native';
import {ActivityIndicator} from 'react-native-paper';

const Cart_Detail1 = () => {
  const route = useRoute();
  const {supplier_id, supplier_name, supplier_profile_image} = route.params;
  const [validationPassed, setValidationPassed] = useState(false);
  const bottomSheetRef = useRef<any>(null);
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);

  // const handleOrderNow = () => {
  //   bottomSheetRef.current?.validateSelections();
  //   if (validationPassed) {
  //     console.log('Order placed successfully!');
  //     navigation.navigate('Orders');
  //   } else {
  //     console.log('Please make the necessary selections.');
  //   }
  // };


  const handleOrderNow = () => {
    const isValid = bottomSheetRef.current?.validateSelections();
    if (isValid) {
      console.log('Order placed successfully!');
      navigation.navigate('Orders');
    } else {
      console.log('Please make the necessary selections.');
    }
  };
  

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#FAF9F6',
        }}>
        <ActivityIndicator size="large" color="#297948" />
      </View>
    );
  }

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FAF9F6',
      }}>
      <View
        style={{
          flex: 1,
          width: '100%',
          height: 103,
          backgroundColor: 'white',
          position: 'absolute',
          top: 0,

          shadowColor: '#D3D3D3',
          shadowOffset: {width: 1, height: 1},
          shadowOpacity: 0.4,
          shadowRadius: 2,
          elevation: 5,
          overflow: 'hidden',
          paddingBottom: 5,
        }}>
        <View
          style={{
            width: '100%',
            height: 50,
            backgroundColor: 'white',
            position: 'absolute',
            bottom: 20,
            flexDirection: 'row',
            alignSelf: 'center',
          }}>
          <TouchableOpacity
            style={{backgroundColor: 'white'}}
            onPress={() => navigation.navigate('Cart2')}>
            <Image
              style={{width: 50, height: 50, left: 10, bottom: 0}}
              source={require('../assets/back.png')}
            />
          </TouchableOpacity>

          <Image
            style={{
              width: 45,
              height: 45,
              position: 'absolute',
              top: 4,
              left: 55,
              borderRadius: 40,
              padding: 10,
              alignSelf: 'center',
            }}
            // source={require('../assets/orders/ca.png')}
            source={{uri: supplier_profile_image}}
          />

          <Text
            style={{
              letterSpacing: 1,
              color: '#424242',
              fontSize: 18,
              fontWeight: '700',
              alignSelf: 'center',
              marginLeft: 75,
            }}>
            {/* Carmelo Abela Cart */}
            {supplier_name}
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: 66,
          backgroundColor: 'white',
          position: 'absolute',
          bottom: 0,
        }}>
        <TouchableOpacity
          onPress={handleOrderNow}
          style={{
            width: '85%',
            height: 45,
            borderRadius: 10,
            borderColor: '#176C37',
            borderWidth: 1.5,
            alignSelf: 'center',
            top: 9,
          }}>
          <Text
            style={{
              fontSize: 16,
              color: '#297948',
              fontWeight: '800',
              textAlign: 'center',
              top: 10,
            }}>
            Order Now
          </Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
          width: '100%',
          height: 35,
          backgroundColor: 'white',
          position: 'absolute',
          bottom: 70,
        }}>
        <View
          style={{
            width: '88%',
            height: 22,
            backgroundColor: 'white',
            alignSelf: 'center',
            position: 'absolute',
            bottom: 0,
            flexDirection: 'row',
          }}>
          <Text style={{fontSize: 18, color: '#272728', fontWeight: '400'}}>
            Subtotal (VAT included)
          </Text>

          <Text
            style={{
              fontSize: 18,
              color: '#272728',
              fontWeight: '400',
              position: 'absolute',
              right: 0,
            }}>
            €14,045
          </Text>
        </View>
      </View>

      <View
        style={{width: '100%', height: 600, alignSelf: 'center', bottom: 0}}>
        <Cart_BottomSheet
          ref={bottomSheetRef}
          supplier_id={supplier_id}
          setValidationPassed={setValidationPassed}
        />
      </View>
    </View>
  );
};
export default Cart_Detail1;

import React, { useEffect, useState } from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {Image} from 'react-native-elements';
import Cart_Flatlist from '../props/Cart_Flatlist';
import { ActivityIndicator } from 'react-native-paper';

const Cart2 = ({navigation}: any) => {

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const fetchData = async () => {
      await new Promise(resolve => setTimeout(resolve, 2000)); 
           setLoading(false); 
    };
    fetchData();
  }, []);


  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        flexDirection: 'column',
      }}>
      <View
        style={{
          flex: 1,
          width: '100%',
          height: 93,
          backgroundColor: 'white',
          position: 'absolute',
          top: 0,
        }}>
        <View
          style={{
            width: '100%',
            height: 50,
            backgroundColor: 'white',
            position: 'absolute',
            bottom: 0,
            flexDirection: 'row',
            borderBottomWidth: 1,
            borderBottomColor: 'lightgray',
          }}>
          <TouchableOpacity onPress={() => navigation.navigate('Home')}>
            <Image
              style={{width: 50, height: 50, left: 10}}
              source={require('../assets/back.png')}
            />
          </TouchableOpacity>

          <Text
            style={{
              letterSpacing: 2,
              color: '#424242',
              fontSize: 18,
              fontWeight: '700',
              alignSelf: 'center',
              marginLeft: 100,
            }}>
            CART
          </Text>

          <TouchableOpacity style={{position: 'absolute', right: 70}}>
            <Image
              style={{width: 40, height: 40, alignSelf: 'center'}}
              source={require('../assets/notify.png')}
            />
          </TouchableOpacity>

          <TouchableOpacity style={{position: 'absolute', right: 20, top: 5}}>
            <Image
              style={{width: 35, height: 35, alignSelf: 'center'}}
              source={require('../assets/cart/Cart.png')}
            />
          </TouchableOpacity>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: 610,
          position: 'absolute',
          alignSelf: 'center',
          top: 100,
        }}>
        {/* <Cart_Flatlist /> */}
        {loading ? (
          <View style={{ position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            justifyContent:'center', alignItems:"center"}}>
          <ActivityIndicator size="small" color="#0000ff"  />
          </View>
        ) : (
          <Cart_Flatlist /> 
        )}
      </View>
    </View>
  );
};
export default Cart2;

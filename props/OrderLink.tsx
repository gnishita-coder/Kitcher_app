import React from 'react';
import {View, Text} from 'react-native';
import {Image} from 'react-native-elements';

const OrderLink = () => {
  return (
    <View
      style={{
        width: '96%',
        height: 300,
        backgroundColor: '#fff',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: {width: 1, height: 2},
        shadowOpacity: 0.25,

        elevation: 10,
        alignSelf: 'center',
        marginTop: 10,
        marginLeft: 8,
      }}>
      <View
        style={{
          height: 60,
          borderBottomColor: '#ECECEC',
          borderBottomWidth: 1,
        }}>
        <View
          style={{
            width:'90%',
            height: 60,
            backgroundColor: 'white',
            alignSelf: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
            
            borderBottomWidth: 1,
            borderBottomColor: '#ECECEC',
          }}>
          <View style={{position: 'absolute', top: 15}}>
            <Image
              style={{width: 30, height: 30}}
              source={require('../assets/orders/location.png')}
            />
          </View>

          <View
            style={{
              width:'90%',
              height: 25,
              position: 'absolute',
              top: 18,
              left: 40,
              
            }}>
            <Text style={{fontSize: 15, color: 'gray', fontWeight:'600'}}>
              Pizzeria 10, Straight Street, Sliema
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          height: 60,
          borderBottomColor: '#ECECEC',
          borderBottomWidth: 1,
        }}>
        <View
          style={{
            width:'90%',
            height: 60,
            backgroundColor: 'white',
            alignSelf: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
            borderBottomColor: '#ECECEC',
            borderBottomWidth: 1,
          }}>
          <View style={{position: 'absolute', top: 15}}>
            <Image
              style={{width: 30, height: 30}}
              source={require('../assets/orders/Action.png')}
            />
          </View>

          <View
            style={{
               width:'90%',
              height: 25,
              position: 'absolute',
              top: 18,
              left: 40,
              
            }}>
            <Text style={{fontSize: 15, color: 'gray', fontWeight:'600'}}>
              Friday 22nd Sep 2024
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          height: 60,
          borderBottomColor: '#ECECEC',
          borderBottomWidth: 1,
        }}>
        <View
          style={{

            borderBottomColor: '#ECECEC',
            borderBottomWidth: 1,
            width:'90%',
            height: 60,
            backgroundColor: 'white',
            alignSelf: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
          }}>
          <View style={{position: 'absolute', top: 15}}>
            <Image
              style={{width: 30, height: 30}}
              source={require('../assets/orders/person.png')}
            />
          </View>

          <View
            style={{
               width:'90%',
              height: 25,
              position: 'absolute',
              top: 18,
              left: 40,
            }}>
            <Text style={{fontSize: 15, color: 'gray', fontWeight: '600'}}>
              John Borg, Rob Green, James Smith...
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          height: 60,
          borderBottomColor: '#ECECEC',
          borderBottomWidth: 1,
        }}>
        <View
          style={{
            width:'90%',
            height: 60,
            backgroundColor: 'white',
            alignSelf: 'center',
            justifyContent: 'space-between',
            flexDirection: 'row',
            borderBottomColor: '#ECECEC',
            borderBottomWidth: 1,
          }}>
          <View style={{position: 'absolute', top: 16}}>
            <Image
              style={{width: 25, height: 25}}
              source={require('../assets/orders/credit.png')}
            />
          </View>

          <View
            style={{
              width: 196,
              height: 25,
              position: 'absolute',
              top: 15,
              left: 40,
            }}>
            <Text style={{fontSize: 15, color: 'gray', fontWeight: '600'}}>
              Cash on Delivery
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
         width:'90%',
          height: 60,
          backgroundColor: 'white',
          alignSelf: 'center',
          justifyContent: 'space-between',
          flexDirection: 'row',
        }}>
        <View style={{position: 'absolute', top: 17}}>
          <Image
            style={{width: 25, height: 25}}
            source={require('../assets/orders/Vector.png')}
          />
        </View>

        <View
          style={{
            width:'90%',
            height: 25,
            position: 'absolute',
            top: 16,
            left: 40,
            flexDirection:'row'
          }}>
          <Text style={{fontSize: 15, color: 'gray', fontWeight: '600'}}>
            Message 
          </Text>
          <Text style={{fontSize: 15, color: 'gray', fontWeight: '400', left:5}}>
             (Optional)
          </Text>

        </View>
      </View>
    </View>
  );
};
export default OrderLink;

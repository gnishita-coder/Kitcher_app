import React, {useState} from 'react';
import {BottomSheet} from '@rneui/themed';
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Text,
  TextInput,
} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';

const Cart_BottomSheet_5 = ({isVisible, setIsVisible}: any) => {
  const [text, setText] = useState('');

  return (
    <SafeAreaProvider>
      <BottomSheet modalProps={{}} isVisible={isVisible}>
        <View
          style={{
            backgroundColor: 'white',
            width: '100%',
            height: 310,
            alignItems: 'center',
            borderRadius:20
          }}>
          <View 
          style={{width: '85%', height: 25, backgroundColor: 'white'}}>
            <Image
              style={{alignSelf: 'center', top: 10}}
              source={require('../assets/cart/Home.png')}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 95,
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
                Message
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
                height: 48,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: '400',
                  color: '#272728',
                  lineHeight: 23,
                }}>
                Directly communicate with the supplier {'\n'}regarding your
                order.
              </Text>
            </View>
          </View>

          <View
            style={{
              width: '100%',
              height: 64,
              backgroundColor: 'white',
              top: 35,
            }}>
            <View
              style={{
                width: '90%',
                height: 40,
                backgroundColor: 'white',
                alignSelf: 'center',
                top: 7,
              }}>
              <View style={{padding: 0}}>
                <TextInput
                  style={{
                    
                    backgroundColor:'white',
                    height: 40,
                    borderBottomWidth: 2,
                    borderBottomColor: '#BEBEBE',
                    fontSize: 18,
                    color: 'black',
                    bottom: 8,
                    fontWeight: '400',
                    paddingLeft: -10,
                  }}
                  placeholder="Write a note"
                  onChangeText={newText => setText(newText)}
                  defaultValue={text}
                />
                <Text style={{padding: 10, fontSize: 42, color: 'black'}}>
                  {text
                    .split(' ')
                    .map(word => word && '')
                    .join(' ')}
                </Text>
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
            <View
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
            </View>
          </View>
        </View>
      </BottomSheet>
    </SafeAreaProvider>
  );
};

export default Cart_BottomSheet_5;

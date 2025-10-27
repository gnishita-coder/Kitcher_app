import React from 'react';
import {View, Text, Image, FlatList, StyleSheet, TouchableOpacity, Dimensions} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {Grayscale} from 'react-native-color-matrix-image-filters';

const { width, height } = Dimensions.get('window');
const windowWidth = Dimensions.get('window').width;
const windowHeight = Dimensions.get('window').height;

const DATA = [
  {
    id: '1',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    image2: require('../assets/quotesImage/material.png'),
    kg: '4.1 kg per unit',
    decline: '',
    accept: '',
    addToCart: '',
    button: '',
    oos: '',
    pending: 'Pending'
  },
  {
    id: '2',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    price: 'Price',
    unit: '€5.00 per unit ',
    unit2: '(€21.00/kg)',
    kg: '',
    decline: 'Decline',
    accept: 'Accept',
    addToCart: '',
    button: '',
    oos: '',
    pending: ''
  },
  {
    id: '3',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    price: 'Price',
    unit: '€5.00 per unit ',
    unit2: '(€21.00/kg)',
    kg: '',
    decline: '',
    accept: '',
    addToCart: 'Add To Cart',
    button: '',
    oos: '',
    pending: ''
  },
  {
    id: '4',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    price: 'Subtotal',
    unit: '€5.00 x 1,000 units | €500.00',
    unit2: '',
    kg: '',
    decline: '',
    accept: '',
    addToCart: '',
    button: '1,000 Ctns',
    oos: '',
    pending: ''
  },
  {
    id: '5',
    image: require('../assets/quotesImage/effect.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    price: 'Price',
    unit: '',
    unit2: '(€21.00/kg)',
    unit3: '€5.00 per unit',
    kg: '',
    decline: '',
    accept: '',
    addToCart: '',
    button: '',
    oos: 'OOS',
    pending: ''
  },
];

const QuotesTabProps = () => {

  const insets = useSafeAreaInsets();

  const renderItem = ({item}: any) => {
    return (
      <View style={{ flex: 1,  
        justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'white',
    

     
        }}>

          
      
        <View
          style={{
            width:'95%', 
            height:120,
            backgroundColor: 'white',
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.20,
            shadowRadius: 2,
            elevation: 5,
            marginVertical: 5,
          }}>
          <Image
            style={{
              width: '80%', 
              aspectRatio: 1, 
              resizeMode: 'contain',
              marginTop:15
            }}
            source={item.image}
          />

          <Text
            style={{
              position: 'absolute',
              top: 8,
              left: 90,
              fontSize: 14,
              color: '#757575',
              fontWeight:'400'
            }}>
            {item.name}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: '#212121',
              position: 'absolute',
              top: 35,
              left: 90,
              fontWeight:'700'
            }}>
            {item.headline}
          </Text>
          {item.kg != '' && (
            <View
              style={{
                width: 120,
                height: 20,
                borderRadius: 4,
                borderColor: '#EEEEEE',
                borderWidth: 1,
                position: 'absolute',
                top: 80,
                left: 90,
              }}>
              <Text
                style={{
                  fontSize: 12,
                  color: '#757575',
                  position: 'absolute',
                  right: 5,
                  fontWeight:'400'
                }}>
                {item.kg}
              </Text>
              <Image
                style={{position: 'absolute', top: 4, left: 4, width:12, height:12}}
                source={item.image2}
              />
            {item.pending != '' && (
                <TouchableOpacity
                style={{
                  width:67,
                  height: 41,
                  borderRadius: 10,
                  backgroundColor: '#DA5466',
                  position: 'absolute',
                  bottom: 45,
                  marginLeft:200,
                  borderColor: '#B93547',
                  borderWidth: 1,
                }}>
                <Image
                  style={{
                    width: 16.79,
                    height: 12,
                    position: 'absolute',
                    top: 8,
                    left: 25,
                  }}
                  source={require('../assets/quotesImage/tag.png')}
                />
                <Text
                  style={{
                    fontSize: 8,
                    color: '#FFFFFF',
                    position: 'absolute',
                    bottom: 10,
                    left: 20,
                  }}>
                  {item.pending}
                </Text>
              </TouchableOpacity>
            )}
            </View>
          )}
          <Text
            style={{
              fontSize: 14,
              color: '#757575',
              position: 'absolute',
              bottom: 30,
              left: 90,
              fontWeight:'400'
            }}>
            {item.price}
          </Text>

          <Text
            style={{
              fontSize: 14,
              color: '#3B8D5A',
              position: 'absolute',
              bottom:10,
              left: 90,
            }}>
            {item.unit}
          </Text>

          <Text
            style={{fontSize: 14, position: 'absolute', bottom: 8, left: 185}}>
            {item.unit2}
          </Text>
          {item.decline != '' && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 10,
                right: 60,
                height: 40,
                width: 40,
                borderRadius: 11,
                borderWidth: 1,
                borderColor: '#DA5466',
              }}>
              <Image
                style={{position: 'absolute', top: 6, left: 9}}
                source={require('../assets/quotesImage/cross.png')}
              />
              <Text
                style={{
                  fontSize: 8,
                  color: '#DA5466',
                  position: 'absolute',
                  bottom: 8,
                  left: 6,
                }}>
                Decline
              </Text>
            </TouchableOpacity>
          )}
          {item.accept != '' && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 10,
                right: 15,
                borderRadius: 11,
                borderWidth: 1,
                borderColor: '#297948',
                width: 40,
                height: 40,
              }}>
              <Image
                style={{position: 'absolute', top: 6, left: 11}}
                source={require('../assets/quotesImage/right.png')}
              />
              <Text
                style={{
                  fontSize: 8,
                  color: '#297948',
                  position: 'absolute',
                  bottom: 8,
                  left: 6,
                }}>
                Accept
              </Text>
            </TouchableOpacity>
          )}
          {item.addToCart != '' && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 10,
                right: 15,
                borderRadius: 11,
                width: 67,
                height: 41,
                borderWidth: 1,
                borderColor: '#297948',
                backgroundColor: '#E9F1EC',
              }}>
              <Image
                style={{position: 'absolute', top: 8, left: 25}}
                source={require('../assets/quotesImage/shoppingCart.png')}
              />
              <Text
                style={{
                  fontSize: 10,
                  color: '#297948',
                  position: 'absolute',
                  bottom: 7,
                 alignSelf:'center'

                }}>
                Add to Cart
              </Text>
            </TouchableOpacity>
          )}
          {item.button != '' && (
            <TouchableOpacity
              style={{
                position: 'absolute',
                borderRadius: 11,
                borderWidth: 1,
                width: 67,
                height: 41,
                backgroundColor: '#3B8D5A',
                borderColor: '#3B8D5A',
                top: 10,
                right: 15,
              }}>
              <Text
                style={{
                  fontSize: 12,
                  color: '#EAF2ED',
                  textAlign: 'center',
                  top: 12,
                  
                }}>
                {item.button}
              </Text>
            </TouchableOpacity>
          )}
          {item.oos != '' && (
            <TouchableOpacity
              style={{
                borderWidth: 1,
                borderRadius: 11,
                width: 67,
                height: 41,
                borderColor: '#424242',
                position: 'absolute',
                top: 10,
                right: 15,
              }}>
              <Image
                style={{position: 'absolute', top: 8, left: 22}}
                source={require('../assets/quotesImage/cancle.png')}
              />
              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  textAlign: 'center',
                  top: 20,
                }}>
                OOS
              </Text>
              
             
            </TouchableOpacity>
            
          )}
          {item.unit3 != '' && (
            <Text style={{fontSize:14, color:'#757575', position:'absolute', bottom:10, left:90}}>{item.unit3}</Text>
          )}
       
        </View>
      </View>
    );
  };

  return (
    <FlatList
      data={DATA}
      renderItem={renderItem}
      keyExtractor={item => item.id}
    />
  );
};

export default QuotesTabProps;

import React from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {Grayscale} from 'react-native-color-matrix-image-filters';

const {width, height} = Dimensions.get('window');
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
  },
  {
    id: '2',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    image2: require('../assets/quotesImage/material.png'),
    kg: '4.1 kg per unit',
  },
  {
    id: '3',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    image2: require('../assets/quotesImage/material.png'),
    kg: '4.1 kg per unit',
  },
  {
    id: '4',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    image2: require('../assets/quotesImage/material.png'),
    kg: '4.1 kg per unit',
  },
  {
    id: '5',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    image2: require('../assets/quotesImage/material.png'),
    kg: '4.1 kg per unit',
  },
  {
    id: '6',
    image: require('../assets/quotesImage/mutti.png'),
    name: 'Mutti',
    headline: 'Polpa di san marziano del\nmodena due torri',
    image2: require('../assets/quotesImage/material.png'),
    kg: '4.1 kg per unit',
  },
];

const SupplierAllProductProps = () => {
  const insets = useSafeAreaInsets();

  const renderItem = ({item}: any) => {
    return (
      <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
        <View
          style={{
            width: '95%',
            height: 120,
            backgroundColor: 'white',
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 2},
            shadowOpacity: 0.2,
            shadowRadius: 2,
            elevation: 5,
            marginVertical: 5,
          }}>
          <Image
            style={{
              width: '80%',
              aspectRatio: 1,
              resizeMode: 'contain',
              marginTop: 15,
            }}
            source={item.image}
          />

          <Text
            style={{
              position: 'absolute',
              top: 15,
              left: 90,
              fontSize: 14,
              color: '#757575',
              fontWeight: '400',
            }}>
            {item.name}
          </Text>
          <Text
            style={{
              fontSize: 12,
              color: '#212121',
              position: 'absolute',
              top: 40,
              left: 90,
              fontWeight: '700',
            }}>
            {item.headline}
          </Text>
        
            <View
              style={{
                width: 120,
                height: 25,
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
                  right: 10,
                  fontWeight: '400',
                  textAlign:"center"
                }}>
                {item.kg}
              </Text>
              <Image
                style={{
                  position: 'absolute',
                  top: 4,
                  left: 4,
                  width: 12,
                  height: 12,
                }}
                source={item.image2}
              />
            </View>
      

          <TouchableOpacity
            // onPress={() => toggleModal(item)}
            style={{
              width: 67,
              height: 41,
              borderRadius: 8,
              borderColor: '#DA5466',
              borderWidth: 1,
              position: 'absolute',
              right: 15,
              top: 15,
              backgroundColor: '#FBEDEF',
            }}>
            <Text
              style={{
                fontSize: 8,
                color: '#DA5466',
                position: 'absolute',
                top: 20,
                fontWeight: '400',
                textAlign: 'center',
                left: 12,
              }}>
              Get Quote
            </Text>
            <Image
              style={{
                width: 15,
                height: 15,
                position: 'absolute',
                top: 5,
                alignSelf: 'center',
              }}
              source={require('../assets/tag1.png')}
            />
          </TouchableOpacity>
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

export default SupplierAllProductProps;

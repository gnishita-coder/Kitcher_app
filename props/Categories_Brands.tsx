import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  StyleSheet,
} from 'react-native';
import {Divider} from 'react-native-paper';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import Cart from '../screens/Cart';

import Modal from 'react-native-modalbox';
import {useNavigation} from '@react-navigation/native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {Grayscale} from 'react-native-color-matrix-image-filters';

const {width, height} = Dimensions.get('window');

const DATA2 = [
  {
    id: '1',
   
    name: 'Mutti',
   
    image: require('../assets/muti.png'),
   
  },
  {
    id: '2',
    name: 'Mutti',
   
    image: require('../assets/muti.png'),
  },
  {
    id: '3',
    name: 'Mutti',
   
    image: require('../assets/muti.png'),
  },
  {
    id: '4',
    name: 'Mutti',
   
    image: require('../assets/muti.png'),
  },
];

const Categories_Brands = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const navigation = useNavigation();

  const renderItem = ({item}: any) => {
    return (
        <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',
          marginRight: -290,
          marginLeft: 40,
          width: 380,
          // right: 20,
          left: -35,
        }}>
        <View style={{width, height: 185.59}}>
          
             
            <View>
              <TouchableOpacity
            
         
         
            style={{
              backgroundColor: 'white',
              width: 112.22,
              height: 161.59,
              bottom: 10,
              marginLeft: 1,
              marginTop: 15,
              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 1,
            }}>
            <View
              style={{
                borderRadius: 70,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 20,
                elevation: 5,
                width: 90.73,
                height: 90.73,
                backgroundColor: 'white',
                left: 0,
              }}>
              <Image
                style={{
                  width: 80,
                  height: 80,
                  top: 6,
                  left: 5,
                  borderRadius: 70,
                }}
                source={item.image}
              />
              
                  <Text
                  style={{
                    fontSize: 14,
                    color: '#424242',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 108,

                    fontWeight: '400',
                    left: 12,
                    textAlign: 'center',
                    marginLeft: 13,
                  }}>
                  {item.name} 
                </Text>
                </View>
                </TouchableOpacity>
            </View>
            

           

         

            </View>
          {/* </TouchableOpacity> */}
        {/* </View> */}
      </View>
    );
  };

  return (
    <FlatList
      horizontal
      data={DATA2}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({});
export default Categories_Brands;

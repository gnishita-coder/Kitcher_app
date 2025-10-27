
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios, {AxiosResponse} from 'axios';

const {width, height} = Dimensions.get('window');

const storeToken = async (token: string) => {
  try {
    await AsyncStorage.setItem('auth_token', token);
  } catch (error) {
    console.error('Failed to save token:', error);
  }
};


const SuppliersProps = ({suppliers}: any) => {
  const navigation = useNavigation();
 // const [suppliers, setSuppliers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);



 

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
          top:10
        }}>
        <View style={{width, height: 185.59}}>
       
            <View>
              <TouchableOpacity
             onPress={() => navigation.navigate('SupplierDetail')}
         
         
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
                source={{uri: item.profile_image}}
              />
              
                  <Text
                  style={{
                    fontSize: 14,
                    color: '#686868',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 115,

                    fontWeight: '700',
                    left: -2,
                    textAlign: 'center',
                    marginLeft: 13,
                  }}>
                  {item.first_name} {item.last_name}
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

   data={suppliers}
   renderItem={renderItem}
   keyExtractor={item => item.user_id.toString()}
   showsHorizontalScrollIndicator={false}
    />
  );
};
export default SuppliersProps;

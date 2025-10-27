import axios from 'axios';
import React, {useEffect, useState} from 'react';
import {View, Text, FlatList, Image, TouchableOpacity} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';

const SearchDishProps = ({dishes}: any) => {
  const navigation = useNavigation();
 
// const [dishes, setDishes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);


 









  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',

          marginRight: -296,
          marginLeft: 10,
          width: 375,
          right: 25,
          left: -20,
          top:5
        }}>
        {/* 1 */}
       
          <View>
            <TouchableOpacity
              onPress={() => navigation.navigate('Dish1')}
              style={{
                backgroundColor: 'white',
                width: 80,
                height: 84.5,

                marginLeft: 15,
                marginTop: 15,
                borderRadius: 8,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 10,
                elevation: 5,

                padding: 10,
                margin: 15,
              }}>
              <View
                style={{
                  borderRadius: 70,
                  shadowColor: '#000',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 20,
                  elevation: 8,
                  width: 50,
                  height: 50,
                  backgroundColor: 'white',
                  left: 5,
                  bottom: 3,
                }}>
                <Image
                  style={{width: 35, height: 35, top: 6, left: 8}}
                  source={{uri: item.dish_image}}
                />
                <Text
                  style={{
                    fontSize: 10,
                    color: '#686868',
                    position: 'absolute',
                    lineHeight: 15,
                    top: 55,
                    width: 67.2,
                    fontWeight: 'bold',
                    textAlign: 'center',
                    left: -7,
                    
                  }}>
                  {item.dish_name}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
     


    



      </View>
    );
  };
  return (
    <FlatList
      horizontal
      data={dishes}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
      showsHorizontalScrollIndicator={false}
    />
  );
};
export default SearchDishProps;

import axios from 'axios';
import React, {useEffect, useState} from 'react';
import {View, Text, FlatList} from 'react-native';
import {Image} from 'react-native-elements';
import {TouchableOpacity} from 'react-native-gesture-handler';
import {Divider} from 'react-native-paper';
import {useNavigation} from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const storeToken = async (token: string) => {
  try {
    await AsyncStorage.setItem('userToken', token);
  } catch (error) {
    console.error('Failed to save token:', error);
  }
};


const storeCategories = async (categories: any[]) => {
  try {
    await AsyncStorage.setItem('categories', JSON.stringify(categories));
  } catch (error) {
    console.error('Failed to save categories:', error);
  }
};


const CategoriesProps = ({categories}: any) => {
  if (!categories) {
    return <Text>No categories available</Text>;
  }
  const navigation = useNavigation();
 // const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);




  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',

          marginRight: -295,
          marginLeft: 10,
          width: 375,
          right: 20,
          left: -20,
          top: 10,
        }}>
        {/* Cheese */}
      
          <View
            style={{
              backgroundColor: 'white',
              width: 80,
              height: 100,
              bottom: 10,

              borderRadius: 8,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 10,
              elevation: 5,

              padding: 10,
              margin: 15,
            }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('CategoriesList')}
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
                left: 4,
              }}>
              <Image
                style={{
                  width: 40,
                  height: 40,
                  top: 5,
                  left: 5,
                  borderRadius: 70,
                  resizeMode: 'cover',
                }}
                source={{uri: item.category_image}}
              />

              <Text
                numberOfLines={1}
                style={{
                  fontSize: 10,
                  color: '#424242',
                  position: 'absolute',
                  lineHeight: 15,
                  top: 55,

                  fontWeight: 'bold',

                  textAlign: 'center',
                  marginLeft: 8,
                }}>
                {item.category_name}
              </Text>
            </TouchableOpacity>
          </View>
       


       

       

     

     
      </View>
    );
  };
  return (
    <FlatList
      horizontal
      data={categories}
      renderItem={renderItem}
      keyExtractor={item => item.id.toString()}
      showsHorizontalScrollIndicator={false}
    />
  );
};
export default CategoriesProps;

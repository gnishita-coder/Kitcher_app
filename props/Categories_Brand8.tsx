import axios from 'axios';
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const {width, height} = Dimensions.get('window');

const Categories_Brand8 = () => {
  const navigation = useNavigation();
  const [brands, setBrands] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedBrands = await AsyncStorage.getItem('brands20');
        if (storedBrands) {
          console.log('Stored brands found:', storedBrands);
          setBrands(JSON.parse(storedBrands));
        } else {
          const token = await AsyncStorage.getItem('userToken');
          if (token) {
            console.log('Token found:', token);
            const response = await axios.post(
              'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_category',
              {
                user_id: '679',
                auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiZGQ1ZWFkYzNhZjkwYzAwZTRlOTJhMzIyNjIxYjVlMzAwYjMxMjY5NjNhZDhhM2U0MDExNzhhNTRhODc4Y2RmOTZkNjcxY2YyZGNiNzYzMzciLCJpYXQiOjE3MTgwOTc3OTUuNTI5MzUsIm5iZiI6MTcxODA5Nzc5NS41MjkzNTMsImV4cCI6MTc0OTYzMzc5NS41MjMxMDUsInN1YiI6IjY3OSIsInNjb3BlcyI6W119.OUoKg_XLqeEYzjjL1IqmJW7yRo04NyoT_drZR_L6dZea7KWdNUr5WZufmkgGNvjbEfGjmqDiZ3-RxL0ARyC4MfEFpgWl0BiAPBWJF3GGXwlwEmRZe3SNNzSiJkbPKiILYx0pIY5SzsxetDMpa537blfeJ8QGRVaBGtwOtWz8uJjJiqwwEWBmqlpc3rOmZ0dB24PSBVpNxyy_GBfsQgMS9qtOmZ2Gk0H5j7GpcLR7a6sf1RQPXHtu9RKCeFyVEs9lY5g3cod-dqvuowEW7CyMigBCJcnZpssWgO8kvcG6JUTlL6UPQYShlSmfahUfOIY_wniiwE_Hcf-nZ_hnWCvsJmJgJYLH6c30a2YCLWvZvUBgzaRMSoO9qLHFkYcJGWBHHydes-mWi90pPSonJDjJDta1opS72D84EbNy_pFk0Z5KHDT66HsJtwusUuz-W9e5J91fY83VVhV5mFAo5tM5pLjB2E9METmnYpe4se7XTmVAtKIa_NwjPAqkLUAZG7e-vIGZgvmCjhUKqnMEnT252nzzDZ7firar9qsZnl4T5U9FhVjv1Ez7efkPG62M2G4FZIXub-gfE6Tg0yqfOxtL3NEOD1mzDfs2jx8HbdEPAJMwiBV8RBvk3pHk04AVO0qqG7FQ0SAD8UWaZ1xvMz_AKckgCxs8Iku9osd_datAems',
                device_id: '123456',
                category_id: '20',
              },
            );
            console.log('API response:', response.data);
            if (
              response.data &&
              response.data.data &&
              response.data.data.length > 0 &&
              response.data.data[0].brands
            ) {
              console.log('Brands data:', response.data.data[0].brands);
              setBrands(response.data.data[0].brands);

              await AsyncStorage.setItem(
                'brands20',
                JSON.stringify(response.data.data[0].brands),
              );
            } else {
              console.error('Invalid response format:', response.data);
            }
          } else {
            console.log('Token not found');
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);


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
          {item.id === 20 && (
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
                  shadowColor: '#B3B3B3',
                  shadowOffset: {width: 1, height: 2},
                  shadowOpacity: 0.25,
                  shadowRadius: 10,
                  elevation: 10,

                  padding: 10,
                  margin: 1,
                }}>
                <View
                  style={{
                    borderRadius: 70,
                    shadowColor: '#B3B3B3',
                    shadowOffset: {width: 1, height: 2},
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 10,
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
                      resizeMode:'contain'
                    }}
                    source={{ uri: item.brand_image }}
                  />

                  <Text
                  numberOfLines={1}
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      position: 'absolute',
                      lineHeight: 15,
                      top: 110,

                      fontWeight: '700',
                      left: 2,
                      textAlign: 'center',
                    }}>
                    {item.brand_name}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          )}









        </View>
        {/* </TouchableOpacity> */}
        {/* </View> */}
      </View>
    );
  };

  return (
    <FlatList
    horizontal
    data={brands}
    renderItem={renderItem}
    showsHorizontalScrollIndicator={false}
    keyExtractor={(item: any) => (item.id ? item.id.toString() : '')}
  />
  );
};
export default Categories_Brand8;

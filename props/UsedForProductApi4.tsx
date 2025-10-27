import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UsedForProductApi4 = () => {
  const [suggestedDishes, setSuggestedDishes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const storedData = await AsyncStorage.getItem('suggestedDishes1568'); // Changed AsyncStorage key
        if (storedData) {
          setSuggestedDishes(JSON.parse(storedData));
        } else {
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/product_more_details',
            {
              user_id: '679',
              auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiZDdmYmZiZWMxMjFkYjAwNjRmYWM0Y2Q1Mjg1ODc3MWJiNTY2MWRlMDkyODU2ZGViNWNkYjMxNDFjNTRlYzc4NDQ0MzUxN2QwOGQ3ZDE2NWIiLCJpYXQiOjE3MTY4MDc0MjIuMzU4NDkyLCJuYmYiOjE3MTY4MDc0MjIuMzU4NDk1LCJleHAiOjE3NDgzNDM0MjIuMzU0MDEzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.ndg1JPpseLgcDjuVGeGbYvOALXrIDh-CM8KK_aPk4onelSomNBojXCXjhZbJ01hU7-WjXkTCn6Nne9lSnc1md6EV-qsulurTXR1Dv-ZB_5-sMYgkXrUJflVMraDCUZ9P2E5NY2E0b-u416lqza-WCYGV9qtvrbNusKEyzXxXjH1KWPth26xs5s1yuPm6tdAOb5zNZHpLjpyeiCJlKDOtoLcsq_m4IhgmSshoO9rseHXRggQT-oD9E4F1faoQlZcJQBUdggF-dFHgdxR5l1UZ6kDaP9k-5jzP4LWctViFPitL5Sb0cXBBhohZ6JxNET9OkeLaMVEnXu5ojBYu5fvHnZLgpfl4IbBfg99pZ6hbJLvrHoYZBvvFlQK-VnPT0BN_KyW6gESInCaUwDHkgKa6LUSAPy2BS9sVwkWiU79wcNl6L6FwCookCJbrtefscpas6pZ90_L6GOEdDDQXeVj6v3iNHgI6PMoCCroeiikL4dFPwKQ_y0Eqm_nC64DXfrN_VRSiVPlaoNou8jsnuUs11dKUlVel-5BQMAqyJRIIfvRh8IWabRaQ5DkD_QHUi_Wr6YPb3NhuYXf4helG90neXVH9nsEjxp5pGU8SGLMp0l6L2xc5qpJt85w6G9aWoWmosU5pJuP0jILuuXcvQxNSDZrrN04fhjLaDmSZoB8E24w',
              device_id: '123456',
              product_id: '1568', 
            }
          );

          console.log('Response Data:', response.data);

          if (
            response.data &&
            response.data.message === 'Success' &&
            response.data.data &&
            response.data.data.suggested_dishes
          ) {
            setSuggestedDishes(response.data.data.suggested_dishes);
            await AsyncStorage.setItem(
              'suggestedDishes1568', // Changed AsyncStorage key
              JSON.stringify(response.data.data.suggested_dishes)
            );
          } else {
            console.error('Invalid response format');
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const renderSuggestedDish = ({item}: any) => (
    <View style={{flex: 1, alignItems: 'center', }}>
    
      <View
      style={{
        flex: 1,
        justifyContent: 'space-around',
        
        alignContent: 'center',
        
         marginRight: -296, 
          marginLeft:10,
          width:375,
           right:25,
            left:-20,
           
            
      }}>
         <TouchableOpacity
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
              bottom:3
            }}>
            <Image
              style={{width: 35, height: 35, top: 6, left: 8}}
              source={{uri: item.dish_image}}
            />
            <Text
              style={{
                fontSize: 11,
                color: '#424242',
                position: 'absolute',
                lineHeight: 15,
                top: 55,
                width: 67.2,
                fontWeight: 'bold',
                textAlign:'center',
                left:-7
              }}>
              {item.dish_name}
            </Text>
          </View>
        </TouchableOpacity>

      </View>
    </View>
  );

  return (
    <View>
        <View style={{width: '93%', height: 40, bottom:5}}>
        <Text
          style={{
            fontSize: 19,
            color: '#000000',
            position: 'absolute',
            top: 4,
            left: 10,
            textAlign: 'center',
            fontWeight: '700',
          }}>
          Used For
        </Text>
      </View>
    <FlatList
    horizontal={true}
      data={suggestedDishes}
      renderItem={renderSuggestedDish}
      keyExtractor={(item: any) => (item.id ? item.id.toString() : '')}
    />
    </View>
  );
};

export default UsedForProductApi4;

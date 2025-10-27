import React, {useState, useEffect} from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UsedForProductApi = () => {
  const [suggestedDishes, setSuggestedDishes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
      
        const storedData = await AsyncStorage.getItem('suggestedDishes');
        if (storedData) {
     
          setSuggestedDishes(JSON.parse(storedData));
        } else {
          
          const response = await axios.post(
            'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/product_more_details',
            {
              user_id: '679',
              auth_token:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNjRlYTNjNTk4Y2FlMTE3OWYwNGIzYWVjYmMzNDE1NzQ0ZmY4NTVlMDdkZDRkMDRlZDAxMjA0YWU4MTYwNzI0MTlkYzA1NDY2NGMyNTQwZDgiLCJpYXQiOjE3MTY4MDI5NDcuNjg0NjI1LCJuYmYiOjE3MTY4MDI5NDcuNjg0NjI4LCJleHAiOjE3NDgzMzg5NDcuNjc5MDY0LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.rG4_BuOPVCXC1rNVbFsskB9y5dbTzbkHhDE2diDG_mxNzzK5PMLx-vO8KZLNfEAajLfJ7TW6JO8ujBBNl9gQ4RzW8xepRL7uvCbkb5VGyfMpntuMT_DN6yDMQkKjf4RKuVuOVFEo6-XPWsbjFk1xzs74D_boHLg-YIdMgmQzoDo3mZdSF92-GwcXVx56SQ0eYCToRZuQPkR_lO-PCcRBP-CTfgpVOogDbOuKEy0AIYdxUciIh77cwjCGJkv3iWUVd1S1gKbkIFltPFrSkS8SRXbNz2--GnVzTQWc1s2kJy9RRTA5MUBWzOHlYEEgfRFVr4jjO0FPxwcQzq0eto2pEyP1hS_9YI8oG3r7zaCcZmr8HKEo7Dq0fgCJvLwKB9VkML5TFzej27vzs1dRT4GiykLJcoQOYXRVPIfUstHyWZU0_t1a5OkaA4Y74fqqN7CBp2bxL2J8S7BoZwb0FWVtvhbtKVucGZ-pA9VinfAt55TaxQukxQY_Dr-431HSNZM430LyyGdVyAOWnSBwA965ryXsV-2_NGbhn22PsJuVHsSsIoxQKh-reTxTP5DU791M5LBWjARfwFv4vOZL6uNEs0V_0WJ7Pw-YA0bfmRXK6owS7JrwCJW_OSFnXhe_jJGAJt3FqM7m7d0NBmWhVobHf3EqO2MZx9esooBVyFA_Q-Q',
              device_id: '123456',
              product_id: '1573',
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
            // Store suggested dishes in AsyncStorage
            await AsyncStorage.setItem(
              'suggestedDishes',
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
      <View style={{width: '93%', height: 40, bottom:5}}>
        <Text
          style={{
            fontSize: 19,
            color: '#000000',
            position: 'absolute',
            top: 4,
            left: 20,
            textAlign: 'center',
            fontWeight: '700',
          }}>
          Used For
        </Text>
      </View>
      <View style={{width: '93%', height: 110}}>
        <TouchableOpacity
          style={{
            backgroundColor: 'white',
            width: 80,
            height: 84.5,

            marginLeft: 20,
            marginTop: 10,
            borderRadius: 8,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.1,
            shadowRadius: 5,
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
              elevation: 4,
              width: 50,
              height: 50,
              backgroundColor: 'white',
              alignSelf: 'center',
              bottom: 3,
            }}>
            <Image
              style={{
                width: 50,
                height: 50,
                alignSelf: 'center',
                borderRadius: 28,
              }}
              source={{uri: item.dish_image}}
            />
          </View>
          <Text
            style={{
              fontSize: 10,
              color: '#424242',

              lineHeight: 15,

              fontWeight: '400',
              textAlign: 'center',
            }}>
            {item.dish_name}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <FlatList
    horizontal={true}
      data={suggestedDishes}
      renderItem={renderSuggestedDish}
      keyExtractor={(item: any) => (item.id ? item.id.toString() : '')}
    />
  );
};

export default UsedForProductApi;

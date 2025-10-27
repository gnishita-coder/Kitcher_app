import React, { useEffect, useState } from "react";
import { View, Text, SafeAreaView , TouchableOpacity, Image} from "react-native";
import Dish_Tab1 from "../props/Dish_Tab1";
import Dish_Tab2 from "../props/Dish_Tab2";
import Dish_Tab3 from "../props/Dish_Tab3";
import Dish_Tab4 from "../props/Dish_Tab4";
import Dish_Tab5 from "../props/Dish_Tab5";
import Dish_Tab6 from "../props/Dish_Tab6";
import Dish_Tab7 from "../props/Dish_Tab7";
import Dish_Tab8 from "../props/Dish_Tab8";
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from "axios";

const Dish8 = ({navigation, route}: any) => {

  const [data, setSupplier] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const { fromHome } = route.params || { fromHome: true };

  useEffect(() => {
    const fetchDishData = async () => {
      try {
        setLoading(true);
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_dish',
          {
            dish_id: '8', 
            user_id: '679',
            auth_token: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiYjFkNDc2MjI4MDU2MzBmZjM3ZDNmNGZkN2JiYTQ5ZmM5NDVjMThiM2NmMDYxNDIzMmEyYjFiOWRkMDk5NjBhNTVkZjkzMzllMWY2MjIwMDkiLCJpYXQiOjE3MjI4NDA0NTMuMTc1MDMzLCJuYmYiOjE3MjI4NDA0NTMuMTc1MDM2LCJleHAiOjE3NTQzNzY0NTMuMTY4OTcsInN1YiI6IjY3OSIsInNjb3BlcyI6W119.sDxyORqQlEccQ9Ik51vRAAJGHh0aAiZqRSZO4aMYsCa1Vy787AX5VXDbZ5SlfEDRalijUIfRzvnAtSTrtJ1zg7dkXtiG-evkmIx2g3ro6WRyeMFCHzUjQO6rUYhY14CJqQeLHAYdisaZzAVUly62ZfDPp5XjD55MotCVvBKRpGGOHtFdZcTRBFEoFnbtirMKO9g_RzQ8tTJPx-faKLh8YHfF2mkW3hT9Q1Bcip2ABbPIxY4dQq-9NRFCZzFf3Uf40VNjBBCAvvCnq0QD-AeiZtKvHHHcuIQfFAXtmSnloQz-ftxNNVLvIVOw7LbIIe_pnqRBfcRN1SSR83SK6fQxcTJRUetZkT478kaQBKYi5PpDr3Mih1SA1sxGhkLPNrRCC3xeH93sweXhaQX61c8Ka1Zy2rslQCJoKPRb963X6lRN4rgV3Z6nXWhnqnrv3u5EC2IwhKlYZezckAVkiJuY9SQl2KqFjA80m7Tk5hYPUrUXKzxtdRtnsn5Jdb-zkIUDINsmChwx_uSWKXd-QvFZm9m5tddbFvhfWKywINQzWgMJ7tG1LhlJHQp1j22dz6EuETMI3MzYP1X7Grp2EKBTdSHSnESc4N_xxU4Lptx7coLz28u90zB60aNAdkaVrlUFC7wG65aISd8kJGusr717ksUyuHC2_3i-eODrlC647jw', 
            device_id: '123456',
          }
        );
        if (response.data && response.data.message === 'success') {
          const dishData = response.data.data;
          console.log('Received category data:', dishData); 
          setSupplier(dishData);
          await AsyncStorage.setItem('dishData', JSON.stringify(dishData));
          
      
          console.log('Navigating to Dish8'); 
          navigation.navigate('Dish8', { dish_id: '8' }); 
               } else {
          console.error('Invalid response format');
        }
      } catch (error : any) {
        console.error('Error fetching data:', error);
        setError(error);
      } finally {
        setLoading(false);
      }
    };

    fetchDishData();
  }, []);

  const handleBackPress = () => {
    if (fromHome) {
      navigation.navigate('Home');
    } else {
      navigation.navigate('Search');
    }
  };

    return(
      <SafeAreaView style={{flex: 1, backgroundColor:'#f9f9f9'}}>
      <View style={{ backgroundColor: 'white', height: 75, flexDirection: 'row', marginTop: 0 }}>
      <TouchableOpacity  onPress={handleBackPress}  
      style={{ position: 'absolute', top: 23, left: 20 }}>
        <Image style={{ width: 30, height: 30 }} source={require('../assets/quotesImage/backpress.png')} />
      </TouchableOpacity>

      <Text 
      style={{ fontSize: 18, color: '#424242',
       position: 'absolute', top: 25, left: 140, fontWeight: '700' }}>
      Platter
      </Text>

      <TouchableOpacity style={{ position: 'absolute', right: 70, top: 15 }}>
        <Image style={{ width: 40, height: 40 }} source={require('../assets/quotesImage/notification.png')} />
      </TouchableOpacity>

      <TouchableOpacity style={{ position: 'absolute', right: 20, top: 20 }}>
        <Image style={{ width: 38, height: 35.48 }} source={require('../assets/orders/Cart.png')} />
      </TouchableOpacity>
    </View>

      {/* <OrderTab /> */}
     <Dish_Tab8/>
    </SafeAreaView>
    )
}
export default Dish8
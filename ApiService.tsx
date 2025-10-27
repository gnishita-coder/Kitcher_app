import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const fetchDataFromAPI = async () => {
  try {
   
    const client_id = await AsyncStorage.getItem('client_id');
    const token = await AsyncStorage.getItem('userToken');
    const device_id = await AsyncStorage.getItem('device_id') || '123456';

   
    if (!client_id || !token || !device_id) {
      throw new Error('Client ID, token, or device ID is missing');
    }
 
   
    console.log('Client ID:', client_id);
    console.log('Token:', token);
    console.log('Device ID:', device_id);

    
    const response = await axios.post(
      'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_home_list',
      {
        client_id: client_id,
        auth_token: token,
        device_id: device_id,
      }
    );

  
  
    console.log('API Response Data:', response.data);
    console.log('Status Code:', response.status);


    return response.data;
  } catch (error: any) {

    console.error('Error in fetchDataFromAPI:', error);
    throw new Error(`Failed to fetch data: ${error.message}`);
  }
};

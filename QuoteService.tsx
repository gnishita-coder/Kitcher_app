import AsyncStorage from '@react-native-async-storage/async-storage';
import Axios from 'axios';

export const sendQuoteRequest = async ({
  selectedProduct,
  quantity ,
  unit,
  frequency ,
  measureInKg,
}: any) => {
  try {
    const client_id = await AsyncStorage.getItem('client_id');
    const token = await AsyncStorage.getItem('userToken');
    const device_id = (await AsyncStorage.getItem('device_id')) || '123456';

    console.log('Retrieved client_id:', client_id);
    console.log('Retrieved token:', token);

    if (!client_id || !token) {
      throw new Error('Client ID or token is missing');
    }

    const apiUrl =
      'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/quatations';
    const requestData = {
      user_id: client_id,
      auth_token: token,
      device_id: device_id,
      supplier_id: selectedProduct.supplier_id,
      product_id: selectedProduct.product_id,
      quantity: quantity,
      unit: unit,
      frequency: frequency,
      measure_type: selectedProduct.measure_type,
      approx_weight: measureInKg,
    };

    await AsyncStorage.setItem('quoteRequestData', JSON.stringify(requestData));
    console.log('Quote request data saved to AsyncStorage:', requestData);

    const response = await Axios.post(apiUrl, requestData);
    console.log('Quote request sent successfully:', response.data);
    return {success: true, message: response.data.message};
  } catch (error) {
    console.error('Error sending quote request:', error);
    return {
      success: false,
      message: 'Error sending quote request. Please try again.',
    };
  }
};

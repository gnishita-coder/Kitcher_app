import AsyncStorage from '@react-native-async-storage/async-storage';
import Axios from 'axios';

export const handleAddToCart = async (selectedProduct : any, quantity : any) => {
  try {
    // Retrieve necessary data from AsyncStorage
    const client_id = await AsyncStorage.getItem('client_id');
    const token = await AsyncStorage.getItem('userToken');
    const device_id = await AsyncStorage.getItem('device_id') || '123456';

    if (!client_id || !token || !device_id) {
      throw new Error('Client ID, token, or device ID is missing');
    }

    // Calculate total and VAT values
    const price = selectedProduct?.price || 0;
    const total = quantity * price;
    const vatRate = 0.2; // Assuming 20% VAT
    const vat_total = total * vatRate;

    // Prepare the cart data
    const cartData = {
      user_id: client_id,
      auth_token: token,
      device_id: device_id,
      supplier_id: selectedProduct?.supplier_id,
      product_id: selectedProduct?.product_id,
      quantity: quantity || 1,
      unit: 'Units',
      price: price,
      total: total,
      vat: vatRate,
      vat_total: vat_total,
    };

    // Save cart data to AsyncStorage (optional, for debugging or future use)
    await AsyncStorage.setItem('cartData', JSON.stringify(cartData));
    console.log('Cart data saved to AsyncStorage:', cartData);

    // Make the API request
    const response = await Axios.post(
      'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/temp_cart',
      cartData
    );

    if (response.status === 200) {
      console.log('Data saved successfully:', response.data);
      return { success: true, message: 'Data saved successfully' };
    } else {
      console.error('Unexpected response status:', response.status);
      return { success: false, message: 'Unexpected response status' };
    }
  } catch (error) {
    console.error('Error adding product to cart:', error);
    return { success: false, message: 'Error adding product to cart. Please try again.' };
  }
};

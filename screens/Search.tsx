import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Dimensions,
  FlatList,
  TouchableOpacity,
  Keyboard,
  KeyboardAvoidingView,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const screenWidth = Dimensions.get('window').width;
const searchBarWidth = screenWidth - 40;
const searchBarHeight = 60;

const Search = () => {
  const [searchText, setSearchText] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [loadingRecentSearches, setLoadingRecentSearches] = useState(false);
  const [recentSearches, setRecentSearches] = useState<any[]>([]);

  const navigation = useNavigation();

  useEffect(() => {
    loadRecentSearches();
  }, []);

  const loadRecentSearches = async () => {
    setLoadingRecentSearches(true);
    try {
      const authToken = await AsyncStorage.getItem('auth_token');
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_search_value',
        {
          client_id: '679',
          auth_token:
            'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
          device_id: '123456',
        },
      );
      setRecentSearches(response.data.data || []);
    } catch (error) {
      console.error('Error loading recent searches:', error);
    } finally {
      setLoadingRecentSearches(false);
    }
  };

  const saveRecentSearches = async (item: any) => {
    try {
      const authToken = await AsyncStorage.getItem('auth_token');
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/store_search_value',
        {
          client_id: '679',
          auth_token:
            'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
          device_id: '123456',
          model: item.model,
          model_id: item.model_id,
          search_value: searchText,
        },
      );

      if (response.data.status_code === 200) {
        setRecentSearches(prevSearches => {
          const updatedSearches = [...prevSearches, item];
          return [...new Set(updatedSearches.map(JSON.stringify))].map(
            JSON.parse,
          );
        });
      }
    } catch (error) {
      console.error('Error saving recent searches:', error);
    }
  };

  const handleChangeText = async (text: any) => {
    setSearchText(text);
    if (text.length >= 3) {
      try {
        const authToken = await AsyncStorage.getItem('auth_token');
        const response = await axios.post(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/fetch_search_result',
          {
            client_id: '679',
            auth_token:
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
            device_id: '123456',
            search_value: text,
          },
        );
        setFilteredData(response.data.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        setFilteredData([]);
      }
    } else {
      setFilteredData([]);
    }
  };

  const handleImageClick = (item: any) => {
    console.log('Item received:', item);
    if (item.brand_id === 388 || item.name === 'Bonduelle') {
      navigation.navigate('Brand3_D_388', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 363 || item.name === 'Bonduelle777') {
      navigation.navigate('Brand3_D_363', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 357 || item.name === 'Leaves gather') {
      navigation.navigate('Brand4_D_357', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 350 || item.name === 'Aj13') {
      navigation.navigate('Brand6_D_350', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 349 || item.name === 'Aj12') {
      navigation.navigate('Brand6_D_349', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 348 || item.name === 'Aj10') {
      navigation.navigate('Brand6_D_348', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 362 || item.name === 'Bonduelle1') {
      navigation.navigate('Brand7_D_362', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 346 || item.name === 'Kluth1') {
      navigation.navigate('Brand7_D_346', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 345 || item.name === 'InfinityLopa') {
      navigation.navigate('Brand7_D_345', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 344 || item.name === 'IndigloLopa') {
      navigation.navigate('Brand7_D_344', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 354 || item.name === 'TestBRand10') {
      navigation.navigate('Brand8_D_354', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 308 || item.name === 'Elty Food Ltd.') {
      navigation.navigate('Brand8_D_308', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.brand_id === 305 || item.name === 'Veggymalta') {
      navigation.navigate('Brand8_D_305', {brand_id: item.brand_id});
      saveRecentSearches(item);
    } else if (item.category_id === '65' || item.categoryname === 'Cheese') {
      console.log(
        'Navigating to CategoriesList:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (item.category_id === '44' || item.categoryname === 'Dairy') {
      console.log(
        'Navigating to CategoriesList2:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList2', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (item.category_id === '110' || item.categoryname === 'Bakery') {
      console.log(
        'Navigating to CategoriesList3:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList3', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (
      item.category_id === '119' ||
      item.categoryname === 'Fruit,Seeds & Nuts'
    ) {
      console.log(
        'Navigating to CategoriesList4:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList4', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (
      item.category_id === '12' ||
      item.categoryname === 'Tins & Pouches'
    ) {
      console.log(
        'Navigating to CategoriesList5:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList5', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (
      item.category_id === '114' ||
      item.categoryname === 'Beverages'
    ) {
      console.log(
        'Navigating to CategoriesList6:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList6', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (item.category_id === '20' || item.categoryname === 'Alcohol') {
      console.log(
        'Navigating to CategoriesList7:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList7', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (
      item.category_id === '133' ||
      item.categoryname === 'Condiments'
    ) {
      console.log(
        'Navigating to CategoriesList8:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList8', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (
      item.category_id === '123' ||
      item.categoryname === 'Ice-Cream'
    ) {
      console.log(
        'Navigating to CategoriesList9:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList9', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (
      item.category_id === '91' ||
      item.categoryname === 'Tomato Products'
    ) {
      console.log(
        'Navigating to CategoriesList10:',
        item.category_id,
        item.categoryname,
      );
      navigation.navigate('CategoriesList10', {category_id: item.category_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1573 || item.name === 'Mountain Cheese') {
      console.log('Navigating to ProductMoreDetail:', item.model_id, item.name);
      navigation.navigate('ProductMoreDetail', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1572 || item.name === 'Polpa di') {
      console.log(
        'Navigating to ProductMoreDetail2:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail2', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1571 || item.name === 'Product') {
      console.log(
        'Navigating to ProductMoreDetail3:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail3', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1568 || item.name === 'Mexican Hot pot') {
      console.log(
        'Navigating to ProductMoreDetail4:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail4', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1564 || item.name === 'Grump') {
      console.log(
        'Navigating to ProductMoreDetail5:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail5', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1565 || item.name === 'Rubby') {
      console.log(
        'Navigating to ProductMoreDetail6:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail6', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1566 || item.name === 'Wellfare') {
      console.log(
        'Navigating to ProductMoreDetail7:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail7', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1567 || item.name === 'Kubbi') {
      console.log(
        'Navigating to ProductMoreDetail8:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail8', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1563 || item.name === 'Product') {
      console.log(
        'Navigating to ProductMoreDetail9:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail9', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.model_id === 1562 || item.name === 'Burger king') {
      console.log(
        'Navigating to ProductMoreDetail10:',
        item.model_id,
        item.name,
      );
      navigation.navigate('ProductMoreDetail10', {product_id: item.model_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 50 || item.name === 'Burger') {
      console.log('Navigating to Dish1:', item.dish_id, item.name);
      navigation.navigate('Dish1', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 49 || item.name === 'Breakfast') {
      console.log('Navigating to Dish2:', item.dish_id, item.name);
      navigation.navigate('Dish2', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 13 || item.name === 'Asian') {
      console.log('Navigating to Dish3:', item.dish_id, item.name);
      navigation.navigate('Dish3', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 12 || item.name === 'Grill') {
      console.log('Navigating to Dish4:', item.dish_id, item.name);
      navigation.navigate('Dish4', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 11 || item.name === 'Pastry') {
      console.log('Navigating to Dish5:', item.dish_id, item.name);
      navigation.navigate('Dish5', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 10 || item.name === 'Dessert') {
      console.log('Navigating to Dish6:', item.dish_id, item.name);
      navigation.navigate('Dish6', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 9 || item.name === 'Salad') {
      console.log('Navigating to Dish7:', item.dish_id, item.name);
      navigation.navigate('Dish7', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 8 || item.name === 'Platter') {
      console.log('Navigating to Dish8:', item.dish_id, item.name);
      navigation.navigate('Dish8', {dish_id: item.dish_id});
      saveRecentSearches(item);
    } else if (item.dish_id === 7 || item.name === 'Sandwich') {
      console.log('Navigating to Dish9:', item.dish_id, item.name);
      navigation.navigate('Dish9', {dish_id: item.dish_id});
       saveRecentSearches(item);
    } else if (item.dish_id === 5 || item.name === 'Smoothie') {
      console.log('Navigating to Dish10:', item.dish_id, item.name);
      navigation.navigate('Dish10', {dish_id: item.dish_id});
       saveRecentSearches(item);
    } else {
      console.log('No matching found.');
    }
    setSearchText('');
  };

  const renderItem = ({item}: any) => (
    <View>
      <KeyboardAvoidingView enabled>
        <View
          style={{
            width: '95%',
            height: 110,
            backgroundColor: 'white',
            marginTop: 0,
            alignSelf: 'center',
            borderBottomColor: '#EBE9E9',
            borderBottomWidth: 1,
          }}>
          <TouchableOpacity onPress={() => handleImageClick(item)}>
            <View
              style={{
                width: '90%',
                height: 90,
                backgroundColor: 'white',
                alignSelf: 'center',
                marginTop: 10,
                flexDirection: 'row',
              }}>
              {item.image && (
                <View
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 42,
                    borderColor: '#DA5466',
                    borderWidth: 1,
                    alignSelf: 'center',
                  }}>
                  <Image
                    style={{
                      width: 45,
                      height: 45,
                      marginTop: 1,
                      marginLeft: 0,
                      borderRadius: 42,
                      alignSelf: 'center',
                    }}
                    source={{uri: item.image}}
                  />
                </View>
              )}

              <View style={{flexDirection: 'column'}}>
                {item.model && (
                  <Text
                    style={{
                      fontSize: 11,
                      color: '#DA5466',
                      marginTop: 27,
                      fontWeight: '400',
                      marginLeft: 14,
                    }}>
                    {item.model}
                  </Text>
                )}
                {item.name && (
                  <Text
                    style={{
                      fontSize: 15,
                      color: '#424242',
                      fontWeight: '400',
                      marginTop: 0,
                      marginLeft: 14,
                    }}>
                    {item.name}
                  </Text>
                )}
              </View>

              <Image
                style={{
                  width: 25,
                  height: 25,
                  alignSelf: 'center',
                  marginLeft: 'auto',
                }}
                source={require('../assets/Search/arrow.png')}
              />
            </View>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );

  return (
    <View style={{backgroundColor: 'white', flex: 1}}>
      <View style={{alignItems: 'center', top: 10, backgroundColor: 'white'}}>
        <View
          style={{
            backgroundColor: '#fff',
            borderRadius: 30,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 1},
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 6,
            width: searchBarWidth,
            height: searchBarHeight,
            marginTop: 17,
          }}>
          <TextInput
            style={{
              fontSize: 16,
              paddingLeft: 20,
              flex: 1,
              fontWeight: '400',
              lineHeight: 12,
              paddingTop: 20,
              width: '70%',
              marginLeft: 50,
              color: 'black',
            }}
            placeholder=""
            onChangeText={handleChangeText}
            value={searchText}
            placeholderTextColor={'#424242'}
            returnKeyType="next"
          />

          <TouchableOpacity
            onPress={() => {
              if (searchText === '') {
                navigation.navigate('Home');
              } else {
                setSearchText('');
              }
            }}
            style={{position: 'absolute', top: 8, left: 10}}>
            {searchText === '' ? (
              <Image
                style={{width: 45, height: 45}}
                source={require('../assets/Left.png')}
              />
            ) : (
              <Image
                style={{width: 45, height: 45}}
                source={require('../assets/cross.png')}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => handleChangeText(searchText)}
            style={{position: 'absolute', top: 7, left: 225}}>
            {searchText === '' ? (
              <Image
                style={{
                  position: 'absolute',
                  left: 65,
                  top: (searchBarHeight - 60) / 2,
                }}
                source={require('../assets/SearchBar.png')}
              />
            ) : (
              <Image
                style={{
                  position: 'absolute',
                  left: 65,
                  top: (searchBarHeight - 60) / 2,
                }}
                source={require('../assets/Search/searchTwo.png')}
              />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Searches */}

      {searchText === '' ? (
        <View style={{flex: 1, backgroundColor: 'white', marginTop: 20}}>
          <Text
            style={{
              marginTop: 10,
              paddingVertical: 10,
              marginLeft: 25,
              color: '#191C1F',
              fontSize: 18,
              fontWeight: '700',
            }}>
            Recent Searches
          </Text>

          {loadingRecentSearches ? (
            <Text style={{color: 'blue', alignSelf: 'center'}}>
              {/* Loading recent searches... */}
            </Text>
          ) : (
            <FlatList
              data={recentSearches}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
            />
          )}
        </View>
      ) : (
        <View style={{flex: 1, marginTop: 30, backgroundColor: 'white'}}>
          {filteredData.length === 0 && searchText.length >= 4 ? (
            <View
              style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
              <Text style={{alignSelf: 'center', color: 'black', right: 10}}>
                No results found
              </Text>

              <Text
                numberOfLines={3}
                style={{
                  alignSelf: 'center',
                  color: 'gray',
                  width: 230,
                  fontSize: 16,
                  top: 30,
                }}>
                We couldn’t find anything {'\n'} matching your search. Try
                searching for other keywords. {'\n'}
              </Text>
            </View>
          ) : (
            <FlatList
              data={filteredData}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
            />
          )}
        </View>
      )}
    </View>
  );
};

export default Search;

import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  Modal,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import {Image} from 'react-native-elements';
import {Divider, Searchbar} from 'react-native-paper';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
// import QuotesTabProps from '../props/QuotesTabProps';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import QuotesTabProps from '../props/QuotesTabProps';

const Quotes = ({navigation, item}: any) => {
  const [modalVisible, setModalVisible] = useState(false);
  const insets = useSafeAreaInsets();

  const [data, setData] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/getBuyerPrices',
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
            auth_token:
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzlmNTg4OGNmOTk0ZTA2MjNlN2ZhZjJiMmFiODY5MGIxNTkxYmM4NDBiMWJhNTE2MWJkOWY3MmZkYzcwNTE1ODZhZjMzNmE1NGE2OTQyOTciLCJpYXQiOjE3MjEwMjM0ODAuMDU5NzU5LCJuYmYiOjE3MjEwMjM0ODAuMDU5NzYyLCJleHAiOjE3NTI1NTk0ODAuMDU0NDMzLCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.HOhH36IkyIvdr2-FXkih_nNDW2rjyn8nXi7wR8mW2APWDg35J7lw75stdrCdpa7RkYvEmLjFER0u1ycJsuf-3_QoE8GgHQCP6i6maQ3m0qnhmd782zZGSJ6RdFPo_kHczFuSsXexSJUjZ1K55TtVyeJlk-uy_9POJ6Tadz1TO5dROp3-izSAOqVgYm74iGba6ibcRpbvZjuDx1fO8-6B0xEQj263GzZy99kNTx2UYDD1oknvXUTAdfEVueqFMOSLz4FHqvJ8RrZANg3vlDuyjL0iu_yRpKkGKYw6BkYiAYskeVBrxhXzJtKAVoU1pDty_tZ7Ktf7XrHqLYUtslL9y9J6LTBaUkOzQEhXwI0IEc9fjwf--YuLJLviQ9HplhHggDudFAJkZCDJD0LC7Rqey-mtNNeMD7vZks6W2pMKpNeH3wp9kVTw6bI5Z5c_VVuTo6CrfcaaDoFilhFh0XhW2bW9wedqTlnDRrFcCeKkOcwGNFqf94M60MpQsccet7cxq6iV_YgZfbmvpfeSum-bLpr2Asrk3n6kBhX-q-Ngtdfr8p3iyqdiSAj7oDQAjZagEY_lpbPiu1cWXr3Lffq4s6U9RY-o_3mD-LSqf2LT3Wilf-BURFcY9mQ_UVPpvKGLiRrw94Y_sYg78St6-3MKkdMFDwW28BKV9XNVWaQC9FI',
            device_id: '123456',
          },
          body: JSON.stringify({
            user_id: '679',
            page: currentPage,
            per_page: itemsPerPage,
          }),
        },
      );

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const responseData = await response.json();
      console.log(responseData);

      setData(prevData => [...prevData, ...(responseData.items || [])]);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingTop: insets.top,
        paddingBottom: insets.bottom,
        paddingLeft: insets.left,
        paddingRight: insets.right,
        backgroundColor: 'white',
      }}>
      <View
        style={{
          backgroundColor: 'white',
          height: 50,
          flexDirection: 'row',
          marginTop: 10,
        }}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={{position: 'absolute', top: 10, left: 20}}>
          <Image
            style={{width: 23, height: 24}}
            source={require('../assets/quotesImage/backpress.png')}
          />
        </TouchableOpacity>

        <Text
          style={{
            fontSize: 20,
            color: '#424242',
            position: 'absolute',
            top: 8,
            left: 140,
            fontWeight: '700',
          }}>
          Quotes
        </Text>

        <TouchableOpacity style={{position: 'absolute', right: 70, top: 0}}>
          <Image
            style={{width: 40, height: 40}}
            source={require('../assets/quotesImage/notification.png')}
          />
        </TouchableOpacity>

        <TouchableOpacity style={{position: 'absolute', right: 20, top: 5}}>
          <Image
            style={{width: 38, height: 35.48}}
            source={require('../assets/quotesImage/cartadd.png')}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{height: 64, backgroundColor: 'white', flexDirection: 'row'}}>
        <View
          style={{
            width: '23%',
            height: 40,
            borderRadius: 8,
            borderWidth: 1,
            flexDirection: 'row',

            backgroundColor: 'white',
            position: 'absolute',
            top: 10,
            left: 30,
          }}>
          <TouchableOpacity
            style={{
              position: 'absolute',
              top: 10,
              left: 10,
              flexDirection: 'row',
            }}>
            <Image
              style={{height: 15.33, width: 23}}
              source={require('../assets/quotesImage/Vector.png')}
            />
            <Text
              style={{
                fontSize: 12,
                color: '#424242',
                position: 'absolute',
                left: 30,
                fontWeight: '500',
              }}>
              Filters
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={{
            width: 235,
            height: 40,
            borderWidth: 1,
            borderRadius: 8,

            flexDirection: 'row',
            position: 'absolute',
            top: 10,
            right: 20,
          }}>
          <View style={{position: 'absolute', top: 10, left: 10}}>
            <Image
              style={{height: 16, width: 16}}
              source={require('../assets/quotesImage/searchbar.png')}
            />
          </View>

          <Text
            style={{
              fontSize: 15,
              color: '#424242',
              position: 'absolute',
              left: 35,
              top: 8,
              fontWeight: '400',
            }}>
            Find something
          </Text>
        </View>
      </View>

      <ScrollView bounces={false} contentContainerStyle={{flexGrow: 1}}>
        <View style={{flex: 1, height: 690, }}><QuotesTabProps /></View>
      </ScrollView>

      <View>
        <FlatList
          data={data}
          renderItem={({item}) => (
            <View>
              <Text>{}</Text>
            </View>
          )}
          keyExtractor={(item: any) => item.id.toString()}
          onEndReached={() => setCurrentPage(prevPage => prevPage + 1)}
          onEndReachedThreshold={0.5}
          ListFooterComponent={() =>
            loading ? (
              <ActivityIndicator size={'large'} color={'#0000ff'} />
            ) : null
          }
        />
      </View>
    </SafeAreaView>
  );
};

export default Quotes;

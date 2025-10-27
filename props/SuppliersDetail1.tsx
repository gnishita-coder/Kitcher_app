import React, {useState, useEffect} from 'react';
import {View, Text, Image, ActivityIndicator, ScrollView} from 'react-native';
import SupplierDetailList from './SupplierDetailList';

const SuppliersDetail1 = () => {
  const [data, setData] = useState<any>({}); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/get_supplier',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              user_id: '679',
              auth_token:'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzAyMGM2MjE0YWE2YTBhNjYxYTk3Zjg0NGU1MTU4ZDFmZTI5YTQ3ZTRjNjI1ZmUzNzQwZWE0MmQzOTU3YjA4ZDJiODMyOTRkNzkyY2U0MDEiLCJpYXQiOjE3MTg4NzYzODUuMDAyMDUzLCJuYmYiOjE3MTg4NzYzODUuMDAyMDU3LCJleHAiOjE3NTA0MTIzODQuOTk3ODA5LCJzdWIiOiI2NzkiLCJzY29wZXMiOltdfQ.raam1jIKgXiCrN4PZO6Jf49LRYJI9gNJn3BakidyIrLy7O6_bGOm_apGL_1ztdJyZs8ScEQpaVEeo08HjgHpynxC-RsWr5YIJ117fSS9oFzvPt1UVDtrrJAuCXOJyacd23IQG6Pt1jtBb3rKXjlSF54rWfyuluID7NGHbD8wKoX8_gjqhOe50ApmGv1s74qglVWzMI2CDI0GMuguerPvqoMx-dPO5ZqLjZCX8VCOp2ugQuHnEwjcvxzB4o1xZSpSbEmEmVoLCX-ZvYItEfyq3dB_Ozn1ujDsIuQcR45J_UqQWVmykMJYFmiTzTD10j3_Wg5OL6H4Xfhws2Y8QvR49Y7kPHMLeXoDiiHbRn2HhQiKHejzt9EHvKfbeuuVp_3DO2eMHwOgpFAzM7zpmykUghC0z9t2uPUU39RetiLNi6ZaC71QL9MimJz6igAAn9en9Xpg4hJ5x_m4Wbwt_gIOm1T6euPPKxZfui-RGYgth1uF8mV553JTxzOiLnIG1wgt74jpPxpzKtquXWtr9s-QV8tLnKgMo22v1OUmSDZMWlkDWJVde3efdOuGlbPc-eBx2HfiMMXxB7kDMBTpvd0sVK4V1vnT7diiqV3DGVdv8j73Rqc5UhNYD7ak6Q2qE_MPG2uDamWbogse_I_1CLt6mGSN_LnHFrpctDpppR9H2qA',
              device_id: '123456',
              supplier_id: '678',
            }),
          },
        );

        if (!response.ok) {
          throw new Error('Network response was not ok');
        }

        const json = await response.json();
        setData(json.data[0]);
      } catch (error: any) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <ActivityIndicator size={'large'} />;
  }

  if (error) {
    return <Text>Error: {error}</Text>;
  }

  return (
    <ScrollView
      bounces={false}
      contentContainerStyle={{
        flexGrow: 1,
        minHeight: '415%',
        backgroundColor: 'white',
        top: 1,
      }}>
      <View
        style={{
          width: '100%',
          height: 375,

          flexDirection: 'column',
          
        }}>
        <Image
          source={{uri: data.profile_image}}
          style={{width: 400, height: 400, resizeMode: 'cover'}}
        />

        <View style={{width: '100%', height: 240, }}>
          <Image
            source={{uri: data.banner_image}}
            style={{
              alignSelf: 'center',
              bottom: 60,
              height: 135,
              width: 135,
              borderRadius: 100,
            }}
          />

          <View
            style={{
              height: 70,
              width: '85%',
              backgroundColor: 'white',
              alignSelf: 'center',
              bottom: 50,
            }}>
            <Text
              numberOfLines={4}
              ellipsizeMode="tail"
              style={{
                fontSize: 13,
                color: '#757575',
                lineHeight: 20,
                fontWeight: '400',
                textAlign: 'center',
              }}>
              {data.description}
            </Text>
          </View>

          <View
            style={{
              width: '55%',
              height: 50,
              backgroundColor: 'white',
              alignSelf: 'center',
              position: 'absolute',
              bottom: 0,
              flexDirection: 'row',
            }}>
            <View
              style={{
                width: 75,
                height: 50,
                backgroundColor: 'white',
                flexDirection: 'column',
              }}>
              <Image
                style={{width: 30, height: 30, alignSelf: 'center', top: 5}}
                source={require('../assets/supplierDetail/img3.png')}
              />

              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  fontWeight: '400',
                  textAlign: 'center',
                  top: 5,
                }}>
                Orders
              </Text>
            </View>

            <View style={{width: 75, height: 50, backgroundColor: 'white'}}>
              <Image
                style={{width: 25, height: 25, alignSelf: 'center', top: 10}}
                source={require('../assets/supplierDetail/img4.png')}
              />

              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  fontWeight: '400',
                  textAlign: 'center',
                  top: 10,
                }}>
                Prices
              </Text>
            </View>

            <View style={{width: 75, height: 50, backgroundColor: 'white'}}>
              <Image
                style={{width: 25, height: 25, alignSelf: 'center', top: 10}}
                source={require('../assets/supplierDetail/img5.png')}
              />

              <Text
                style={{
                  fontSize: 10,
                  color: '#424242',
                  fontWeight: '400',
                  textAlign: 'center',
                  top: 10,
                }}>
                Message
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={{marginTop:250}}>
        <SupplierDetailList/>
      </View>
    </ScrollView>
  );
};

export default SuppliersDetail1;

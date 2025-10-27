import React from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

const DATA = [
  {
    id: '1',
    title: 'Registration details',
  },
  {
    id: '2',
    title: 'Company details',
  },
  {
    id: '3',
    title: 'Delivery Addresses',
  },
];

const Item = ({title, onPress}: any) => {
  return (
    <View
      style={{
        width: '100%',
        borderBottomColor: '#F5F5F5',
        borderBottomWidth: 1,
        backgroundColor: 'white',
      }}>
      <TouchableOpacity
        onPress={onPress}
        style={{
          width: '90%',
          // borderBottomColor: 'red',
          // borderBottomWidth: 1,
          height: 70,
          backgroundColor: 'white',
          alignSelf: 'center',
        }}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text
            style={{
              color: '#696969',
              fontSize: 14,
              lineHeight: 21,
              fontWeight: '500',
              textAlign: 'center',
              top: 25,
              left: 0,
            }}>
            {title}
          </Text>
          <Image
            style={{
              width: 30,
              height: 30,
              position: 'absolute',
              top: 20,
              right: 0,
            }}
            source={require('../assets/wrapper.png')}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const MyAccount = ({navigation}: any) => {
  const insets = useSafeAreaInsets();

  const renderItem = ({item}: any) => {
    return <Item title={item.title} onPress={() => handleItemPress(item.id)} />;
  };

  const handleItemPress = (itemId: string) => {
    if (itemId === '1') {
      navigation.navigate('RegistrationDetailsTwo');
    } else if (itemId === '2') {
      navigation.navigate('CompanyDetail');
    } else if (itemId === '3') {
      navigation.navigate('DeliveryAddresses');
    }
  };

  return (
    <View style={styles.mainBody}>
      <ScrollView
        bounces={false}
        contentContainerStyle={{flexGrow: 1, minHeight: '100%'}}
        alwaysBounceVertical={false}>
        <View style={{height: 15, backgroundColor: 'white'}} />
        <View
          style={{
            height: 60,
            backgroundColor: 'white',
            flexDirection: 'row',
            marginTop: 0,
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Settings')}
            style={{position: 'absolute', top: 6, left: 6.59}}>
            <Image
              style={{width: 45, height: 45}}
              source={require('../assets/cross.png')}
            />
          </TouchableOpacity>
          <View style={{position: 'absolute', top: 12, left: 120}}>
            <Text
              style={{
                fontSize: 20,
                color: '#424242',
                fontWeight: '800',
                textAlign: 'center',
              }}>
              {' '}
              Company details
            </Text>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            height: 800,
            backgroundColor: 'white',
            position: 'absolute',
            top: 78,
            alignSelf: 'center',
          }}>
          <FlatList
            data={DATA}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  mainBody: {
    flex: 1,
    justifyContent: 'center',

    alignContent: 'center',
  },
  headerText: {
    width: 375,
    height: 95.98,
    position: 'absolute',
    top: 15.02,
    left: 20,
    color: '#424242',
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
  },
  container: {
    position: 'absolute',
    top: 150,
  },
  item: {
    width: 360,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
  },
});

export default MyAccount;

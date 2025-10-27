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
    title: 'Edit address',
  },
  {
    id: '2',
    title: 'Delete address',
  },
 
];

const Item = ({title, onPress}: any) => {
  return (
    <View
      style={{width: '100%', borderBottomColor: '#F5F5F5', borderBottomWidth: 1, backgroundColor:'white',  }}>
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
          <Text style={{ color: '#696969',
              fontSize: 16,
              lineHeight: 21,
              fontWeight: '500',
              textAlign: 'center',
              top: 25,}}>{title}</Text>
          <Image
            style={{
              width: 30, height: 30, position: 'absolute',  top:20, right:0
            }}
            source={require('../assets/wrapper.png')}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const Pizzeria = ({navigation}: any) => {
  const insets = useSafeAreaInsets();

  const renderItem = ({item}: any) => {
    return <Item title={item.title} onPress={() => handleItemPress(item.id)} />;
  };

  const handleItemPress = (itemId: string) => {
    if (itemId === '1') {
      navigation.navigate('DeliveryAddress');
    } else if (itemId === '2') {
      navigation.navigate('Pizzeria');
    } 
  };

  return (
    <View style={styles.mainBody}>
      <ScrollView
        bounces={false}
        contentContainerStyle={{flexGrow: 1, minHeight: '100%'}}
        alwaysBounceVertical={false}>
          <View style={{height:15, backgroundColor:'white', }}/>
        <View
          style={{
            height: 60,
            backgroundColor: 'white',
            flexDirection: 'row',
            marginTop: 0,
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('DeliveryAddresses')}
            style={{position: 'absolute', top: 6, left: 6.59}}>
            <Image
              style={{width: 48, height: 48}}
              source={require('../assets/Left.png')}
            />
          </TouchableOpacity>
          <View style={{position: 'absolute', top: 12, left:130}}>
            <Text style={{fontSize: 20, color: '#424242', fontWeight: '800', textAlign:'center',}}>
              {' '}
              Pizzeria 111
            </Text>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            height: 800,
            backgroundColor: 'white',
            position: 'absolute',
            top: 120,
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
   backgroundColor:'white',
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

export default Pizzeria;

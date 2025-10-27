import React, {useState} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  StyleSheet,
  FlatList,
} from 'react-native';
import {FloatingAction} from 'react-native-floating-action';
import {FAB} from 'react-native-paper';

const DATA = [
  {
    id: '1',
    title: 'Pizzeria 111',
    work: 'Straight Street, Sliema',
    image: require('../assets/p.png'),
    name: 'bt_accessibility',
    position: 1,
  },
  {
    id: '2',
    title: 'Pizzeria 112',
    work: 'Round Street, Sliema',
    image: require('../assets/p.png'),
    name: 'bt_language',
    position: 1,
  },
  {
    id: '3',
    title: 'Pizzeria 113',
    work: 'Big Street, Sliema',
    image: require('../assets/p.png'),
    name: 'bt_room',
    position: 3,
  },
  {
    id: '4',
    title: 'Pizzeria 114',
    work: 'Short Street, Sliema',
    image: require('../assets/p.png'),
    name: 'bt_videocam',
    position: 4,
  },
];

const Item = ({
  title,
  work,
  image,
  name,
  position,
  onPress,
  navigation,
}: any) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        width: 390,
        height: 80,
        borderBottomWidth: 1,
        // borderBottomColor:'#F5F5F5',
        // padding: 30,
        rowGap: 10,
        borderBottomColor: '#F5F5F5',

        marginVertical: 10,
        marginHorizontal: 10,
        top: 20,
      }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          position: 'absolute',
          top: 15,
          left: 0,
          right: 0,
          alignSelf: 'center',
        }}>
        <Image
          style={{
            width: 45,
            height: 45,
            position: 'absolute',
            left: 15,
            top: -8,
          }}
          source={image}
        />
        <Text
          style={{
            color: '#424242',
            fontSize: 15,
            position: 'absolute',
            top: -8,
            left: 77,
            fontWeight: '700',
          }}>
          {title}
        </Text>

        {/* <Image style={{width:40, height:40, position:'absolute', top:-10, right:40}} source={require('../assets/frame.png')}/> */}
        <TouchableOpacity onPress={() => navigation.navigate('Pizzeria')}>
          <Image
            style={{
              width: 45,
              height: 45,
              alignSelf: 'center',
              marginLeft: 270,
              marginTop: -12,
            }}
            source={require('../assets/frame.png')}
          />
        </TouchableOpacity>
        <Text
          style={{
            color: '#9E9E9E',
            fontSize: 13,
            position: 'absolute',
            top: 14,
            left: 77,
            fontWeight: '400',
          }}>
          {work}
        </Text>
        <Image
          style={{
            width: 30,
            height: 30,
            marginLeft: 10,
            marginTop: -12,
          }}
          source={require('../assets/trash.png')}
        />
      </View>
    </TouchableOpacity>
  );
};

const DeliveryAddresses = ({navigation}: any) => {
  const renderItem = ({item}: any) => {
    return (
      <Item
        title={item.title}
        work={item.work}
        image={item.image}
        onPress={() => handleItemPress(item.id)}
        navigation={navigation}
      />
    );
  };

  const handleItemPress = (itemId: string) => {
    if (itemId === '1') {
      navigation.navigate('Pizzeria 111');
    } else if (itemId === '2') {
      navigation.navigate('Pizzeria 112');
    } else if (itemId === '2') {
      navigation.navigate('Pizzeria 113');
    } else if (itemId === '2') {
      navigation.navigate('Pizzeria 114');
    }
  };

  return (
    <KeyboardAvoidingView
      style={{flex: 1, backgroundColor: 'white'}}
      enabled
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView bounces={false} contentContainerStyle={{flexGrow: 1}}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            backgroundColor: 'white',
            height: 100,
            marginTop: 0,
          }}>
          <TouchableOpacity
            onPress={() => navigation.navigate('CompanySettings')}
            style={{marginTop: 10, marginLeft: 10}}>
            <Image
              style={{width: 45, height: 45}}
              source={require('../assets/cross.png')}
            />
          </TouchableOpacity>
          <Text
            style={{
              fontSize: 20,
              fontWeight: '700',
              color: '#424242',
              marginLeft: 50,
            }}>
            Delivery Addresses
          </Text>
        </View>

        <View style={styles.container}>
          <FlatList
            data={DATA}
            renderItem={renderItem}
            keyExtractor={item => item.id}
          />
        </View>
      </ScrollView>

      <FAB
        style={styles.fab}
        onPress={() => navigation.navigate('DeleteAddress')}
        icon={({size, color}) => (
          <View style={{position: 'absolute', bottom: 4, right: 4}}>
            <Image
              source={require('../assets/icon/icon.png')}
              style={{
                width: 24,
                height: 24,
                tintColor: 'white',
                alignItems: 'center',
              }}
            />
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  headerText: {
    width: 254,
    height: 34,
    position: 'absolute',
    top: 15.02,
    left: 70,
    color: '#424242',
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 18,
  },
  container: {
    position: 'absolute',
    top: 80,
  },

  fab: {
    position: 'absolute',

    right: 20,
    bottom: 40,
    backgroundColor: '#DA5466',
    width: 48,
    height: 48,
    borderRadius: 10,
  },
});
export default DeliveryAddresses;

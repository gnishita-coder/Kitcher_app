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
    title: 'James Baker',
    work: 'Admin',
    image: require('../assets/userImage/user1.png'),
    name: 'bt_accessibility',
    position: 1,
  },
  {
    id: '2',
    title: 'John Scott',
    work: 'Assistant',
    image: require('../assets/userImage/user2.png'),
    name: 'bt_language',
    position: 1,
  },
  {
    id: '3',
    title: 'Stacy Scott',
    work: 'Purchasing',
    image: require('../assets/userImage/user3.png'),
    name: 'bt_room',
    position: 3,
  },
  {
    id: '4',
    title: 'Rik Rowen',
    work: 'Accounts',
    image: require('../assets/userImage/user4.png'),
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
        top:20
        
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
            fontSize: 16,
            position: 'absolute',
            top: -10,
            left: 70,
            fontWeight: '700',
          }}>
          {title}
        </Text>

        {/* <Image style={{width:40, height:40, position:'absolute', top:-10, right:40}} source={require('../assets/frame.png')}/> */}
        <TouchableOpacity onPress={() => navigation.navigate('JohnScott')}>
          <Image
            style={{
              width: 45,
              height: 45,
          marginLeft:260, marginTop:-10
            }}
            source={require('../assets/frame.png')}
          />
        </TouchableOpacity>
        <Text
          style={{
            color: '#9E9E9E',
            fontSize: 14,
            position: 'absolute',
            top: 14,
            left: 70,
            fontWeight: '400',
          }}>
          {work}
        </Text>
        <Image
          style={{
            width: 30,
            height: 30,
            marginLeft:10, marginTop:-10
         
          }}
          source={require('../assets/trash.png')}
        />
      </View>
    </TouchableOpacity>
  );
};

const Members = ({navigation}: any) => {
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
      navigation.navigate('');
    } else if (itemId === '2') {
      navigation.navigate('');
    } else if (itemId === '3') {
      navigation.navigate('');
    } else if (itemId === '4') {
      navigation.navigate('');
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
            onPress={() => navigation.navigate('Settings')}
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
              marginLeft: 95,
            }}>
            Members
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
export default Members;

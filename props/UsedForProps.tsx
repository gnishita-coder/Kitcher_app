import React from 'react';
import {View, Text, TouchableOpacity, Image, FlatList} from 'react-native';


const DATA6 = [
  {
    id: '1',
    name: 'Pizza',
    image: require('../assets/pizza.png'),
  },
  {
    id: '2',
    name: 'Breakfast ',
    image: require('../assets/egg.png'),
  },
  {
    id: '3',
    name: 'Pasta',
    image: require('../assets/Food.png'),
  },
  {
    id: '4',
    name: 'Wrap',
    image: require('../assets/Frank.png'),
  },
  {
    id: '5',
    name: 'Breakfast',
    image: require('../assets/Food.png'),
  },
];


const UsedForProps = () => {
  const renderItem = ({item}: any) => {
    return(
      <View
      style={{
        flex: 1,
        justifyContent: 'space-around',
        
        alignContent: 'center',
        
         marginRight: -300, 
          marginLeft:20,
          width:375,
           right:50,
            left:-30,
           
            backgroundColor:'white',
            marginTop:10
          
           
            
      }}>
         <TouchableOpacity
          style={{
            backgroundColor: 'white',
            width: 80,
            height: 84.5,
            
            marginLeft: 15,
            marginTop: 15,
            borderRadius: 8,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.1,
            shadowRadius: 5,
            elevation: 5,

            padding: 10,
            margin: 15,
          }}>
          <View
            style={{
              borderRadius: 70,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,
              shadowRadius: 20,
              elevation: 20,
              width: 50,
              height: 50,
              backgroundColor: 'white',
              alignSelf:'center',
              bottom:3
            }}>
            <Image
              style={{width: 35, height: 35, top: 6, left: 8}}
              source={item.image}
            />
            <Text
              style={{
                fontSize: 10,
                color: '#424242',
                position: 'absolute',
                lineHeight: 15,
                top: 55,
                width: 67.2,
                fontWeight: '400',
                textAlign:'center',
                left:-7
              }}>
              {item.name}
            </Text>
          </View>
        </TouchableOpacity>

      </View>
    )

  }
  return (
    <FlatList
    horizontal={true}
    data={DATA6}
    renderItem={renderItem}
    keyExtractor={item => item.id}
  />
  );
};
export default UsedForProps;

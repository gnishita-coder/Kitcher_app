import React from 'react';
import {View, Text, Image, FlatList, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import { ToBGR } from 'react-native-color-matrix-image-filters';

const DATA = [
  {
    id: '1',
    image: require('../assets/orders/img.png'),
   detail:'Polpa di san marziano del modena due torri',
    name: ' Mutti',
    product: '€5.00 x 100 units | €500.00 ',
    subtitle: 'Subtotal',
    image2: require('../assets/orders/return.png'),
    image3: require('../assets/orders/receive.png'),
   
  },
  {
    id: '2',
    image: require('../assets/orders/img.png'),
   detail:'Polpa di san marziano del modena due torri',
    name: ' Mutti',
    product: '€5.00 x 100 units | €500.00 ',
    subtitle: 'Subtotal',
    image2: require('../assets/orders/return.png'),
    image3: require('../assets/orders/receive.png'),
   
  },
  {
    id: '3',
    image: require('../assets/orders/img.png'),
   detail:'Polpa di san marziano del modena due torri',
    name: ' Mutti',
    product: '€5.00 x 100 units | €500.00 ',
    subtitle: 'Subtotal',
    image2: require('../assets/orders/return.png'),
    image3: require('../assets/orders/receive.png'),
   
  },
  {
    id: '4',
    image: require('../assets/orders/img.png'),
   detail:'Polpa di san marziano del modena due torri',
    name: ' Mutti',
    product: '€5.00 x 100 units | €500.00 ',
    subtitle: 'Subtotal',
    image2: require('../assets/orders/return.png'),
    image3: '',
    image4: require('../assets/orders/quote.png'),
   
  },
  {
    id: '5',
    image: '',
   detail:'Polpa di san marziano del modena due torri',
    name: ' Mutti',
    product: '€5.00 x 100 units | €500.00 ',
    subtitle: 'Subtotal',
    image2: '',
    image3: '',
    image4: '',
    image5: require('../assets/orders/blackImg.png'),
    image6: require('../assets/orders/oos.png')
   
  },

  
];

const OrderReturnReceive = () => {
  const navigation = useNavigation();
  const renderItem = ({item}: any) => {
    return (
   
       <View
        style={{
        //   height: 493,
        //   backgroundColor: 'orange',
        //   top: 0,
        //   left: 0,
        //   borderRadius: 10,
        //   shadowColor: '#000',
        //   shadowOffset: {width: 1, height: 2},
        //   shadowOpacity: 0.25,

        //   elevation: 10,
        flex:1,
        // paddingVertical:5,
        
        marginTop:-70,
        marginBottom:-10,
        top:70,
        
        
        backgroundColor:'white',
        
        minHeight:210
        
       
        }}>
        <View
          style={{
            width:'97%',
            height: 118,
            backgroundColor: '#fff',
            borderRadius: 10,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.25,

            elevation:6,
            alignSelf:'center'
          }}>
          <View
            style={{
              width: 73,
              height: 89,
              backgroundColor: 'white',
              left: 10,
              top: 10,
            }}>
            <Image source={item.image}/>

            {item.image5 != '' && (
                <Image source={item.image5}/>
            )}
          </View>

          <View
            style={{
              width: 186,
              height: 59,
              flexDirection: 'column',
              backgroundColor: 'white',
              position: 'absolute',
              top: 10,
              left: 90,
            }}>
            <Text style={{fontSize: 12, color: '#757575', fontWeight: '400'}}>
              {item.name}
            </Text>

            <Text
              style={{
                fontSize: 12,
                color: '#212121',
                fontWeight: '500',
                lineHeight: 18,
                top: 5,
              }}>
              {item.detail}
            </Text>
          </View>

          <View
            style={{
              width: 259,
              height: 39,
              flexDirection: 'column',
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 10,
              left: 90,
            }}>
            <Text style={{fontSize: 12, color: '#757575', fontWeight: '400', top:5}}>
              {item.subtitle}
            </Text>

            <Text
              style={{
                fontSize: 12,
                color: '#212121',
                fontWeight: '500',
                lineHeight: 18,
                top: 5,
              }}>
              {item.product}
            </Text>
          </View>

          <View style={{position:'absolute', top:10, right:65}}>
            <TouchableOpacity style={{}}>
                <Image style={{width:40, height:40}} source={item.image2} />
            </TouchableOpacity>
          </View>

          <View style={{position:'absolute', top:10, right:15}}>
            <TouchableOpacity style={{}}>
                <Image style={{width:40, height:40}} source={item.image3} />
            </TouchableOpacity>
          </View>

         {item.image4 != '' && (
             <View style={{position:'absolute', top:10, right:15}}>
             <TouchableOpacity style={{}}>
                 <Image style={{width:40, height:40}} source={item.image4} />
             </TouchableOpacity>
           </View>
         )}

{item.image6 != '' && (
             <View style={{position:'absolute', top:10, right:20}}>
             <TouchableOpacity style={{}}>
                 <Image style={{width:67, height:41}} source={item.image6} />
             </TouchableOpacity>
           </View>
         )}

         
        </View>
      </View>
    
    );
  };
  return (
    <FlatList
      data={DATA}
      renderItem={renderItem}
      keyExtractor={item => item.id}
    />
  );
};
export default OrderReturnReceive;

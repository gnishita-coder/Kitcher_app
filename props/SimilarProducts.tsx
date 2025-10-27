import React, {useState} from 'react';
import {View, Text, FlatList, Image, TouchableOpacity} from 'react-native';
import {Divider} from 'react-native-paper';

const DATA7 = [
  {
    id: '1',
    kg: '4.1 kg per unit',
    name: 'Mutti',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/tag.png'),
    image5: require('../assets/product.png'),
    image6: require('../assets/new1.png'),
  },
  {
    id: '2',
    kg: 'approx 4.1 kg per unit',
    name: 'Mutti',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/tag.png'),
    image5: '',
    image6: '',
  },
  {
    id: '3',
    kg: '4.1 kg per unit',
    name: 'Mutti',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/tag.png'),
    image5: '',
    image6: '',
  },
  {
    id: '4',
    kg: '4.1 kg per unit',
    name: 'Mutti',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/tag.png'),
    image5: '',
    image6: '',
  },
];

const SimilarProducts = ({navigation}: any) => {
  const [ismodalVisible, setIsModalVisible] = useState(false);

  const toggleModal = () => {
    setIsModalVisible(!ismodalVisible);
  };

  const addToCart = (item: any) => {
    navigation.navigate('Cart', {selectedItem: item});
  };
  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',

          marginRight: -170,
          marginLeft: 10,
          width: 380,
          right: 18,
          left: -15,
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: 205,
            height: 261,
            bottom: 15,
            marginLeft: 15,
            marginTop: 15,
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.25,
            shadowRadius: 20,
            elevation: 10,

            padding: 10,
            margin: 15,
          }}>
          <View
            style={{
              backgroundColor: 'white',
              borderRadius: 16,
              padding: 10,
              margin: 0,
              position: 'absolute',
              top: 10,
              left: 8,
            }}>
            <Image
              style={{position: 'absolute', top: 0, left: -2}}
              source={item.image2}
            />
            <View
              style={{
                height: 115,
                width: 174,
                position: 'absolute',
                left: 8,
                top: 2,
              }}>
              <Image
                style={{
                  resizeMode: 'contain',
                  width: 115,
                  height: 115,
                  position: 'absolute',
                  top: 5,
                  left: 35,
                }}
                source={item.image}
              />
              {item.image5 != '' && (
                <View style={{position: 'absolute', top: 2, left: 40}}>
                  <Image source={item.image5} />
                </View>
              )}
              {item.image6 != '' && (
                <View style={{position: 'absolute', right: 10, top: 2}}>
                  <Image source={item.image6} />
                </View>
              )}
              <Divider
                style={{
                  borderWidth: 1,
                  width: 189,
                  borderColor: '#EEEEEE',
                  position: 'absolute',
                  top: 120,
                  left: -8,
                }}
              />
            </View>

            <View
              style={{
                width: 189,
                height: 110,
                backgroundColor: 'white',
                position: 'absolute',
                top: 130,
              }}>
              {item.kg != '' && (
                <View
                  style={{
                    width: 103,
                    height: 18,
                    borderWidth: 1,
                    borderColor: '#EEEEEE',
                    borderRadius: 4,
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{position: 'absolute', top: 2, left: 3}}
                    source={item.image3}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      position: 'absolute',
                      left: 20,
                      bottom: 2,
                    }}>
                    {item.kg}
                  </Text>
                </View>
              )}
              <View
                style={{
                  width: 189,
                  height: 54,
                  backgroundColor: 'white',
                  position: 'absolute',
                  top: 20,
                }}>
                <Text style={{fontSize: 12, color: '#757575'}}>
                  {item.name}
                </Text>
                <Text
                   numberOfLines={1}
                   ellipsizeMode='tail'
                  style={{
                    fontSize: 12,
                    color: '#212121',
                    lineHeight: 18,
                    fontWeight: '500',
                  }}>
                  {item.detail}
                </Text>
              </View>

              <TouchableOpacity
                onPress={toggleModal}
                style={{
                  width: 189,
                  height: 28,
                  borderRadius: 8,
                  borderColor: '#DA5466',
                  borderWidth: 1,
                  position: 'absolute',
                  bottom: 5,
                  backgroundColor: '#FBEDEF',
                }}>
                {/* <ModalScreen ismodalVisible={ismodalVisible} toggleModal={toggleModal} />  */}
                <Text
                  style={{
                    fontSize: 12,
                    color: '#DA5466',
                    position: 'absolute',
                    top: 4,
                    left: 10,
                  }}>
                  Get Quote
                </Text>
                <Image
                  style={{
                    width: 15,
                    height: 15,
                    position: 'absolute',
                    top: 4,
                    right: 10,
                  }}
                  source={item.image4}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    );
  };
  return (
    <FlatList
      horizontal
      data={DATA7}
      renderItem={renderItem}
      keyExtractor={item => item.id}
    />
  );
};
export default SimilarProducts;

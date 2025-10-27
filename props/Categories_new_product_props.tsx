import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  Dimensions,
  StyleSheet,
} from 'react-native';
import {Divider} from 'react-native-paper';
import {Item} from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import Cart from '../screens/Cart';

import Modal from 'react-native-modalbox';
import {useNavigation} from '@react-navigation/native';
import ShimmerPlaceholder from 'react-native-shimmer-placeholder';
import {Grayscale} from 'react-native-color-matrix-image-filters';

const {width, height} = Dimensions.get('window');

const DATA2 = [
  {
    id: '1',
    kg: '4.1 kg',
    kg2: '',
    name: 'Mutti | Carmelo Abela',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image0: require('../assets/mutti.png'),
    // image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    // image4: require('../assets/product.png'),
    image5: require('../assets/miniCart.png'),
  },
  {
    id: '2',
    kg: '4.1 kg',

    name: 'Mutti | Carmelo Abela',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    // image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/product.png'),
    image5: require('../assets/miniCart.png'),
  },
  {
    id: '3',
    kg: '4.1 kg',
    name: 'Mutti | Carmelo Abela',
    kg2: '',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    // image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: '',
    image5: require('../assets/miniCart.png'),
  },
  {
    id: '4',
    kg: '4.1 kg',
    name: 'Mutti | Carmelo Abela',
    kg2: '',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/image.png'),
    // image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: '',
    image5: require('../assets/miniCart.png'),
  },
];

const Categories_new_product_props = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const navigation = useNavigation();

  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',

          alignContent: 'center',

          marginRight: -171,
          marginLeft: 10,
          width: 375,
          right: 12,
          // left:2
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: 205,
            height: 290,
            bottom: 10,
            marginLeft: 10,
            marginTop: 1,
            marginRight: -1,

            borderRadius: 16,
            shadowColor: '#B3B3B3',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.25,
            shadowRadius: 10,
            elevation: 15,

            padding: 10,
            margin: 15,
          }}>
          {/* id 1 */}
         
            {item.id === '1' && (
              <View style={{flexDirection: 'column'}}>
                <View
                  style={{
                    width: '90%',
                    height: 117,
                    alignSelf: 'center',
                    top: 15,
                  }}>
                  <Image
                    style={{
                      resizeMode: 'contain',
                      width: 120,
                      height: 120,
                      alignSelf:'center'
                    }}
                    source={item.image0}
                  />


                  <View style={{width:37, height:23, borderRadius:24, borderWidth:1, borderColor:'#FFCA1B', backgroundColor:'#FCD965', bottom:135, left:-8}}>
                    <Text style={{fontSize:10, color:'white', fontWeight:'600', textAlign:'center', top:2}}>new</Text>
                  </View>
                </View>

                <View
                  style={{
                    width: '90%',
                    borderColor: '#EEEEEE',
                    borderWidth: 1,
                    alignSelf: 'center',
                    top: 25,
                  }}
                />

                <View
                  style={{
                    width: '90%',
                    height: 110,
                    top: 35,
                    alignSelf: 'center',
                    flexDirection: 'column',
                  }}>
                  {/* kg */}
                  <View
                    style={{
                      width: 65,
                      height: 20,
                      borderWidth: 1,
                      borderColor: '#EEEEEE',
                    }}>
                    <Image
                      style={{
                        position: 'absolute',
                        top: 3,
                        left: 3,
                        width: 12,
                        height: 12,
                      }}
                      source={item.image3}
                    />
                    <Text
                      style={{
                        left: 18,
                        fontSize: 13,
                        bottom: 2,
                        color: '#A6A6A6',
                        fontWeight: '800',
                      }}>
                      {item.kg}
                    </Text>
                  </View>

                  {/* name */}
                  <View
                    style={{
                      width: '90%',
                      height: 36,
                      top: 10,
                      flexDirection: 'column',
                    }}>
                    <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                      {item.name}
                    </Text>

                    <Text
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={{
                        fontSize: 12,
                        color: '#212121',
                        fontWeight: '700',
                      }}>
                      {item.detail}
                    </Text>
                  </View>

                  {/* Button */}
                  <TouchableOpacity
                    style={{
                      width: '105%',
                      height: 35,
                      borderWidth: 1,
                      borderColor: '#DA5466',
                      borderRadius: 8,
                      top: 19,
                      alignSelf: 'center',
                      flexDirection:'row'
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#DA5466',
                        textAlign: 'center',
                        top: 6,
                        fontWeight: '400',
                        left:10
                      }}>
                      €5.00 | €21.00/kg
                    </Text>

                    <Image style={{width:15, height:15, alignSelf:'center', left:25}} source={require('../assets/cartnew.png')}/>
                  </TouchableOpacity>
                </View>
              </View>
            )}
         

            {/* id 2 */}
            {item.id === '2' && (
              <View style={{flexDirection: 'column'}}>
                <View
                  style={{
                    width: '90%',
                    height: 117,
                    alignSelf: 'center',
                    top: 15,
                    
                  }}>


                    
                  <Image
                    style={{
                      resizeMode: 'contain',
                      width: 120,
                      height: 120,
                      alignSelf:'center'
                    }}
                    source={item.image}
                  />


<View style={{width:37, height:23, borderRadius:24, borderWidth:1, borderColor:'#FFCA1B', backgroundColor:'#FCD965', bottom:135, left:-8}}>
                    <Text style={{fontSize:10, color:'white', fontWeight:'600', textAlign:'center', top:2}}>new</Text>
                  </View>

                

                  
                </View>

               

                <View
                  style={{
                    width: '90%',
                    borderColor: '#EEEEEE',
                    borderWidth: 1,
                    alignSelf: 'center',
                    top: 25,
                  }}
                />

                <View
                  style={{
                    width: '90%',
                    height: 110,
                    top: 35,
                    alignSelf: 'center',
                    flexDirection: 'column',
                  }}>
                  {/* kg */}
                  <View
                    style={{
                      width: 65,
                      height: 20,
                      borderWidth: 1,
                      borderColor: '#EEEEEE',
                    }}>
                    <Image
                      style={{
                        position: 'absolute',
                        top: 3,
                        left: 3,
                        width: 12,
                        height: 12,
                      }}
                      source={item.image3}
                    />
                    <Text
                      style={{
                        left: 18,
                        fontSize: 13,
                        bottom: 2,
                        color: '#A6A6A6',
                        fontWeight: '800',
                      }}>
                      {item.kg}
                    </Text>
                  </View>

                  {/* name */}
                  <View
                    style={{
                      width: '90%',
                      height: 36,
                      top: 10,
                      flexDirection: 'column',
                    }}>
                    <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                      {item.name}
                    </Text>

                    <Text
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={{
                        fontSize: 12,
                        color: '#212121',
                        fontWeight: '700',
                      }}>
                      {item.detail}
                    </Text>
                  </View>

                  {/* Button */}
                  <TouchableOpacity
                    style={{
                      width: '105%',
                      height: 35,
                      borderWidth: 1,
                      borderColor: '#DA5466',
                      borderRadius: 8,
                      top: 19,
                      alignSelf: 'center',
                      flexDirection:'row'
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#DA5466',
                        textAlign: 'center',
                        top: 6,
                        fontWeight: '400',
                        left:10
                      }}>
                      €5.00 | €21.00/kg
                    </Text>

                    <Image style={{width:15, height:15, alignSelf:'center', left:25}} source={require('../assets/cartnew.png')}/>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* id 3 */}
            {item.id === '3' && (
              <View style={{flexDirection: 'column'}}>
                <View
                  style={{
                    width: '90%',
                    height: 117,
                    alignSelf: 'center',
                    top: 15,
                  }}>
                  <Image
                    style={{
                      resizeMode: 'contain',
                      width: 120,
                      height: 120,
                      alignSelf:'center'
                    }}
                    source={item.image}
                  />
                </View>

                <View style={{width:37, height:23, borderRadius:24, borderWidth:1, borderColor:'#FFCA1B', backgroundColor:'#FCD965', bottom:135, left:-8}}>
                    <Text style={{fontSize:10, color:'white', fontWeight:'600', textAlign:'center', top:2}}>new</Text>
                  </View>

                <View
                  style={{
                    width: '90%',
                    borderColor: '#EEEEEE',
                    borderWidth: 1,
                    alignSelf: 'center',
                    top: 25,
                  }}
                />

                <View
                  style={{
                    width: '90%',
                    height: 110,
                    top: 35,
                    alignSelf: 'center',
                    flexDirection: 'column',
                  }}>
                  {/* kg */}
                  <View
                    style={{
                      width: 65,
                      height: 20,
                      borderWidth: 1,
                      borderColor: '#EEEEEE',
                    }}>
                    <Image
                      style={{
                        position: 'absolute',
                        top: 3,
                        left: 3,
                        width: 12,
                        height: 12,
                      }}
                      source={item.image3}
                    />
                    <Text
                      style={{
                        left: 18,
                        fontSize: 13,
                        bottom: 2,
                        color: '#A6A6A6',
                        fontWeight: '800',
                      }}>
                      {item.kg}
                    </Text>
                  </View>

                  {/* name */}
                  <View
                    style={{
                      width: '90%',
                      height: 36,
                      top: 10,
                      flexDirection: 'column',
                    }}>
                    <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                      {item.name}
                    </Text>

                    <Text
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={{
                        fontSize: 12,
                        color: '#212121',
                        fontWeight: '700',
                      }}>
                      {item.detail}
                    </Text>
                  </View>

                  {/* Button */}
                  <TouchableOpacity
                    style={{
                      width: '105%',
                      height: 35,
                      borderWidth: 1,
                      borderColor: '#DA5466',
                      borderRadius: 8,
                      top: 19,
                      alignSelf: 'center',
                      flexDirection:'row'
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#DA5466',
                        textAlign: 'center',
                        top: 6,
                        fontWeight: '400',
                        left:10
                      }}>
                      €5.00 | €21.00/kg
                    </Text>

                    <Image style={{width:15, height:15, alignSelf:'center', left:25}} source={require('../assets/cartnew.png')}/>
                  </TouchableOpacity>
                </View>
              </View>
            )}

            {/* id 4 */}
            {item.id === '4' && (
              <View style={{flexDirection: 'column'}}>
                <View
                  style={{
                    width: '90%',
                    height: 117,
                    alignSelf: 'center',
                    top: 15,
                  }}>
                  <Image
                    style={{
                      resizeMode: 'contain',
                      width: 120,
                      height: 120,
                      alignSelf:'center'
                    }}
                    source={item.image}
                  />
                </View>

                <View
                  style={{
                    width: '90%',
                    borderColor: '#EEEEEE',
                    borderWidth: 1,
                    alignSelf: 'center',
                    top: 25,
                  }}
                />

                <View
                  style={{
                    width: '90%',
                    height: 110,
                    top: 35,
                    alignSelf: 'center',
                    flexDirection: 'column',
                  }}>
                  {/* kg */}
                  <View
                    style={{
                      width: 65,
                      height: 20,
                      borderWidth: 1,
                      borderColor: '#EEEEEE',
                    }}>
                    <Image
                      style={{
                        position: 'absolute',
                        top: 3,
                        left: 3,
                        width: 12,
                        height: 12,
                      }}
                      source={item.image3}
                    />
                    <Text
                      style={{
                        left: 18,
                        fontSize: 13,
                        bottom: 2,
                        color: '#A6A6A6',
                        fontWeight: '800',
                      }}>
                      {item.kg}
                    </Text>
                  </View>

                  {/* name */}
                  <View
                    style={{
                      width: '90%',
                      height: 36,
                      top: 10,
                      flexDirection: 'column',
                    }}>
                    <Text style={{fontSize: 12, color: '#A6A6A6'}}>
                      {item.name}
                    </Text>

                    <Text
                      numberOfLines={1}
                      ellipsizeMode="tail"
                      style={{
                        fontSize: 12,
                        color: '#212121',
                        fontWeight: '700',
                      }}>
                      {item.detail}
                    </Text>
                  </View>

                  {/* Button */}
                  <TouchableOpacity
                    style={{
                      width: '105%',
                      height: 35,
                      borderWidth: 1,
                      borderColor: '#DA5466',
                      borderRadius: 8,
                      top: 19,
                      alignSelf: 'center',
                      flexDirection:'row'
                    }}>
                    <Text
                      style={{
                        fontSize: 12,
                        color: '#DA5466',
                        textAlign: 'center',
                        top: 6,
                        fontWeight: '400',
                        left:10
                      }}>
                      €5.00 | €21.00/kg
                    </Text>

                    <Image style={{width:15, height:15, alignSelf:'center', left:25}} source={require('../assets/cartnew.png')}/>
                  </TouchableOpacity>
                </View>
              </View>
            )}

        </View>
      </View>
    );
  };

  return (
    <FlatList
      horizontal
      data={DATA2}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      showsHorizontalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({});
export default Categories_new_product_props;

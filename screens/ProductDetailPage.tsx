import React from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import {Image} from 'react-native-elements';
import DropDownProduct from '../props/DropDownProduct';


const ProductDetailPage = ({navigation}: any) => {
  return (
   
     <View
      style={{
        flex: 1,
        justifyContent: 'center',
        backgroundColor: 'white',
        alignContent: 'center',
      }}>
     
        <View style={{width: '100%', height: 50, backgroundColor: 'white'}}>
          <View
            style={{
              width: 355,
              height: 40,
              backgroundColor: 'white',
              alignSelf: 'center',
              flexDirection: 'row',
            }}>
            <TouchableOpacity onPress={() => navigation.navigate('Home')}
              style={{width: 40, height: 40, backgroundColor: 'white', top:5}}>
              <Image
                style={{height: 24, width: 24, margin: 6}}
                source={require('../assets/quotesImage/backpress.png')}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                position: 'absolute',
                right: 50,
                
                top: 0,
                backgroundColor:'white', 
              }}>
              <Image
                style={{width: 45, height: 45,}}
                source={require('../assets/quotesImage/notification.png')}
              />
            </TouchableOpacity>

            <TouchableOpacity
              style={{position: 'absolute', right: 0, top:5}}>
              <Image
                style={{width: 40, height: 40}}
                source={require('../assets/orders/Cart.png')}
              />
            </TouchableOpacity>
          </View>
        </View>

<ScrollView nestedScrollEnabled={true} bounces={false} contentContainerStyle={{flexGrow: 1, minHeight:'275%',}}>
         <View style={{width: '100%',  backgroundColor: 'white',  top:0}}>
          <View
            style={{
              width: '95%',
              height: 391,
              backgroundColor: '#fff',
              top: 10,
              left: 0,
              borderRadius: 10,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,

              elevation: 10,
              alignSelf: 'center',
            }}>
            <View
              style={{
                width: 135,
                height: 26,
                backgroundColor: 'white',
                top: 18,
                left: 27,
                flexDirection: 'row',
              }}>
              <View
                style={{
                  width: 41,
                  height: 26,
                  borderRadius: 24,
                  borderWidth: 1,
                  backgroundColor: '#FCD965',
                  borderColor: '#FFCA1B',
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    color: 'white',
                    textAlign: 'center',
                    lineHeight: 18,
                    fontWeight: '400',
                    top: 2,
                  }}>
                  new
                </Text>
              </View>

              <View
                style={{
                  width: 90,
                  height: 26,
                  borderRadius: 24,
                  borderWidth: 1,
                  borderColor: '#DA5466',
                  backgroundColor: '#DA5466',
                  position: 'absolute',
                  right: 0,
                }}>
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '400',
                    color: 'white',
                    lineHeight: 18,
                    textAlign: 'center',
                    top: 2,
                  }}>
                  special offer
                </Text>
              </View>
            </View>

            <Image
              style={{
                width: 335,
                height: 335,
                alignSelf: 'center',
                top: 20,
                left: 15,
              }}
              source={require('../assets/productDetail/image.png')}
            />
          </View>

          <View
            style={{
              width: '95%',
              height: 187,
              backgroundColor: '#fff',
              top: 20,
              left: 0,
              borderRadius: 10,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,

              elevation: 10,
              alignSelf: 'center',
            }}>
            <View
              style={{
                width: 320,
                height: 147,
                backgroundColor: 'white ',
                alignSelf: 'center',
                top: 20,
              }}>
              <View
                style={{
                  height: 79,
                  backgroundColor: 'white',
                  flexDirection: 'column',
                }}>
                <Text
                  style={{
                    fontSize: 14,
                    color: '#757575',
                    fontWeight: '400',
                    lineHeight: 21,
                  }}>
                  Mutti{' '}
                </Text>
                <Text
                  style={{
                    fontSize: 16,
                    color: '#212121',
                    fontWeight: '500',
                    lineHeight: 24,
                  }}>
                  Polpa di san marziano del modena due{'\n'}torri
                </Text>
              </View>

              <View
                style={{
                  height: 24,
                  backgroundColor: 'white',
                  top: 10,
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    width: 108.2,
                    height: 24,
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#757575',
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{
                      width: 13.2,
                      height: 13.2,
                      marginTop: 5,
                      marginLeft: 5,
                    }}
                    source={require('../assets/productDetail/material.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      lineHeight: 18,
                      fontWeight: '400',
                      color: '#757575',
                      left: 0,
                      top: 1,
                    }}>
                    4.1 kg per unit
                  </Text>
                </View>

                <View
                  style={{
                    width: 115,
                    height: 24,
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#757575',
                    left: 15,
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{width: 12, height: 12, marginTop: 5, marginLeft: 5}}
                    source={require('../assets/productDetail/Product.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      lineHeight: 18,
                      fontWeight: '400',
                      color: '#757575',
                      textAlign: 'center',
                      top: 2,
                      left: 5,
                    }}>
                    4 bags per ctn
                  </Text>
                </View>

                <View
                  style={{
                    width: 58,
                    height: 24,
                    borderColor: '#757575',
                    borderRadius: 3,
                    borderWidth: 1,
                    left: 30,
                  }}>
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      lineHeight: 18,
                      fontWeight: '400',
                      textAlign: 'center',
                      top: 2,
                    }}>
                    MUT500
                  </Text>
                </View>
              </View>

              <View
                style={{
                  width: 193,
                  height: 24,
                  backgroundColor: 'white',
                  position: 'absolute',
                  bottom: 0,
                  flexDirection: 'row',
                }}>
                <View
                  style={{
                    width: 132,
                    height: 24,
                    borderWidth: 1,
                    borderRadius: 3,
                    borderColor: '#757575',
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{width: 15, height: 15, marginTop: 4, left: 5}}
                    source={require('../assets/productDetail/code.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      lineHeight: 18,
                      fontWeight: '400',
                      textAlign: 'center',
                      top: 2,
                      left: 0,
                    }}>
                    123456789123456
                  </Text>
                </View>

                <View
                  style={{
                    width: 51,
                    height: 24,
                    borderWidth: 1,
                    borderRadius: 3,
                    borderColor: '#757575',
                    flexDirection: 'row',
                    left: 10,
                  }}>
                  <Image
                    style={{width: 12, height: 12, marginTop: 5, left: 2}}
                    source={require('../assets/productDetail/temp.png')}
                  />
                  <Text
                    style={{
                      fontSize: 12,
                      color: '#757575',
                      lineHeight: 18,
                      fontWeight: '400',
                      textAlign: 'center',
                      top: 2,
                      left: 5,
                    }}>
                    -4°C
                  </Text>
                </View>
              </View>
            </View>
          </View>

         <View style={{}}>
         <DropDownProduct />
         </View>


          {/* <View
            style={{
              width: '95%',
              height: 380,
              backgroundColor: '#fff',
              top: 40,
              left: 0,
              borderRadius: 10,
              shadowColor: '#000',
              shadowOffset: {width: 1, height: 2},
              shadowOpacity: 0.25,

              elevation: 10,
              alignSelf: 'center',
            }}>
            
            <DropDownProduct />
          </View> */}

          {/* <View style={{height: 150, top:100, width:'94%',  left:8, backgroundColor:'white'}}>
            <View style={{flexDirection: 'row', width: '100%', height: 40, backgroundColor:'orange'}}>
              <Text style={{fontSize: 18,
                    color: '#000000',
                    position: 'absolute',
                    top: 4,
                    left: 20, textAlign:'center'}}>
                        Used For
              </Text>

            </View>

          </View> */}

         


        </View>

        </ScrollView>
     
    </View>
   
  );
};
export default ProductDetailPage;

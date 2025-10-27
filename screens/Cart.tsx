import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Dimensions} from 'react-native';
import {Image} from 'react-native-elements';
import AddToCart from '../props/AddToCart';
import AddedToCartModal from '../props/AddedToCartModal';

const {width, height} = Dimensions.get('window');

const Cart = ({navigation}: any) => {
  const [modalVisible, setModalVisible] = useState(false);

  const closeModal = () => {
    setModalVisible(false);
  };

  const toggleContinueModal = () => {
    setModalVisible(!modalVisible);
  };

  const modalWidth = width * 1;
  const modalHeight = height * 0.4;

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
      }}>
      <View
        style={{
          width: '100%',
          height: 95,
          backgroundColor: 'white',
          position: 'absolute',
          top: 40,
        }}>
        <View
          style={{
            width: '90%',
            height: 40,
            backgroundColor: 'white',
            alignSelf: 'center',
            flexDirection: 'row',
          }}>
          <Text
            style={{
              fontSize: 25,
              color: '#111827',
              fontWeight: '900',
              textAlign: 'left',
            }}>
            Add to Cart
          </Text>
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{position: 'absolute', right: 0, top: -5}}>
            <Image
              style={{width: 50, height: 50}}
              source={require('../assets/cross.png')}
            />
          </TouchableOpacity>
        </View>

        <View
          style={{
            width: '90%',
            height: 40,
            backgroundColor: 'white',
            alignSelf: 'center',
            position: 'absolute',
            bottom: 0,
          }}>
          <Text
            style={{
              fontSize: 14,
              color: '#272728',
              lineHeight: 19.6,
              fontWeight: '400',
            }}>
            Products will automatically be sorted into a {'\n'}dedicated
            sub-cart for each supplier.
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: 190,
          backgroundColor: 'white',
          position: 'absolute',
          top: 340,
        }}>
        <View
          style={{
            width: '100%',
            height: 155,
            backgroundColor: 'white',
            alignSelf: 'center',
            position: 'absolute',
            top: 35,
          }}>
          <AddToCart />
        </View>

        <View
          style={{
            width: '100%',
            height: 50,
            backgroundColor: 'white',
            position: 'absolute',
            bottom: 160,
          }}>
          <View
            style={{
              width: '85%',
              height: 25,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            <Text
              style={{
                fontSize: 20,
                fontWeight: '400',
                color: '#272728',
                position: 'absolute',
                top: 10,
              }}>
              Quantity
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: 170,
          backgroundColor: 'white',
          position: 'absolute',
          top: 150,
          flexDirection: 'column',
        }}>
        <View
          style={{
            width: '100%',
            height: 72,
            backgroundColor: 'white',
            borderBottomWidth: 1,
            borderBottomColor: '#EBE9E9',
            borderTopColor: '#EBE9E9',
            borderTopWidth: 1,
          }}>
          <View
            style={{
              width: '85%',
              height: 70,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            <View
              style={{
                width: 50,
                height: 50,
                borderWidth: 1,
                borderColor: 'white',
                borderRadius: 40,
                position: 'absolute',
                top: 10,
                shadowColor: '#000',
                shadowOffset: {width: 1, height: 2},
                shadowOpacity: 0.25,
                shadowRadius: 10,
                elevation: 8,
                backgroundColor: 'white',
              }}>
              <Image
                style={{width: 48, height: 48, right: 12}}
                source={require('../assets/WhatsApp.png')}
              />
            </View>

            <View
              style={{
                width: 111,
                height: 30,
                backgroundColor: 'white',
                position: 'absolute',
                left: 65,
                top: 16,
                flexDirection: 'column',
              }}>
              <Text style={{fontSize: 12, color: '#757575', fontWeight: '400'}}>
                Supplier
              </Text>

              <Text style={{fontSize: 14, color: '#212121', fontWeight: '600'}}>
                Carmelo Abela
              </Text>
            </View>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            height: 98,
            borderBottomColor: '#EBE9E9',
            borderBottomWidth: 1,
          }}>
          <View
            style={{
              width: '85%',
              height: 97,
              backgroundColor: 'white',
              alignSelf: 'center',
              flexDirection: 'row',
              right: 5,
            }}>
            <Image
              style={{width: 60, height: 60, marginTop: 18}}
              source={require('../assets/Frames.png')}
            />
            <View
              style={{
                width: 242,
                height: 96,
                backgroundColor: 'white',
                position: 'absolute',
                // right: 65,
                left: 70,
                flexDirection: 'column',
              }}>
              <Text
                style={{
                  fontSize: 12,
                  fontWeight: '400',
                  color: '#757575',
                  position: 'absolute',
                  top: 5,
                }}>
                Product
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  color: '#212121',
                  fontWeight: '500',
                  position: 'absolute',
                  top: 20,
                }}>
                Polpa di san marziano del due torri de la modena
              </Text>

              <View
                style={{
                  width: '85%',
                  height: 25,
                  backgroundColor: 'white',
                  position: 'absolute',
                  bottom: 5,
                  left: 0,
                  flexDirection: 'row',
                  alignSelf: 'center',
                }}>
                <View
                  style={{
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#EBE9E9',
                    width: 70,
                    flexDirection: 'row',
                  }}>
                  <Image
                    style={{width: 15, height: 15, marginTop: 3}}
                    source={require('../assets/Box1.png')}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#757575',
                      fontWeight: '400',
                      marginLeft: 5,
                      marginTop: 0,
                    }}>
                    3 bags
                  </Text>
                </View>

                <View
                  style={{
                    borderRadius: 3,
                    borderWidth: 1,
                    borderColor: '#EBE9E9',
                    width: 130,
                    height: 25,
                    flexDirection: 'row',
                    alignSelf: 'center',
                    position: 'absolute',
                    left: 80,
                  }}>
                  <Image
                    style={{width: 12, height: 12, marginTop: 5}}
                    source={require('../assets/Vector1.png')}
                  />
                  <Text
                    style={{
                      fontSize: 14,
                      color: '#757575',
                      fontWeight: '400',
                      marginLeft: 5,
                      marginTop: 1,
                    }}>
                    4.1 kg (per unit)
                  </Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          height: 100,
          backgroundColor: 'white',
          position: 'absolute',
          bottom: 120,
          flexDirection: 'column',
        }}>
        <View
          style={{
            flexDirection: 'row',
            width: '85%',
            height: 46,
            backgroundColor: 'white',
            alignSelf: 'center',
          }}>
          <Text
            style={{
              fontSize: 16,
              color: '#272728',
              fontWeight: '400',
              position: 'absolute',
              top: 10,
            }}>
            Quantity
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: '#272728',
              fontWeight: '400',
              position: 'absolute',
              right: 0,
              top: 10,
            }}>
            €5.15 x 100 Cartons
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            width: '85%',
            height: 46,
            backgroundColor: 'white',
            alignSelf: 'center',
          }}>
          <Text
            style={{
              fontSize: 16,
              color: '#272728',
              fontWeight: '400',
              position: 'absolute',
              top: 10,
            }}>
            Subtotal
          </Text>

          <Text
            style={{
              fontSize: 16,
              color: '#272728',
              fontWeight: '400',
              position: 'absolute',
              right: 0,
              top: 10,
            }}>
            €14,045
          </Text>
        </View>
      </View>

      <View style={{position: 'absolute', bottom: 40, width: '100%'}}>
        <TouchableOpacity
          onPress={toggleContinueModal}
          style={{
            width: '85%',
            height: 50,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: '#176C37',
            alignSelf: 'center',
            backgroundColor: '#F4F8F5',
          }}>
          <Text
            style={{
              color: '#297948',
              fontSize: 15,
              fontWeight: '700',
              textAlign: 'center',
              top: 10,
            }}>
            Continue
          </Text>
        </TouchableOpacity>

        <AddedToCartModal isVisible={modalVisible} onClose={closeModal} />
      </View>
    </View>
  );
};
export default Cart;

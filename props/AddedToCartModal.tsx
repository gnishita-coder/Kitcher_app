import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Image, Alert} from 'react-native';
import Modal from 'react-native-modal';
import {useNavigation} from '@react-navigation/native';
import axios from 'axios';

type ProductData = {
  supplier_id: number;
  product_id: number;
  quantity: number;
  unit: string;
  price: number;
  total: number;
  vat: number;
  vat_total: number;
};

type AddedToCartModalProps = {
  isVisible: boolean;
  onClose: () => void;
  productData: ProductData;
  closeAddToCart: () => void;
};

const AddedToCartModal = ({
  isVisible,
  onClose,
  productData,
  closeAddToCart,
}: AddedToCartModalProps) => {
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();

  const goToCart = () => {
    navigation.navigate('Cart2');
  };

  const goHome = () => {
    onClose();

    closeAddToCart();
  };

  return (
    <View>
      <View>
        <Modal
          isVisible={isVisible}
          onBackdropPress={onClose}
          animationIn="bounceInUp"
          animationOut="bounceOutDown"
          animationInTiming={900}
          animationOutTiming={500}
          backdropOpacity={0.5}
          backdropColor="rgba(0, 0, 0, 0.2)"
          style={{margin: 0}}>
          <View style={{flex: 1, justifyContent: 'flex-end', margin: 0}}>
            <View
              style={{
                backgroundColor: 'white',
                paddingTop: 12,
                paddingHorizontal: 12,
                borderTopRightRadius: 20,
                borderTopLeftRadius: 20,
                minHeight: 320,
                paddingBottom: 20,
              }}>
              <View
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                <View style={{alignItems: 'center'}}>
                  <Image source={require('../assets/Line.png')} />
                </View>
                <View
                  style={{
                    height: 95,
                    width: '110%',
                    backgroundColor: 'white',
                    marginTop: 30,
                  }}>
                  <View
                    style={{
                      height: 40,
                      width: '85%',
                      backgroundColor: 'white',
                      left: 30,
                      flexDirection: 'row',
                    }}>
                    {/* <TouchableOpacity
                    onPress={onClose}
                    style={{position: 'absolute', right: 0, width:30, height:30}}>
                    <Image source={require('../assets/cross.png')} />
                  </TouchableOpacity> */}
                    <Text
                      style={{
                        fontSize: 25,
                        color: '#111827',
                        position: 'absolute',
                        top: -5,

                        fontWeight: 'bold',
                      }}>
                      Added to Cart
                    </Text>
                  </View>

                  <View
                    style={{
                      height: 42,
                      width: '85%',
                      backgroundColor: 'white',
                      position: 'absolute',
                      left: 30,
                      top: 50,
                    }}>
                    <Text
                      style={{
                        fontWeight: '400',
                        fontSize: 14,
                        color: '#272728',
                        lineHeight: 19.6,
                      }}>
                      This product has been successfully added to your cart.
                    </Text>
                  </View>

                  <View
                    style={{
                      height: 140,
                      width: '100%',
                      position: 'absolute',
                      top: 100,
                      flexDirection: 'column',
                    }}>
                    {isVisible && (
                      <TouchableOpacity
                        onPress={goToCart}
                        style={{
                          height: 48,
                          width: '80%',
                          borderRadius: 10,
                          borderWidth: 1,
                          borderColor: '#297948',
                          alignSelf: 'center',
                          marginTop: 25,
                          backgroundColor: '#EFF5F1',
                        }}>
                        <Text
                          style={{
                            fontSize: 14,
                            color: '#297948',
                            fontWeight: '700',
                            lineHeight: 19.6,
                            textAlign: 'center',
                            top: 12,
                          }}>
                          Proceed to Cart
                        </Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      onPress={goHome}
                      style={{
                        height: 48,
                        width: '80%',
                        borderRadius: 10,
                        borderWidth: 1,
                        borderColor: '#297948',
                        alignSelf: 'center',
                        marginTop: 15,
                        backgroundColor: '#EFF5F1',
                      }}>
                      <Text
                        style={{
                          fontSize: 14,
                          color: '#297948',
                          fontWeight: '700',
                          lineHeight: 19.6,
                          textAlign: 'center',
                          top: 12,
                        }}>
                        Continue Browsing
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </View>
  );
};
export default AddedToCartModal;

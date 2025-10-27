import React, {forwardRef, useImperativeHandle, useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import {Image} from 'react-native-elements';
import {useNavigation} from '@react-navigation/native';
import Cart_BottomSheet_5 from '../screens/Cart_BottomSheet_5';
import Cart_BottomSheet_3 from '../screens/Cart_BottomSheet_3';

import Cart_BottomSheet_4 from '../screens/Cart_BottomSheet_4';
import Cart_BottomSheet_1 from '../screens/Cart_BottomSheet_1';
import Cart_BottomSheet_2 from '../screens/Cart_BottomSheet_2';

interface Member {
  id: number;
  first_name: string;
  last_name: string;
  fullname: string;
}

const Cart_BottomSheet = forwardRef(
  ({supplier_id, setValidationPassed}: any, ref) => {
    const [isVisible1, setIsVisible1] = useState(false);
    const [isVisible2, setIsVisible2] = useState(false);
    const [isVisible3, setIsVisible3] = useState(false);
    const [isVisible4, setIsVisible4] = useState(false);
    const [isVisible5, setIsVisible5] = useState(false);
    const [displayedAddress, setDisplayedAddress] = useState('');
    const [addressSelected, setAddressSelected] = useState(false);
    const [selectedNotifiedMembers, setSelectedNotifiedMembers] = useState<
      Member[]
    >([]);
    const [supplierId, setSupplierId] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [validationErrors, setValidationErrors] = useState({
      address: false,
      date: false,
      notify: false,
    });
    console.log('Supplier ID:', supplier_id);

    // useImperativeHandle(ref, () => ({
    //   validateSelections: () => {
    //     const addressValid = addressSelected;
    //     const dateValid = !!selectedDate;
    //     const notifyValid = selectedNotifiedMembers.length > 0;

    //     setValidationErrors({
    //       address: !addressValid,
    //       date: !dateValid,
    //       notify: !notifyValid,
    //     });
    //     setValidationPassed(addressValid && dateValid && notifyValid);
    //   },
    // }));


    useImperativeHandle(ref, () => ({
      validateSelections: () => {
        const addressValid = addressSelected;
        const dateValid = !!selectedDate;
        const notifyValid = selectedNotifiedMembers.length > 0;
    
        setValidationErrors({
          address: !addressValid,
          date: !dateValid,
          notify: !notifyValid,
        });
    
       
        const isValid = addressValid && dateValid && notifyValid;
        setValidationPassed(isValid);
        
       
        return isValid;
      },
    }));
    

    const navigation = useNavigation();

    return (
      <ScrollView>
        <View style={{marginTop: 20}}>
          <View
            style={{
              width: '95%',
              height: 300,

              alignSelf: 'center',
              borderRadius: 10,
              elevation: 5,
              shadowColor: '#000',
              shadowOffset: {width: 0, height: 0},
              shadowOpacity: 0.1,
              shadowRadius: 5,
              bottom: 20,
            }}>
            {/* 1       */}
            <TouchableWithoutFeedback
              title="Cart_BottomSheet_1"
              onPress={() => setIsVisible1(true)}>
              <View
                style={{
                  width: '100%',
                  height: 60,
                  backgroundColor: 'white',
                  shadowColor: '#000',
                  shadowOffset: {width: 1, height: 1},
                  shadowOpacity: 0.4,
                  shadowRadius: 2,
                  elevation: 3,
                  alignSelf: 'center',
                  borderTopLeftRadius: 10,
                  borderTopRightRadius: 10,

                  borderBottomWidth: 1,
                  borderBottomColor: '#EAEFF2',
                }}>
                <View
                  style={{
                    width: '90%',
                    height: 60,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    flexDirection: 'row',
                    borderBottomWidth: 1,
                    borderBottomColor: '#EAEFF2',
                  }}>
                  <Image
                    style={{
                      width: 26,
                      height: 26,
                      left: 0,
                      top: 16,
                      tintColor: addressSelected ? 'green' : 'gray',
                    }}
                    source={require('../assets/location.png')}
                  />

                  <Text
                    numberOfLines={1}
                    style={{
                      // width:'90%',
                      fontSize: 14,
                      fontWeight: '400',
                      color: '#424242',
                      textAlign: 'center',
                      left: 10,
                      top: 19,
                    }}>
                    {displayedAddress || 'Pick a delivery address'}
                  </Text>
                  {validationErrors.address && !addressSelected && (
                    <Text
                      style={{
                        color: 'red',
                        marginTop: 40,
                        marginLeft: -133,
                        fontSize: 13,
                      }}>
                      Require
                    </Text>
                  )}
                </View>
              </View>
            </TouchableWithoutFeedback>

            <Cart_BottomSheet_1
              isVisible={isVisible1}
              setIsVisible={setIsVisible1}
              setDisplayedAddress={setDisplayedAddress}
              setAddressSelected={setAddressSelected}
            />

            {/* 2       */}
            <TouchableWithoutFeedback
              title="Cart_BottomSheet_2"
              onPress={() => setIsVisible2(true)}>
              <View
                style={{
                  width: '100%',
                  height: 60,
                  backgroundColor: 'white',
                  borderBottomWidth: 2,
                  borderBottomColor: '#EAEFF2',
                }}>
                <View
                  style={{
                    width: '90%',
                    height: 60,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    flexDirection: 'row',
                    borderBottomWidth: 2,
                    borderBottomColor: '#EAEFF2',
                  }}>
                  <Image
                    style={{
                      width: 25,
                      height: 25,
                      marginLeft: 2,
                      top: 18,
                      tintColor: selectedDate ? 'green' : 'gray',
                    }}
                    source={require('../assets/cart/Action.png')}
                  />

                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '400',
                      color: '#424242',
                      textAlign: 'center',
                      left: 10,
                      top: 20,
                    }}>
                    {/* Pick a delivery date */}
                    {selectedDate ? selectedDate : 'Pick a delivery date'}
                  </Text>
                  {!selectedDate && validationErrors.date && (
                    <Text
                      style={{
                        color: 'red',
                        marginTop: 40,
                        marginLeft: -110,
                        fontSize: 13,
                      }}>
                      Require
                    </Text>
                  )}
                </View>
              </View>
            </TouchableWithoutFeedback>
            <Cart_BottomSheet_2
              isVisible={isVisible2}
              setIsVisible={setIsVisible2}
              icon={require('../assets/cross.png')}
              setSelectedDate={setSelectedDate}
              supplier_id={supplier_id}
              selectedAddressId={selectedAddressId}
            />

            {/* 3   Notify    */}
            <TouchableWithoutFeedback
              title="Cart_BottomSheet_3"
              onPress={() => setIsVisible3(true)}>
              <View
                style={{
                  width: '100%',
                  height: 60,
                  backgroundColor: 'white',
                  borderBottomWidth: 2,
                  borderBottomColor: '#EAEFF2',
                }}>
                <View
                  style={{
                    width: '90%',
                    height: 60,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    flexDirection: 'row',
                    borderBottomWidth: 2,
                    borderBottomColor: '#EAEFF2',
                  }}>
                  <Image
                    style={{
                      width: 25,
                      height: 26,
                      marginLeft: 2,
                      top: 18,
                      tintColor:
                        selectedNotifiedMembers.length > 0 ? 'green' : 'black',
                    }}
                    source={require('../assets/cart/wrapper.png')}
                  />

                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 14,
                      fontWeight: '400',
                      color: '#424242',
                      textAlign: 'center',
                      left: 9,
                      top: 20,
                    }}>
                    {/* Who should be notified? */}
                    {selectedNotifiedMembers.length > 0
                      ? selectedNotifiedMembers
                          .map(member => member.fullname)
                          .join(', ')
                      : 'Who should be notified?'}
                  </Text>
                  {validationErrors.notify &&
                    selectedNotifiedMembers.length === 0 && (
                      <Text
                        style={{
                          color: 'red',
                          marginTop: 40,
                          marginLeft: -139,
                          fontSize: 13,
                        }}>
                        Require
                      </Text>
                    )}
                </View>
              </View>
            </TouchableWithoutFeedback>
            <Cart_BottomSheet_3
              isVisible={isVisible3}
              setIsVisible={setIsVisible3}
              icon={require('../assets/cross.png')}
              setSelectedNotifiedMembers={setSelectedNotifiedMembers}
            />

            {/* 4   Notify    */}
            <TouchableWithoutFeedback
              title="Cart_BottomSheet_4"
             //</View> onPress={() => setIsVisible4(true)}
             >
              <View
                style={{
                  width: '100%',
                  height: 60,
                  backgroundColor: 'white',
                  borderBottomWidth: 2,
                  borderBottomColor: '#EAEFF2',
                }}>
                <View
                  style={{
                    width: '90%',
                    height: 60,
                    backgroundColor: 'white',
                    alignSelf: 'center',
                    flexDirection: 'row',
                    borderBottomWidth: 2,
                    borderBottomColor: '#EAEFF2',
                  }}>
                  <Image
                    style={{
                      width: 25,
                      height: 26,
                      marginLeft: 2,
                      top: 18,
                      tintColor:
                        selectedNotifiedMembers.length > 0 ? 'green' : 'black',
                    }}
                    source={require('../assets/cart/credit.png')}
                  />

                  <Text
                    numberOfLines={1}
                    style={{
                      fontSize: 14,
                      fontWeight: '400',
                      color: '#424242',
                      textAlign: 'center',
                      left: 9,
                      top: 20,
                    }}>
                    {/* Who should be notified? */}
                    {selectedNotifiedMembers.length > 0
                      ? selectedNotifiedMembers
                          .map(member => member.fullname)
                          .join(', ')
                      : ' Payment Method'}
                  </Text>
                  {/* {validationErrors.notify &&
                    selectedNotifiedMembers.length === 0 && (
                      <Text
                        style={{
                          color: 'red',
                          marginTop: 40,
                          marginLeft: -139,
                          fontSize: 13,
                        }}>
                        Require
                      </Text>
                    )} */}
                </View>
              </View>
            </TouchableWithoutFeedback>
            <Cart_BottomSheet_4
              isVisible={isVisible4}
              setIsVisible={setIsVisible4}
              icon={require('../assets/cross.png')}
              setSelectedNotifiedMembers={setSelectedNotifiedMembers}
            />

            {/* 5   message item    */}
            <View style={{overflow: 'hidden', paddingBottom: 5}}>
              <TouchableOpacity
                title="Cart_BottomSheet_5"
                onPress={() => setIsVisible5(true)}>
                <View
                  style={{
                    width: '100%',
                    height: 60,
                    backgroundColor: 'white',

                    shadowColor: '#000',
                    shadowOffset: {width: 1, height: 1},
                    shadowOpacity: 0.4,
                    shadowRadius: 2,
                    elevation: 3,
                    alignSelf: 'center',
                    borderBottomRightRadius: 10,
                    borderBottomLeftRadius: 10,
                  }}>
                  <View
                    style={{
                      width: '90%',
                      height: 60,
                      backgroundColor: 'white',
                      alignSelf: 'center',
                      flexDirection: 'row',
                    }}>
                    <Image
                      style={{width: 24, height: 24, marginLeft: 2, top: 18}}
                      source={require('../assets/cart/Vector.png')}
                    />

                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '400',
                        color: '#424242',
                        textAlign: 'center',
                        left: 11,
                        top: 20,
                      }}>
                      Message (Optional)
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>

              <Cart_BottomSheet_5
                isVisible={isVisible5}
                setIsVisible={setIsVisible5}
                icon={require('../assets/cross.png')}
              />
            </View>
          </View>

          {/* Flatlist */}

          <View style={{marginTop: 15}}>
            <View
              style={{
                width: '100%',
                height: 480,

                alignSelf: 'center',
              }}>
              {/* 1 */}
              <View style={{marginTop: -15}}>
                <View
                  style={{
                    width: '95%',
                    height: 118,
                    backgroundColor: 'white',
                    elevation: 5,
                    shadowColor: '#000',
                    shadowOffset: {width: 1, height: 1},
                    shadowOpacity: 0.4,
                    shadowRadius: 5,
                    flexDirection: 'row',
                    borderRadius: 16,
                    alignSelf: 'center',
                  }}>
                  <View style={{width: 73, height: 89, left: 15, top: 10}}>
                    <Image
                      style={{width: 80, height: 95, resizeMode: 'cover'}}
                      source={require('../assets/cart/pic.png')}
                    />
                  </View>

                  <View
                    style={{
                      width: 166,
                      height: 98,
                      alignSelf: 'center',
                      left: 25,
                      flexDirection: 'column',
                    }}>
                    <View style={{width: 30, height: 18}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '400',
                        }}>
                        Mutti
                      </Text>
                    </View>

                    <View style={{width: 166, height: 36}}>
                      <Text
                        style={{
                          lineHeight: 18,
                          fontSize: 12,
                          color: '#212121',
                          fontWeight: '500',
                        }}>
                        Polpa di san marziano del modena due torri
                      </Text>
                    </View>

                    <View style={{width: 51, height: 18, top: 5}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '500',
                        }}>
                        Subtotal
                      </Text>
                    </View>

                    <View style={{width: 185, height: 21, top: 5}}>
                      <Text
                        style={{
                          fontSize: 15,
                          color: '#212121',
                          fontWeight: '400',
                        }}>
                        €5.00 x 100 units | €500.00
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      width: 88,
                      height: 40,
                      top: 10,
                      left: 30,
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 1,
                        flexDirection: 'column',
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 12,
                        }}
                        source={require('../assets/cart/dust.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Remove
                      </Text>
                    </View>

                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 8,
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 13,
                        }}
                        source={require('../assets/cart/edit1.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Edit
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* 2 */}
              <View style={{marginTop: 5}}>
                <View
                  style={{
                    width: '95%',
                    height: 118,
                    backgroundColor: 'white',
                    elevation: 5,
                    shadowColor: '#000',
                    shadowOffset: {width: 1, height: 1},
                    shadowOpacity: 0.4,
                    shadowRadius: 5,
                    flexDirection: 'row',
                    borderRadius: 16,
                    alignSelf: 'center',
                  }}>
                  <View style={{width: 73, height: 89, left: 15, top: 10}}>
                    <Image
                      style={{width: 80, height: 95, resizeMode: 'cover'}}
                      source={require('../assets/cart/pic.png')}
                    />
                  </View>

                  <View
                    style={{
                      width: 166,
                      height: 98,
                      alignSelf: 'center',
                      left: 25,
                      flexDirection: 'column',
                    }}>
                    <View style={{width: 30, height: 18}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '400',
                        }}>
                        Mutti
                      </Text>
                    </View>

                    <View style={{width: 166, height: 36}}>
                      <Text
                        style={{
                          lineHeight: 18,
                          fontSize: 12,
                          color: '#212121',
                          fontWeight: '500',
                        }}>
                        Polpa di san marziano del modena due torri
                      </Text>
                    </View>

                    <View style={{width: 51, height: 18, top: 5}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '500',
                        }}>
                        Subtotal
                      </Text>
                    </View>

                    <View style={{width: 185, height: 21, top: 5}}>
                      <Text
                        style={{
                          fontSize: 15,
                          color: '#212121',
                          fontWeight: '400',
                        }}>
                        €5.00 x 100 units | €500.00
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      width: 88,
                      height: 40,
                      top: 10,
                      left: 30,
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 1,
                        flexDirection: 'column',
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 12,
                        }}
                        source={require('../assets/cart/dust.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Remove
                      </Text>
                    </View>

                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 8,
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 13,
                        }}
                        source={require('../assets/cart/edit1.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Edit
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* 3 */}
              <View style={{marginTop: 5}}>
                <View
                  style={{
                    width: '95%',
                    height: 118,
                    backgroundColor: 'white',
                    elevation: 5,
                    shadowColor: '#000',
                    shadowOffset: {width: 1, height: 1},
                    shadowOpacity: 0.4,
                    shadowRadius: 5,
                    flexDirection: 'row',
                    borderRadius: 16,
                    alignSelf: 'center',
                  }}>
                  <View style={{width: 73, height: 89, left: 15, top: 10}}>
                    <Image
                      style={{width: 80, height: 95, resizeMode: 'cover'}}
                      source={require('../assets/cart/pic.png')}
                    />
                  </View>

                  <View
                    style={{
                      width: 166,
                      height: 98,
                      alignSelf: 'center',
                      left: 25,
                      flexDirection: 'column',
                    }}>
                    <View style={{width: 30, height: 18}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '400',
                        }}>
                        Mutti
                      </Text>
                    </View>

                    <View style={{width: 166, height: 36}}>
                      <Text
                        style={{
                          lineHeight: 18,
                          fontSize: 12,
                          color: '#212121',
                          fontWeight: '500',
                        }}>
                        Polpa di san marziano del modena due torri
                      </Text>
                    </View>

                    <View style={{width: 51, height: 18, top: 5}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '500',
                        }}>
                        Subtotal
                      </Text>
                    </View>

                    <View style={{width: 185, height: 21, top: 5}}>
                      <Text
                        style={{
                          fontSize: 15,
                          color: '#212121',
                          fontWeight: '400',
                        }}>
                        €5.00 x 100 units | €500.00
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      width: 88,
                      height: 40,
                      top: 10,
                      left: 30,
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 1,
                        flexDirection: 'column',
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 12,
                        }}
                        source={require('../assets/cart/dust.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Remove
                      </Text>
                    </View>

                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 8,
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 13,
                        }}
                        source={require('../assets/cart/edit1.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Edit
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* 4 */}
              <View
                style={{overflow: 'hidden', paddingBottom: 5, marginTop: 5}}>
                <View
                  style={{
                    width: '95%',
                    height: 118,
                    backgroundColor: 'white',
                    elevation: 5,
                    shadowColor: '#000',
                    shadowOffset: {width: 1, height: 1},
                    shadowOpacity: 0.4,
                    shadowRadius: 5,
                    flexDirection: 'row',
                    borderRadius: 16,
                    alignSelf: 'center',
                  }}>
                  <View style={{width: 73, height: 89, left: 15, top: 10}}>
                    <Image
                      style={{width: 80, height: 95, resizeMode: 'cover'}}
                      source={require('../assets/cart/pic.png')}
                    />
                  </View>

                  <View
                    style={{
                      width: 166,
                      height: 98,
                      alignSelf: 'center',
                      left: 25,
                      flexDirection: 'column',
                    }}>
                    <View style={{width: 30, height: 18}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '400',
                        }}>
                        Mutti
                      </Text>
                    </View>

                    <View style={{width: 166, height: 36}}>
                      <Text
                        style={{
                          lineHeight: 18,
                          fontSize: 12,
                          color: '#212121',
                          fontWeight: '500',
                        }}>
                        Polpa di san marziano del modena due torri
                      </Text>
                    </View>

                    <View style={{width: 51, height: 18, top: 5}}>
                      <Text
                        style={{
                          fontSize: 12,
                          color: '#757575',
                          fontWeight: '500',
                        }}>
                        Subtotal
                      </Text>
                    </View>

                    <View style={{width: 185, height: 21, top: 5}}>
                      <Text
                        style={{
                          fontSize: 15,
                          color: '#212121',
                          fontWeight: '400',
                        }}>
                        €5.00 x 100 units | €500.00
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      width: 88,
                      height: 40,
                      top: 10,
                      left: 30,
                      flexDirection: 'row',
                    }}>
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 1,
                        flexDirection: 'column',
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 12,
                        }}
                        source={require('../assets/cart/dust.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Remove
                      </Text>
                    </View>

                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: 11,
                        borderWidth: 1,
                        borderColor: '#424242',
                        left: 8,
                      }}>
                      <Image
                        style={{
                          width: 13,
                          height: 13,
                          alignSelf: 'center',
                          marginTop: 5,
                          left: 13,
                        }}
                        source={require('../assets/cart/edit1.png')}
                      />

                      <Text
                        style={{
                          fontSize: 8,
                          color: '#424242',
                          fontWeight: '400',
                          textAlign: 'center',
                          top: 1,
                        }}>
                        Edit
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    );
  },
);

export default Cart_BottomSheet;

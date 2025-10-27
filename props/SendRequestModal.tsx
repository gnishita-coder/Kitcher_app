import React, {useEffect, useState} from 'react';
import {View, Text, TouchableOpacity, Image, Alert} from 'react-native';
import Modal from 'react-native-modal';
import AlertBox from './AlertBox';
import {useNavigation} from '@react-navigation/native';

const SendRequestModal = ({
  isVisible,
  onClose,
  message,
  error,
  responseData,
}: any) => {
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const navigation = useNavigation();


  const handleNavigate = () => {
    console.log('Navigating to Home');
    navigation.navigate('Home');
  };

  const handleViewQuotes = () => {
    navigation.navigate('Quotes');
    onClose();
  };

  useEffect(() => {
    if (message) {
      const responseText = responseData
        ? `Response: ${JSON.stringify(responseData)}`
        : '';
      setAlertMessage(
        `You have successfully requested a quote. ${responseText}`,
      );
      setShowAlert(false);
    }
    if (error) {
      setAlertMessage(error);
      setShowAlert(true);
    }
  }, [message, error, responseData]);

  const handleAlertClose = () => {
    setShowAlert(false);
    onClose();
  };

  return (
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
              minHeight: 290,
              paddingBottom: 20,
            }}>
            <View
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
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
                  <TouchableOpacity
                    onPress={onClose}
                    style={{position: 'absolute', right: 0}}>
                    <Image source={require('../assets/cross.png')} />
                  </TouchableOpacity>
                  <Text
                    style={{
                      fontSize: 25,
                      color: '#111827',
                      position: 'absolute',
                      top: 5,
                      fontWeight: '700',
                    }}>
                    Request Sent
                  </Text>
                </View>

                <View
                  style={{
                    height: 45,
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
                    We'll notify you once the suppliers responds with{'\n'} a
                    quote.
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
             
                  <TouchableOpacity
                    onPress={handleNavigate}
                    style={{
                      height: 48,
                      width: '80%',
                      borderRadius: 10,
                      borderWidth: 1,
                      borderColor: '#DA5466',
                      alignSelf: 'center',
                      marginTop: 10,
                      backgroundColor: '#FCF4F5',
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: '#DA5466',
                        fontWeight: '700',
                        lineHeight: 19.6,
                        textAlign: 'center',
                        top: 12,
                      }}>
                      Continue Browsing
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={handleViewQuotes}
                    style={{
                      height: 48,
                      width: '80%',
                      borderRadius: 10,
                      borderWidth: 1,
                      borderColor: '#DA5466',
                      alignSelf: 'center',
                      marginTop: 20,
                      backgroundColor: '#FCF4F5',
                    }}>
                    <Text
                      style={{
                        fontSize: 14,
                        color: '#DA5466',
                        fontWeight: '700',
                        lineHeight: 19.6,
                        textAlign: 'center',
                        top: 12,
                      }}>
                      View Quotes
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      <AlertBox
        isVisible={showAlert}
        onClose={handleAlertClose}
        message={alertMessage}
      />
    </View>
  );
};
export default SendRequestModal;

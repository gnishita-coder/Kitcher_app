import React, { useState } from 'react';
import {View, Text, Dimensions} from 'react-native';
import Modal from 'react-native-modal';

const {width, height} = Dimensions.get('window');

const ButtonQuoteModal = () => {

    const [isModalVisible, setModalVisible] = useState(false);

    const toggleModal = () => {
        setModalVisible(!isModalVisible);
      };
  return (
    <View>
     <Modal
              isVisible={isModalVisible}
              onBackdropPress={toggleModal}
              swipeDirection="down"
              onSwipeComplete={toggleModal}
              animationIn="bounceInUp"
              animationOut="bounceOutDown"
              animationInTiming={900}
              animationOutTiming={500}
              backdropOpacity={0.5}
              backdropColor="rgba(0, 0, 0, 0.2)"
              style={{margin: 0}}>
                 <View
                  style={{
                    backgroundColor: 'white',
                    paddingTop: 12,
                    paddingHorizontal: 12,
                    borderTopRightRadius: 20,
                    borderTopLeftRadius: 20,
                    minHeight: 627,
                    paddingBottom: 20,
                  }}>
                     <View
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>

                    </View>

                  </View>

              </Modal>
             
    </View>
  );
};
export default ButtonQuoteModal;

// import React, { useState } from 'react';
// import {View, Text, TouchableOpacity, Image} from 'react-native';
// import Modal from 'react-native-modal';
// import ModalScreen from './ModalScreen';




   
  
// const GetQuote = ({setIsModalVisible,ismodalVisible, toggleModal, navigation}: any) => {

//   return (
//     <View>
//     <Modal
//             onBackdropPress={() => setIsModalVisible(false)}
//             isVisible={ismodalVisible}
//             swipeDirection="down"
//             onSwipeComplete={toggleModal}
//             animationIn="bounceInUp"
//             animationOut="bounceOutDown"
//             animationInTiming={900}
//             animationOutTiming={500}
//             backdropTransitionInTiming={1000}
//             backdropTransitionOutTiming={500}
//             style={{justifyContent: 'flex-end', margin: 0}}>
//             <View
//               style={{
//                 backgroundColor: 'white',
//                 paddingTop: 12,
//                 paddingHorizontal: 12,
//                 borderTopRightRadius: 20,
//                 borderTopLeftRadius: 20,
//                 //   minHeight: 300,
//                 height: 285,
//                 paddingBottom: 20,
//               }}>
//               <View
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                 }}>
//                 <View
//                   style={{
//                     width: 134,
//                     height: 2,
//                     backgroundColor: '#E3E3E5',
//                     borderRadius: 5,
//                     position: 'absolute',
//                     top: 12,
//                     left: 121,
//                     alignSelf: 'center',
//                   }}
//                 />
//                 <Text
//                   style={{
//                     fontSize: 25,
//                     color: '#111827',
//                     position: 'absolute',
//                     top: 40,
//                     left: 20,
//                   }}>
//                   Added to Cart
//                 </Text>

//                 <Text
//                   style={{
//                     fontSize: 14,
//                     color: '#272728',
//                     position: 'absolute',
//                     top: 90,
//                     left: 20,
//                   }}>
//                   This product has been successfully added to {'\n'} your cart.
//                 </Text>

               
//                   <TouchableOpacity
//                     style={{
//                       borderRadius: 8,
//                       borderWidth: 1,
//                       width: 320,
//                       height: 48,
//                       alignItems: 'center',
//                       justifyContent: 'center',

//                       borderColor: '#297948',
//                       backgroundColor: '#E9FCE9',
//                       position: 'absolute',
//                       top:140,
//                       left: 25,
//                     }}
//                     onPress={toggleModal}>
//                     <View
//                       style={{
//                         position: 'absolute',
//                       }}>
//                       <Text
//                         style={{
//                           fontSize: 14,
//                           color: '#297948',
//                         }}>Proceed to Cart</Text>
//                     </View>
//                   </TouchableOpacity>

//                   <TouchableOpacity
//                     style={{
//                       borderRadius: 8,
//                       borderWidth: 1,
//                       width: 320,
//                       height: 48,
//                       alignItems: 'center',
//                       justifyContent: 'center',

//                       borderColor: '#297948',
//                       backgroundColor: '#E9FCE9',
//                       position: 'absolute',
//                       top:198,
//                       left: 25,
//                     }}
//                     onPress={toggleModal}>
//                     <View
//                       style={{
//                         position: 'absolute',
//                       }}>
//                       <Text
//                         style={{
//                           fontSize: 14,
//                           color: '#297948',
//                         }}>Continue Browsing</Text>
//                     </View>
//                   </TouchableOpacity>
//                 </View>
//               </View>
            
//           </Modal>


//           {/* <RequestSent ismodalVisible={ismodalVisible} toggleModal={toggleModal}/> */}
//           <ModalScreen ismodalVisible={ismodalVisible} toggleModal={toggleModal} />
          
//           </View>

          


//   );
// };
// export default GetQuote;

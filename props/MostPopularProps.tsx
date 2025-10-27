import React, {useEffect, useState} from 'react';
import {
  Dimensions,
  View,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  DimensionValue,
} from 'react-native';
import {Divider} from 'react-native-paper';


import SendRequestModal from './SendRequestModal';
import GetQuoteModal from './GetQuoteModal';



const {width, height} = Dimensions.get('window');

const DATA3 = [
  {
    id: '1',
    kg: '4.1 kg per unit',
    name: 'Mutti',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/tag.png'),
  },
  {
    id: '2',
    kg: '4.1 kg per unit',
    name: 'Mutti',
    detail: 'Polpa di san marziano del\nmodena due torri',
    image: require('../assets/mutti.png'),
    image2: require('../assets/Icons.png'),
    image3: require('../assets/Vect.png'),
    image4: require('../assets/tag.png'),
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
  },
];

const MostPopularProps = ({navigation}: any) => {

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);
 
  
  
 

  const modalWidth = width * 1;
  const modalHeight = height * 0.4;

  const [sendModalVisible, setSendModalVisible] = useState(false);

  const [buttonWidth, setButtonWidth] = useState<string | undefined>('90%'); // Initial width of the button


  const [isModalVisible, setModalVisible] = useState(false);

  

   
   
   const [selectedItem, setSelectedItem] = useState(null);
  
  
   const toggleModal = (item : any) => {
      setSelectedItem(item);
      setGetQuoteModalVisible(true);
   };



  const addToCart = (item: any) => {
    navigation.navigate('Cart', {selectedItem: item});
  };

  const [getQuoteModalVisible, setGetQuoteModalVisible] = useState(false);
 const [sendRequestModalVisible, setSendRequestModalVisible] = useState(false);

 const openGetQuoteModal = () => {
    setGetQuoteModalVisible(true);
 };

 const closeGetQuoteModal = () => {
    setGetQuoteModalVisible(false);
 };


const openSendRequestModal = () => {
  setGetQuoteModalVisible(false); 
  setSendRequestModalVisible(true); 
};

 const closeSendRequestModal = () => {
    setSendRequestModalVisible(false);
 };

  



  const renderItem = ({item}: any) => {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'space-around',
          backgroundColor: 'whites',
          alignContent: 'center',

          marginRight: -171,
          marginLeft: 10,
          width: 375,
          right: 12,
          top:15
          // left:2
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: 205,
            height: 261,
            bottom: 15,
            marginLeft: 10,
            marginRight: -1,
            marginTop: 15,
            borderRadius: 16,
            shadowColor: '#000',
            shadowOffset: {width: 1, height: 2},
            shadowOpacity: 0.25,
            shadowRadius: 10,
            elevation: 15,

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
              style={{position: 'absolute', top: 0, left: 0}}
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
                  left: 25,
                }}
                source={item.image}
              />
              {/* {item.image4 != '' && (
                        <Image style={{position:'absolute', top:3, left:40, width:70, height:20}} source={item.image4}/>
                      )} */}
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
                      fontSize: 11,
                      color: '#757575',
                      position: 'absolute',
                      left: 20,
                      bottom: 0,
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
               onPress={() => toggleModal(item)}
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
{/* 
            <GetQuoteModal
 selectedItem={selectedItem}
 isVisible={getQuoteModalVisible}
 onClose={() => setGetQuoteModalVisible(false)}
/> */}


          </View>
          
        </View>
      </View>
    );
  };
  return (
   <View>
     <FlatList
      horizontal
      data={DATA3}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      
      showsHorizontalScrollIndicator={false}
    />
     {/* Get Quote Modal */}
     <GetQuoteModal
        selectedItem={selectedItem}
        isVisible={getQuoteModalVisible}
        onClose={closeGetQuoteModal}
        openSendRequestModal={openSendRequestModal}
      />

      {/* Send Request Modal */}
      <SendRequestModal
        isVisible={sendRequestModalVisible}
        onClose={closeSendRequestModal}
      />
   </View>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 320,
    height: 48,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#DA5466',
    backgroundColor: '#FBEDEF',
    padding: 10,
    alignItems: 'center',
    position: 'absolute',
    top: 550,
  },
  buttonText: {
    color: '#DA5466',
    fontSize: 16,
  },
  
  ContentBottomModal: {},
  buttonOne: {
    width: 320,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#176C37',
    backgroundColor: '#eafaf0',
    padding: 10,
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
  },
  buttonTwo: {
    width: 320,
    height: 48,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#176C37',
    backgroundColor: '#eafaf0',
    padding: 10,
    alignItems: 'center',
    position: 'absolute',
    top: 10,
    alignSelf: 'center',
  },
});
export default MostPopularProps;

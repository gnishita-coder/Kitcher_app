import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import {Image} from 'react-native-elements';
import {useNavigation} from '@react-navigation/native';
import Cart_BottomSheet_1 from '../screens/Cart_BottomSheet_1';



const Quote_BottomSheet = () => {
  const [isVisible1, setIsVisible1] = useState(false);


  const navigation = useNavigation();

  return (
    <ScrollView>
      <View style={{ marginTop: 20}}>
        <View
          style={{
            width: '95%',
            height: 300,
            backgroundColor: 'white',
         
            alignSelf: 'center',
            borderRadius:10,
            elevation: 5,
            shadowColor: '#000',
            shadowOffset: {width: 0, height: 0},
            shadowOpacity: 0.1,
            shadowRadius: 5,
            
            
          }}>
          {/* 1       */}
          <TouchableOpacity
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
              
                borderBottomWidth:1,
                borderBottomColor:'#EAEFF2'
                
                
              }}>
              <View
                style={{
                  width: '90%',
                  height: 60,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                  flexDirection: 'row',
                  borderBottomWidth:1,
                borderBottomColor:'#EAEFF2'
                }}>
                <Image
                  style={{width: 26, height: 26, left: 0, top: 16}}
                  source={require('../assets/location.png')}
                />

                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '400',
                    color: '#424242',
                    textAlign: 'center',
                    left: 10,
                    top: 19,
                  }}>
                  Pick a delivery address
                </Text>
              </View>
            </View>
          </TouchableOpacity>
          <Cart_BottomSheet_1
            isVisible={isVisible1}
            setIsVisible={setIsVisible1}
          />


        

      

        
        </View>

  
      </View>
    </ScrollView>
  );
};

export default Quote_BottomSheet;

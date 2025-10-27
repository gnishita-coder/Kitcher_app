
import React from 'react';
import {Text, View} from 'react-native';
import {Picker} from 'react-native-wheel-pick';

const AddToCart = () => {
  const [selectedValue, setSelectedValue] = React.useState('item1');
  const [selectedNumber, setSelectedNumber] = React.useState(1);

  const handleValueChange = ({value}: any) => {
    setSelectedValue(value);
    console.log(value);
  };

  const handleNumberChange = ({value}: any) => {
    setSelectedNumber(value);
    console.log(value);
  };

  return (
  
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        top: -65,
        alignSelf: 'center',
        right: 0,
      
        
      }}>
      
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          backgroundColor: 'white',
          
        }}>
        <Picker
          textSize={20}
          
          
          selectLineSize={2}
          selectLineColor="#BEBEBE"
          selectBackgroundColor="white"
          isShowSelectLine={true}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: 210,
            height: 215,
            fontSize: 20,
            
          
          }}
          selectedValue={selectedNumber}
          pickerData={[1, 2, 3, 4, 5, 6, ]}
          onValueChange={handleNumberChange}
        />
        <Picker
          textSize={20}
          selectLineSize={2}
          selectLineColor="#BEBEBE"
          
          selectBackgroundColor="white"
          isShowSelectLine={true}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: 210,
            height: 215,
            fontSize: 1,
            
          }}
          selectedValue={selectedValue}
          pickerData={[
            'Cartons',
            'Bags',
            'Tins',
            'Clusters',
            'Cartons',
            'Bags',
           
          ]}
          onValueChange={handleValueChange}
        />
      </View>
    </View>
  );
};

export default AddToCart;

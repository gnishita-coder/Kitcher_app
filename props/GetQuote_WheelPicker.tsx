import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {Picker} from 'react-native-wheel-pick';


type Props = {
  totalConsumption: number;
  onSendRequest: () => void; 
  selectedProduct: any;
  onQuantityChange: (quantity: number) => void; 
  measureInKg: number; 
};

const GetQuote_WheelPicker = ({totalConsumption, onSendRequest, selectedProduct, onQuantityChange, measureInKg  } : any) => {
  const [selectedValue, setSelectedValue] = useState('');
  const [selectedNumber, setSelectedNumber] = useState(1);
  

  const handleValueChange = ({value}: any) => {
    setSelectedValue(value);
    console.log(value);
  };

  const handleNumberChange = (quantity: number) => {
    setSelectedNumber(quantity);
    onQuantityChange(quantity); 
  };

  const calculateWeight = (quantity: number) => {
    return (totalConsumption * quantity).toFixed(2); 
  };

  const pickerData = Array.from({ length: 5 }, (_, index) => {
    const pieces = index + 1;
    const weight = (measureInKg * pieces).toFixed(2);  
    return `${pieces} piece${pieces > 1 ? 's' : ''} (est. ${weight} kg)`;
});

  
  




 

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
        left:-20,
        backgroundColor:'orange'
      
        
      }}>
      
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          backgroundColor: 'white',
      

          
        
        }}>
          <Picker
          textSize={17}
          selectTextColor="black"
          selectLineSize={4}
        //  itemSpace={10}
          selectLineColor="#BEBEBE"
          selectBackgroundColor="pink"
          isShowSelectLine={false}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: 190,
            height: 215,
            fontSize: 18,
            left: 20,
          }}
          selectedValue={selectedNumber}
          pickerData={pickerData}
          onValueChange={handleNumberChange}
        />
      

<Picker
          textSize={18}
          selectLineSize={4}
          selectLineColor="#BEBEBE"
          selectTextColor='black'
        
          selectBackgroundColor="white"
          isShowSelectLine={false}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: 190,
            height: 215,
            fontSize: 1,
          }}
          selectedValue={selectedValue}
          pickerData={[
            'One-time',
            'Monthly',
            'Weekly',
            'Yearly',
          
           
          ]}
          onValueChange={handleValueChange}
        />
      </View>
    </View>
  );
};

export default GetQuote_WheelPicker;

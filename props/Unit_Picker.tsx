import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {Picker} from 'react-native-wheel-pick';

type Props = {
  totalConsumption: number;
  onNumberChange: (number: number) => void;
};

const Unit_Picker = ({totalConsumption,  onNumberChange}: Props) => {
  const [selectedValue, setSelectedValue] = useState('');
  const [selectedNumber, setSelectedNumber] = useState(1);

  const handleValueChange = ({value}: any) => {
    setSelectedValue(value);
    console.log(value);
  };

  const handleNumberChange = (value: number) => {
    setSelectedNumber(value);
    console.log("Selected Number:", value);
    if (typeof onNumberChange === 'function') {
      onNumberChange(value);
    } else {
      console.error("onNumberChange is not a function");
    }
  };
  

  const calculateWeight = (index: number) => {
    return (totalConsumption * Math.pow(2, index)).toFixed(1);
  };
  
  const pickerData = Array.from({ length: 5 }, (_, index) => {
    const pieces = index === 0 ? '1 piece' : `${index + 1} pieces`;
    const weight = calculateWeight(index);
    return `${pieces} (est. ${weight} kg)`;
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
        left: -20,
        backgroundColor: 'orange',
      }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
          backgroundColor: 'white',
        }}>
        <Picker
          textSize={18}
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
          pickerData={[1, 2, 3, 4, 5]}
          onValueChange={(value : any) => handleNumberChange(value)}
        />

        <Picker
          textSize={18}
          selectLineSize={4}
          selectLineColor="#BEBEBE"
          selectTextColor="black"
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
          pickerData={['Cartons', 'Units']}
          onValueChange={handleValueChange}
        />
      </View>
    </View>
  );
};

export default Unit_Picker;

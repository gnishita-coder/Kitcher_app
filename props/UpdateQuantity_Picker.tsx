import React, {useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import {Picker} from 'react-native-wheel-pick';



type Props = {
  totalConsumption: number;
  onWeightChange: (weight: number) => void;
  onPiecesChange: (pieces: string) => void;
  weightsArray: Array<string>;
  weightNumber: Array<number>;
};

const UpdateQuantity_Picker = ({totalConsumption,
  onWeightChange,
  onPiecesChange,
  weightsArray,
  weightNumber,} : Props) => {
  const [selectedValue, setSelectedValue] = useState('');
  const [selectedNumber, setSelectedNumber] = useState(1);

  useEffect(() => {
    const initialWeight = calculateWeight(1);
    onWeightChange(Number(initialWeight));
  }, []);



  const handleNumberChange = (value: string) => {
    const pieces = Number(value.split(' ')[0]);
    setSelectedNumber(pieces);
    const weight = calculateWeight(pieces);
    onWeightChange(Number(weight));
    onPiecesChange(value);
  };

  const calculateWeight = (pieces: number) => {
    if (isNaN(totalConsumption) || totalConsumption <= 0) {
      return '0.0';
    }
    
    return (totalConsumption  * pieces).toFixed(1);
  };

  const pickerData = Array.from({ length: 5 }, (_, index) => {
    const pieces = index === 0 ? '1 pieces' : `${index + 1} pieces`;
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
        left:-20,
        backgroundColor:'WHITE'
      
        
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
          itemSpace={10}
          selectLineColor="#BEBEBE"
          selectBackgroundColor="pink"
          isShowSelectLine={false}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: '100%',
            height: 200,
            fontSize: 18,
            left: 20,
          }}
          selectedValue={weightsArray[selectedNumber - 1]}
          pickerData={weightsArray}
          onValueChange={handleNumberChange}
        />
      


      </View>
    </View>
  );
};

export default UpdateQuantity_Picker;

import React, {useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import {Picker} from 'react-native-wheel-pick';

type Props = {
  onChangeQuantity: (value: number) => void;
  onChangeUnit: (value: string) => void;
  onChangeFrequency: (value: string) => void;
  onSendRequest: () => void;
  selectedProduct: any;
};

const GetQuoteProps = ({  onChangeQuantity,
  onChangeUnit,
  onChangeFrequency,
  onSendRequest,
  selectedProduct,
}: Props) => {
  const [selectedValue, setSelectedValue] = useState('One-time');
  const [selectedNumber, setSelectedNumber] = useState(1);
  const [selectedUnit, setSelectedUnit] = useState('Cartons');

  useEffect(() => {
    onChangeQuantity(selectedNumber);
    onChangeUnit(selectedUnit);
    onChangeFrequency(selectedValue);
  }, [selectedNumber, selectedUnit, selectedValue]);

  const handleValueChange = (value: string) => {
    setSelectedValue(value);
    console.log('Frequency selected:', value);
  };

  const handleNumberChange = (value: string) => {
    setSelectedNumber(Number(value));
    console.log('Quantity selected:', value);
  };

  const handleUnitChange = (value: string) => {
    setSelectedUnit(value);
    console.log('Unit selected:', value);
  };




  // const calculateWeight = (index: number) => {
  //   return (totalConsumption * Math.pow(2, index)).toFixed(1);
  // };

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
          selectBackgroundColor="white"
          isShowSelectLine={false}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: 130,
            height: 215,
            fontSize: 18,
            left: 0,
            right: 10,
          }}
          selectedValue={String(selectedNumber)}
          pickerData={['1', '2', '3', '4']}
          onValueChange={handleNumberChange}
        />

        <Picker
          textSize={18}
          selectTextColor="black"
          selectLineSize={4}
      //    itemSpace={10}
          selectLineColor="#BEBEBE"
          selectBackgroundColor="white"
          isShowSelectLine={false}
          isShowSelectBackground={false}
          style={{
            backgroundColor: 'white',
            width: 130,
            height: 215,
            fontSize: 18,
            left: -10,
          }}
          selectedValue={selectedUnit}
          pickerData={['Cartons', 'Units']}
          onValueChange={handleUnitChange}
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
            width: 130,
            height: 215,
            fontSize: 1,
            right: 10,
          }}
          selectedValue={selectedValue}
          pickerData={['One-time', 'Monthly', 'Weekly', 'Yearly']}
          onValueChange={handleValueChange}
        />
      </View>
    </View>
  );
};

export default GetQuoteProps;

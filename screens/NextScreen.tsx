import React from 'react';
import { View, Text } from 'react-native';

export default function NextScreen({ route }: any) {
 const { arrayData } = route.params;

 return (
    <View>
      {arrayData.map((item : any, index: any) => (
        <Text key={index}>
          {/* Email: {item.email}, Password: {item.password} */}
        </Text>
      ))}
    </View>
 );
}


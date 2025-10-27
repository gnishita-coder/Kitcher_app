import * as React from 'react';
import { Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Drawer from '../screens/Drawer';





const Tab = createBottomTabNavigator();


export default function BottomNavigation() {
  return (
    <NavigationContainer >
      <Drawer  />
    </NavigationContainer>
  );
}

// SettingsStack.js

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Settings from './Settings';
import MyAccount from './MyAccount';
import CompanySettings from './CompanySettings';
import Notifications from './Notifications';
import Members from './Members';
import Logout from './Logout';
import ChangePassword from './ChangePassword';
import RegistrationDetailsTwo from './RegistrationDetailsTwo';
import CompanyDetail2 from './CompanyDetail2';
import DeliveryAddresses from './DeliveryAddresses';
import JohnScott from './JohnScott';
import LoginDetails from './LoginDetails';
import UserPermissions from './UserPermissions';
import Orders from './Orders';
import OrderDetailDone from './OrderDetailDone';

const Stack = createStackNavigator();

const OrderStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Orders" component={Orders} />
      <Stack.Screen name="OrderDetailDone" component={OrderDetailDone} />
     
    </Stack.Navigator>
  );
};

export default OrderStack;

// SettingsStack.js

import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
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
import CompanyDetail from './CompanyDetail';
import Pizzeria from './Pizzeria';
import DeliveryAddress from './DeliveryAddress';

const Stack = createStackNavigator();

const AccountStack = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="MyAccount" component={MyAccount} />
      <Stack.Screen name="CompanySettings" component={CompanySettings} />
      <Stack.Screen name="Notifications" component={Notifications} />
      <Stack.Screen name="Members" component={Members} />
      <Stack.Screen name="Logout" component={Logout} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen
        name="RegistrationDetailsTwo"
        component={RegistrationDetailsTwo}
      />
      <Stack.Screen name="CompanyDetail2" component={CompanyDetail2} />
      <Stack.Screen name="DeliveryAddresses" component={DeliveryAddresses} />
      <Stack.Screen name="JohnScott" component={JohnScott} />
      <Stack.Screen name="LoginDetails" component={LoginDetails} />
      <Stack.Screen name="UserPermissions" component={UserPermissions} />
      <Stack.Screen name="CompanyDetail" component={CompanyDetail} />
      <Stack.Screen name="Pizzeria" component={Pizzeria} />
      <Stack.Screen name="DeliveryAddress" component={DeliveryAddress} />
    </Stack.Navigator>
  );
};

export default AccountStack;

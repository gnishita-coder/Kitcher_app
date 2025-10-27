


import React, { useEffect, useState } from 'react';

import {View, Text, Image, TouchableOpacity} from 'react-native';
import 'react-native-gesture-handler';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createMaterialBottomTabNavigator} from '@react-navigation/material-bottom-tabs';

import SplashScreen from './screens/SplashScreen';
import FadeScreen from './screens/FadeScreen';
import LoginScreen from './screens/LoginScreen';
import Drawer from './screens/Drawer';
import OTP from './screens/OTP';
import ForgotPassword from './screens/ForgotPassword';
import SignUp from './screens/UserDetails';
import DeliveryAddress from './screens/DeliveryAddress';
import RegistrationDetails from './screens/RegistrationDetails';
import CompanyDetail from './screens/CompanyDetail';
import ChangePassword from './screens/ChangePassword';
import MyAccount from './screens/MyAccount';
import Home from './screens/Home';

import ContactDetails from './screens/ContactDetails';
import Settings from './screens/Settings';
import Notifications from './screens/Notifications';
import Members from './screens/Members';
import Logout from './screens/Logout';
import JohnScott from './screens/JohnScott';
import LoginDetails from './screens/LoginDetails';
import UserPermissions from './screens/UserPermissions';
import CompanySettings from './screens/CompanySettings';
import DeliveryAddresses from './screens/DeliveryAddresses';
import Pizzeria from './screens/Pizzeria';
import EditAddress from './screens/EditAddress';
import DeleteAddress from './screens/DeleteAddress';
import UserDetails from './screens/UserDetails';
import Cart from './screens/Cart';
import TableProps from './components/TableProps';

import Table2 from './components/Table2';
import Quotes from './screens/Quotes';
import QuotesTabProps from './props/QuotesTabProps';
import Orders from './screens/Orders';
import OrderTab from './props/OrderTab';
import OrderProps from './props/OrderProps';
import PendingProps from './props/PendingProps';
import FeaturedProps from './props/FeaturedProps';
import BuyAgainProps from './props/BuyAgainProps';

import CategoriesProps from './props/CategoriesProps';
import SuppliersProps from './props/SuppliersProps';
import SearchDishProps from './props/SearchDishProps';
import NewProductsProps from './props/NewProductsProps';
import AddToCart from './props/AddToCart';
import GetQuoteProps from './props/GetQuoteProps';
import NextScreen from './screens/NextScreen';
import ConfirmedProps from './props/ConfirmedProps';
import DeliveredProps from './props/DeliveredProps';
import ReturnedProps from './props/ReturnedProps';
import MostPopularProps from './props/MostPopularProps';
import AddedToCartModal from './props/AddedToCartModal';
import OrderDetailDone from './screens/OrderDetailDone';
import OrderProgress from './props/OrderProgress';
import OrderLink from './props/OrderLink';
import OrderReturnReceive from './props/OrderReturnReceive';
import ProductDetailPage from './screens/ProductDetailPage';

import UsedForProps from './props/UsedForProps';
import DropDownProduct from './props/DropDownProduct';
import SimilarProducts from './props/SimilarProducts';
import MoreFromSupplier from './props/MoreFromSupplier';
import GetQuoteModal from './props/GetQuoteModal';
import RegistrationDetailsTwo from './screens/RegistrationDetailsTwo';
import DeliveryAddressDetail from './screens/DeliveryAddressDetail';
import CompanyDetail2 from './screens/CompanyDetail2';
import SettingsStack from './screens/AccountStack';
import AccountStack from './screens/AccountStack';
import OrderStack from './screens/OrderStack';
import Stack_Home from './screens/Stack_Home';
import ProductMoreDetail from './screens/ProductMoreDetail';
import NewProductData from './screens/NewProductData';
import DropDownProductApi from './props/DropDownProductApi';
import UsedForProductApi from './props/UsedForProductApi';
import SimilarProductApi from './props/SimilarProductApi';
import MoreFromSupplierApi from './props/MoreFromSupplierApi';
import ProductMoreDetail2 from './screens/ProductMoreDetail2';
import DropDownProductApi2 from './props/DropDownProductApi2';
import UsedForProductApi2 from './props/UsedForProductApi2';
import SimilarProductApi2 from './props/SimilarProductApi2';
import MoreFromSupplierApi2 from './props/MoreFromSupplierApi2';
import ProductMoreDetail3 from './screens/ProductMoreDetail3';
import DropDownProductApi3 from './props/DropDownProductApi3';
import UsedForProductApi3 from './props/UsedForProductApi3';
import SimilarProductApi3 from './props/SimilarProductApi3';
import MoreFromSupplierApi3 from './props/MoreFromSupplierApi3';
import ProductMoreDetail4 from './screens/ProductMoreDetail4';
import DropDownProductApi4 from './props/DropDownProductApi4';
import UsedForProductApi4 from './props/UsedForProductApi4';
import SimilarProductApi4 from './props/SimilarProductApi4';
import MoreFromSupplierApi4 from './props/MoreFromSupplierApi4';
import ProductMoreDetail5 from './screens/ProductMoreDetail5';
import DropDownProductApi5 from './props/DropDownProductApi5';
import UsedForProductApi5 from './props/UsedForProductApi5';
import ProductMoreDetail6 from './screens/ProductMoreDetail6';
import DropDownProductApi6 from './props/DropDownProductApi6';
import UsedForProductApi6 from './props/UsedForProductApi6';
import SimilarProductApi6 from './props/SimilarProductApi6';
import MoreFromSupplierApi6 from './props/MoreFromSupplierApi6';
import ProductMoreDetail7 from './screens/ProductMoreDetail7';
import DropDownProductApi7 from './props/DropDownProductApi7';
import SimilarProductApi7 from './props/SimilarProductApi7';
import MoreFromSupplierApi7 from './props/MoreFromSupplierApi7';
import UsedForProductApi7 from './props/UsedForProductApi7';
import ProductMoreDetail8 from './screens/ProductMoreDetail8';
import DropDownProductApi8 from './props/DropDownProductApi8';
import UsedForProductApi8 from './props/UsedForProductApi8';
import SimilarProductApi8 from './props/SimilarProductApi8';
import MoreFromSupplierApi8 from './props/MoreFromSupplierApi8';
import ProductMoreDetail9 from './screens/ProductMoreDetail9';
import DropDownProductApi9 from './props/DropDownProductApi9';
import UsedForProductApi9 from './props/UsedForProductApi9';
import SimilarProductApi9 from './props/SimilarProductApi9';
import MoreFromSupplierApi9 from './props/MoreFromSupplierApi9';
import ProductMoreDetail10 from './screens/ProductMoreDetail10';
import DropDownProductApi10 from './props/DropDownProductApi10';
import UsedForProductApi10 from './props/UsedForProductApi10';
import SupplierDetail from './screens/SupplierDetail';

import SupplierDetailList from './props/SupplierDetailList';
import BrandsProps from './props/BrandsProps';
import SupplierAllProductProps from './props/SupplierAllProductProps';
import CategoriesList from './screens/CategoriesList';
import SuppliersDetail1 from './props/SuppliersDetail1';
import SupplierDetail2 from './screens/SupplierDetail2';

import SuppliersDetailProp2 from './props/SuppliersDetailProp2';
import SupplierDetailList2 from './props/SupplierDetailList2';
import SupplierCategory2 from './props/SupplierCategory2';
import SupplierDetail3 from './screens/SupplierDetail3';

import SuppliersDetailProp3 from './props/SuppliersDetailProp3';

import BrandsProps3 from './props/BrandsProps3';
import SupplierDetail4 from './screens/SupplierDetail4';

import SuppliersDetailProp4 from './props/SuppliersDetailProp4';

import BrandsProps4 from './props/BrandsProps4';
import SupplierDetail5 from './screens/SupplierDetail5';

import SuppliersDetailProp5 from './props/SuppliersDetailProp5';

import BrandsProps5 from './props/BrandsProps5';
import SupplierDetail6 from './screens/SupplierDetail6';

import SuppliersDetailProp6 from './props/SuppliersDetailProp6';

import BrandsProps6 from './props/BrandsProps6';
import SupplierDetail7 from './screens/SupplierDetail7';

import SuppliersDetailProp7 from './props/SuppliersDetailProp7';
import BrandsProps7 from './props/BrandsProps7';
import SupplierDetail8 from './screens/SupplierDetail8';

import SuppliersDetailProp8 from './props/SuppliersDetailProp8';

import BrandsProps8 from './props/BrandsProps8';
import SupplierDetail9 from './screens/SupplierDetail9';
import SupplierDetail10 from './screens/SupplierDetail10';

import SuppliersDetailProp9 from './props/SuppliersDetailProp9';

import CategoriesTab1 from './props/CategoriesTab1';
import CategoriesDetail1 from './props/CategoriesDetail1';
import buyAgainCategorie from './props/BuyAgainCategorie';
import CategoriesBrand1 from './props/CategoriesBrand1';
import CategoriesSpecialOffer1 from './props/CategoriesSpecialOffer1';
import CategorieNewProduct1 from './props/CategorieNewProduct1';
import CategorieAllProduct1 from './props/CategorieAllProduct1';
import CategoriesList2 from './screens/CategoriesList2';
import CategoriesTab2 from './props/CategoriesTab2';
import CategoriesList3 from './screens/CategoriesList3';
import CategoriesTab3 from './props/CategoriesTab3';
import CategoriesDetail3 from './props/CategoriesDetail3';
import CategoriesList4 from './screens/CategoriesList4';
import CategoriesTab4 from './props/CategoriesTab4';
import CategoriesDetail4 from './props/CategoriesDetail4';
import CategoriesTab5 from './props/CategoriesTab5';
import CategoriesDetail5 from './props/CategoriesDetail5';
import CategoriesList6 from './screens/CategoriesList6';
import CategoriesTab6 from './props/CategoriesTab6';
import CategoriesDetail6 from './props/CategoriesDetail6';
import CategoriesList7 from './screens/CategoriesList7';
import CategoriesTab7 from './props/CategoriesTab7';
import CategorieNewProduct7 from './props/CategorieNewProduct7';
import CategoriesBrand7 from './props/CategoriesBrand7';
import CategoriesList8 from './screens/CategoriesList8';
import Dish1 from './screens/Dish1';
import Dish_Tab1 from './props/Dish_Tab1';
import Dish_Detail1 from './props/Dish_Detail1';
import Dish2 from './screens/Dish2';
import Dish_Tab2 from './props/Dish_Tab2';
import Dish_Detail2 from './props/Dish_Detail2';
import Dish_Brands2 from './props/Dish_Brands2';
import Dish3 from './screens/Dish3';
import Dish_Tab3 from './props/Dish_Tab3';
import Dish_Detail3 from './props/Dish_Detail3';
import Dish_Brands3 from './props/Dish_Brands3';
import Dish4 from './screens/Dish4';
import Dish_Tab4 from './props/Dish_Tab4';
import Dish_Detail4 from './props/Dish_Detail4';
import Dish5 from './screens/Dish5';
import Dish_Tab5 from './props/Dish_Tab5';
import Dish_Detail5 from './props/Dish_Detail5';
import Dish_Brands5 from './props/Dish_Brands5';
import Dish6 from './screens/Dish6';
import Dish_Tab6 from './props/Dish_Tab6';
import Dish_Brands6 from './props/Dish_Brands6';

import Dish_NewProduct6 from './props/Dish_NewProduct6';
import Dish7 from './screens/Dish7';
import Dish_Tab7 from './props/Dish_Tab7';
import Dish_Detail7 from './props/Dish_Detail7';
import Dish_Brands7 from './props/Dish_Brands7';
import Dish8 from './screens/Dish8';
import Dish_Tab8 from './props/Dish_Tab8';
import Dish_Detail8 from './props/Dish_Detail8';
import Dish_Brands8 from './props/Dish_Brands8';
import Dish_NewProduct8 from './props/Dish_NewProduct8';
import Dish9 from './screens/Dish9';
import Dish_Tab9 from './props/Dish_Tab9';
import Dish_NewProduct9 from './props/Dish_NewProduct9';
import Dish_Brands9 from './props/Dish_Brands9';
import Dish10 from './screens/Dish10';
import Dish_Tab10 from './props/Dish_Tab10';
import Dish_NewProduct10 from './props/Dish_NewProduct10';
import Dish_Detail10 from './props/Dish_Detail10';
import Dish_All_Product10 from './props/Dish_All_Product10';
import Dish_All_Product9 from './props/Dish_All_Product9';
import Dish_All_Product8 from './props/Dish_All_Product8';
import Dish_All_Product7 from './props/Dish_All_Product7';
import Dish_All_Product6 from './props/Dish_All_Product6';
import Dish_All_Product5 from './props/Dish_All_Product5';
import Dish_Detail9 from './props/Dish_Detail9';
import Dish_All_Product4 from './props/Dish_All_Product4';
import Dish_All_Product3 from './props/Dish_All_Product3';
import Dish_All_Product2 from './props/Dish_All_Product2';
import Dish_All_Product1 from './props/Dish_All_Product1';
import SupplierDetailTabs from './props/SupplierDetailTabs';
import SupplierDetailTabs2 from './props/SupplierDetailTabs2';
import SupplierDetailTabs3 from './props/SupplierDetailTabs3';
import SupplierDetailList3 from './props/SupplierDetailList3';
import SupplierDetailTabs4 from './props/SupplierDetailTabs4';
import SupplierDetailList4 from './props/SupplierDetailList4';
import SupplierDetailList5 from './props/SupplierDetailList5';
import SupplierDetailTabs5 from './props/SupplierDetailTabs5';
import SupplierDetailTabs6 from './props/SupplierDetailTabs6';
import SupplierDetailList6 from './props/SupplierDetailList6';
import SupplierDetailTabs7 from './props/SupplierDetailTabs7';
import SupplierDetailTabs8 from './props/SupplierDetailTabs8';
import SupplierDetailList8 from './props/SupplierDetailList8';
import SupplierDetailTabs9 from './props/SupplierDetailTabs9';
import SupplierDetailTabs10 from './props/SupplierDetailTabs10';
import CategorieAllProduct2 from './props/CategorieAllProduct2';
import CategorieAllProduct3 from './props/CategorieAllProduct3';
import CategorieAllProduct4 from './props/CategorieAllProduct4';
import CategorieAllProduct5 from './props/CategorieAllProduct5';
import CategorieAllProduct6 from './props/CategorieAllProduct6';
import CategorieAllProduct7 from './props/CategorieAllProduct7';
import Dish_Detail6 from './props/Dish_Detail6';
import SupplierDetailList7 from './props/SupplierDetailList7';
import CategoriesList10 from './screens/CategoriesList10';
import CategoriesTab10 from './props/CategoriesTab10';
import CategoriesDetail10 from './props/CategoriesDetail10';
import Categories_Brands from './props/Categories_Brands';
import Categories_new_product_props from './props/Categories_new_product_props';
import Categories_All_Product10 from './props/Categories_All_Product10';
import CategoriesList9 from './screens/CategoriesList9';
import CategoriesTab9 from './props/CategoriesTab9';
import CategoriesDetail9 from './props/CategoriesDetail9';
import Categories_All_Product9 from './props/Categories_All_Product9';
import CategoriesTab8 from './props/CategoriesTab8';
import CategoriesDetail8 from './props/CategoriesDetail8';
import Categories_Brand8 from './props/Categories_Brand8';
import Categories_All_Product8 from './props/Categories_All_Product8';
import SearchStack from './screens/SearchStack';
import CategoriesDetail2 from './props/CategoriesDetail2';
import CategoriesBrand6 from './props/CategoriesBrand6';
import CategorieNewProduct6 from './props/CategorieNewProduct6';
import CategoriesList5 from './screens/CategoriesList5';
import CategorieNewProduct5 from './props/CategorieNewProduct5';
import CategoriesDetail7 from './props/CategoriesDetail7';
import Dish_New_Product1 from './props/Dish_New_Product1';
import Dish_New_Product2 from './props/Dish_New_Product2';
import Dish_Brands4 from './props/Dish_Brands4';
import Brand_1 from './screens/Brand_1';
import Brand3_D_388 from './props/Brand3_D_388';
import Brand_Tab_388 from './props/Brand_Tab_388';
import Brand3_D_363 from './props/Brand3_D_363';
import Brand_all_product_388 from './props/Brand_all_product_388';
import Brand_Tab_363 from './props/Brand_Tab_363';
import Brand_all_product_363 from './props/Brand_all_product_363';
import Brand3_D_357 from './props/Brand4_D_357';
import Brand4_D_357 from './props/Brand4_D_357';
import Brand_all_product_357 from './props/Brand_all_product_357';
import Brand_Tab_357 from './props/Brand_Tab_357';
import Brand6_D_350 from './props/Brand6_D_350';
import Brand_Tab_350 from './props/Brand_Tab_350';
import Brand_all_product_350 from './props/Brand_all_product_350';
import Brand6_D_349 from './props/Brand6_D_349';
import Brand_Tab_349 from './props/Brand_Tab_349';
import Brand_all_product_349 from './props/Brand_all_product_349';
import Brand6_D_348 from './props/Brand6_D_348';
import Brand_Tab_348 from './props/Brand_Tab_348';
import Brand_all_product_348 from './props/Brand_all_product_348';
import Brand7_D_362 from './props/Brand7_D_362';
import Brand_Tab_362 from './props/Brand_Tab_362';
import Brand_all_product_362 from './props/Brand_all_product_362';
import Brand7_D_346 from './props/Brand7_D_346';
import Brand_Tab_346 from './props/Brand_Tab_346';
import Brand_all_product_346 from './props/Brand_all_product_346';
import Brand7_D_345 from './props/Brand7_D_345';
import Brand_Tab_345 from './props/Brand_Tab_345';
import Brand_all_product_345 from './props/Brand_all_product_345';
import Brand7_D_344 from './props/Brand7_D_344';
import Brand_Tab_344 from './props/Brand_Tab_344';
import Brand_all_product_344 from './props/Brand_all_product_344';
import Brand8_D_354 from './props/Brand8_D_354';
import Brand_Tab_354 from './props/Brand_Tab_354';
import Brand_all_product_354 from './props/Brand_all_product_354';
import Brand8_D_308 from './props/Brand8_D_308';
import Brand_Tab_308 from './props/Brand_Tab_308';
import Brand_all_product_308 from './props/Brand_all_product_308';
import Brand8_D_305 from './props/Brand8_D_305';
import Brand_Tab_305 from './props/Brand_Tab_305';
import Brand_all_product_305 from './props/Brand_all_product_305';
import Cart2 from './screens/Cart2';
import Cart_Flatlist from './props/Cart_Flatlist';
import Cart_Detail1 from './props/Cart_Detail1';
import Cart_BottomSheet from './props/Cart_BottomSheet';
import Cart_BottomSheet_5 from './screens/Cart_BottomSheet_5';
import Cart_BottomSheet_3 from './screens/Cart_BottomSheet_3';
import Cart_BottomSheet_2 from './screens/Cart_BottomSheet_2';
import Cart_BottomSheet_4 from './screens/Cart_BottomSheet_4';
import Cart_BottomSheet_1 from './screens/Cart_BottomSheet_1';
import Quote_BottomSheet from './props/Quote_BottomSheet';
import GetQuote_BottomSheet from './props/GetQuote_BottomSheet';
import GetQuote_WheelPicker from './props/GetQuote_WheelPicker';
import AlertBox from './props/AlertBox';
import AddToCart_Bs from './props/AddToCart_Bs';
import Pieces_Picker from './props/Pieces_Picker';
import UpdateQuantity_BottomSheet from './props/UpdateQuantity_BottomSheet';
import UpdateQuantity_BS from './props/UpdateQuantity_BS';
import UpdateQuantity_Picker from './props/UpdateQuantity_Picker';
import AwaitingQuote_BS from './props/AwaitingQuote_BS';
import Unit_Picker from './props/Unit_Picker';
import AsyncStorage from '@react-native-async-storage/async-storage';
import SettingScreen from './screens/SettingScreen';





const Stack = createStackNavigator();

const Tab = createBottomTabNavigator();

const App = () => {

  const [initialRoute, setInitialRoute] = useState('LoginScreen');
  
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
        if (isLoggedIn === 'true') {
          setInitialRoute('Drawer');
        } else {
          setInitialRoute('LoginScreen');
        }
      } catch (error) {
        console.error('Error checking login status:', error);
        setInitialRoute('LoginScreen');
      }
    };

    checkLoginStatus();
  }, []);
  
  return (
    <NavigationContainer>
      <Stack.Navigator
      initialRouteName={initialRoute}
        screenOptions={{ headerShown: false }}>
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="FadeScreen" component={FadeScreen} />
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="OTP" component={OTP} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="Drawer" component={Drawer} />
        <Stack.Screen name="UserDetails" component={UserDetails} />
        <Stack.Screen name="DeliveryAddress" component={DeliveryAddress} />
        <Stack.Screen name="RegistrationDetails"  component={RegistrationDetails} />
        <Stack.Screen name="CompanyDetail" component={CompanyDetail} />
        <Stack.Screen name="ChangePassword" component={ChangePassword} />
        <Stack.Screen name="MyAccount" component={MyAccount} />
        <Stack.Screen name="ContactDetails" component={ContactDetails} />
        <Stack.Screen name="Settings" component={Settings} />
        <Stack.Screen name="Notifications" component={Notifications} />
        <Stack.Screen name="Members" component={Members} />
        <Stack.Screen name="Logout" component={Logout} />
        <Stack.Screen name="JohnScott" component={JohnScott} />
        <Stack.Screen name="LoginDetails" component={LoginDetails} />
        <Stack.Screen name="UserPermissions" component={UserPermissions} />
        <Stack.Screen name="CompanySettings" component={CompanySettings} />
        <Stack.Screen name="DeliveryAddresses" component={DeliveryAddresses} />
        <Stack.Screen name="Pizzeria" component={Pizzeria} />
        <Stack.Screen name="EditAddress" component={EditAddress} />
        <Stack.Screen name="DeleteAddress" component={DeleteAddress} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="TableProps" component={TableProps} />
        <Stack.Screen name="Table2" component={Table2} />
        <Stack.Screen name="Quotes" component={Quotes} />
        <Stack.Screen name="QuotesTabProps" component={QuotesTabProps} />
        <Stack.Screen name="Orders" component={Orders} />
        <Stack.Screen name="OrderTab" component={OrderTab} />
        <Stack.Screen name="OrderProps" component={OrderProps} />
        <Stack.Screen name="PendingProps" component={PendingProps} />
        <Stack.Screen name="ConfirmedProps" component={ConfirmedProps} />
        <Stack.Screen name="DeliveredProps" component={DeliveredProps} />
        <Stack.Screen name="ReturnedProps" component={ReturnedProps} />

        <Stack.Screen name="MostPopularProps" component={MostPopularProps} />

        <Stack.Screen name="FeaturedProps" component={FeaturedProps} />
        <Stack.Screen name="BuyAgainProps" component={BuyAgainProps} />

        <Stack.Screen name="CategoriesProps" component={CategoriesProps} />
        <Stack.Screen name="SuppliersProps" component={SuppliersProps} />
        <Stack.Screen name="SearchDishProps" component={SearchDishProps} />
        <Stack.Screen name="NewProductsProps" component={NewProductsProps} />
        <Stack.Screen name="AddToCart" component={AddToCart} />
        <Stack.Screen name="GetQuoteProps" component={GetQuoteProps} />
        <Stack.Screen name="AddedToCartModal" component={AddedToCartModal} />

        <Stack.Screen name="Cart" component={Cart} />

        <Stack.Screen name="NextScreen" component={NextScreen} />

        <Stack.Screen name="OrderDetailDone" component={OrderDetailDone} />
        <Stack.Screen name="OrderProgress" component={OrderProgress} />
        <Stack.Screen name="OrderLink" component={OrderLink} />
        <Stack.Screen name="OrderReturnReceive"  component={OrderReturnReceive} />
        <Stack.Screen name="ProductDetailPage" component={ProductDetailPage} />
        <Stack.Screen name="DropDownProduct" component={DropDownProduct} />

        <Stack.Screen name="UsedForProps" component={UsedForProps} />
        <Stack.Screen name="SimilarProducts" component={SimilarProducts} />
        <Stack.Screen name="MoreFromSupplier" component={MoreFromSupplier} />
        <Stack.Screen name="GetQuoteModal" component={GetQuoteModal} />
        <Stack.Screen name="RegistrationDetailsTwo" component={RegistrationDetailsTwo} />
        <Stack.Screen  name="DeliveryAddressDetail" component={DeliveryAddressDetail} />
        <Stack.Screen name="CompanyDetail2" component={CompanyDetail2} />

        <Stack.Screen name="AccountStack" component={AccountStack} />
        <Stack.Screen name="OrderStack" component={OrderStack} />
        <Stack.Screen name="Stack_Home" component={Stack_Home} />
        <Stack.Screen name="ProductMoreDetail" component={ProductMoreDetail} />
        <Stack.Screen name="NewProductData" component={NewProductData} />
        <Stack.Screen name="DropDownProductApi" component={DropDownProductApi} />
        <Stack.Screen name="UsedForProductApi" component={UsedForProductApi} />
        <Stack.Screen name="SimilarProductApi" component={SimilarProductApi} />
        <Stack.Screen  name="MoreFromSupplierApi" component={MoreFromSupplierApi} />
        <Stack.Screen  name="ProductMoreDetail2" component={ProductMoreDetail2} />
        <Stack.Screen  name="DropDownProductApi2"  component={DropDownProductApi2} />
        <Stack.Screen name="UsedForProductApi2" component={UsedForProductApi2} />
        <Stack.Screen name="SimilarProductApi2" component={SimilarProductApi2} />
        <Stack.Screen  name="MoreFromSupplierApi2"  component={MoreFromSupplierApi2} />
        <Stack.Screen name="ProductMoreDetail3" component={ProductMoreDetail3} />
        <Stack.Screen name="DropDownProductApi3" component={DropDownProductApi3} />
        <Stack.Screen name="UsedForProductApi3" component={UsedForProductApi3} />
        <Stack.Screen  name="SimilarProductApi3"  component={SimilarProductApi3} />
        <Stack.Screen name="MoreFromSupplierApi3" component={MoreFromSupplierApi3} />
        <Stack.Screen  name="ProductMoreDetail4" component={ProductMoreDetail4} />
        <Stack.Screen name="DropDownProductApi4" component={DropDownProductApi4} />
        <Stack.Screen name="UsedForProductApi4" component={UsedForProductApi4} />
        <Stack.Screen name="SimilarProductApi4" component={SimilarProductApi4} />
        <Stack.Screen  name="MoreFromSupplierApi4" component={MoreFromSupplierApi4} />
        <Stack.Screen name="ProductMoreDetail5"  component={ProductMoreDetail5} />
        <Stack.Screen name="DropDownProductApi5" component={DropDownProductApi5} />
        <Stack.Screen  name="UsedForProductApi5" component={UsedForProductApi5} />
        <Stack.Screen  name="ProductMoreDetail6" component={ProductMoreDetail6} />
        <Stack.Screen  name="DropDownProductApi6" component={DropDownProductApi6} />
        <Stack.Screen  name="UsedForProductApi6" component={UsedForProductApi6} />
        <Stack.Screen name="SimilarProductApi6"  component={SimilarProductApi6} />
        <Stack.Screen  name="MoreFromSupplierApi6" component={MoreFromSupplierApi6} />
        <Stack.Screen name="ProductMoreDetail7" component={ProductMoreDetail7} />
        <Stack.Screen name="DropDownProductApi7" component={DropDownProductApi7} />
        <Stack.Screen  name="SimilarProductApi7" component={SimilarProductApi7} />
        <Stack.Screen name="MoreFromSupplierApi7" component={MoreFromSupplierApi7} />
        <Stack.Screen name="UsedForProductApi7" component={UsedForProductApi7} />
        <Stack.Screen name="ProductMoreDetail8" component={ProductMoreDetail8} />
        <Stack.Screen name="DropDownProductApi8" component={DropDownProductApi8} />
        <Stack.Screen name="UsedForProductApi8" component={UsedForProductApi8} />
        <Stack.Screen name="SimilarProductApi8" component={SimilarProductApi8} />
        <Stack.Screen name="MoreFromSupplierApi8"  component={MoreFromSupplierApi8} />
        <Stack.Screen  name="ProductMoreDetail9" component={ProductMoreDetail9} />
        <Stack.Screen name="DropDownProductApi9" component={DropDownProductApi9} />
        <Stack.Screen name="UsedForProductApi9"  component={UsedForProductApi9}  />
        <Stack.Screen  name="SimilarProductApi9"  component={SimilarProductApi9}  />
        <Stack.Screen  name="MoreFromSupplierApi9" component={MoreFromSupplierApi9}   />
        <Stack.Screen  name="ProductMoreDetail10"  component={ProductMoreDetail10}  />
        <Stack.Screen  name="DropDownProductApi10"  component={DropDownProductApi10} />
        <Stack.Screen name="UsedForProductApi10" component={UsedForProductApi10} />

        <Stack.Screen name="SupplierDetail" component={SupplierDetail}/>

        <Stack.Screen name='SupplierDetailTabs' component={SupplierDetailTabs} />
        <Stack.Screen name='SupplierDetailList' component={SupplierDetailList} />
        <Stack.Screen name='BrandsProps' component={BrandsProps} />
        <Stack.Screen name='SupplierAllProductProps' component={SupplierAllProductProps} />
        <Stack.Screen name='CategoriesList' component={CategoriesList} />
        <Stack.Screen name='SuppliersDetail1' component={SuppliersDetail1} />

        <Stack.Screen name='SupplierDetail2' component={SupplierDetail2} />
        <Stack.Screen name='SupplierDetailTabs2' component={SupplierDetailTabs2} /> 
       <Stack.Screen name='SuppliersDetailProp2' component={SuppliersDetailProp2} /> 
       <Stack.Screen name='SupplierDetailList2' component={SupplierDetailList2} />
       <Stack.Screen name='SupplierCategory2' component={SupplierCategory2} />

       <Stack.Screen name='SupplierDetail3' component={SupplierDetail3} />
       <Stack.Screen name='SupplierDetailTabs3' component={SupplierDetailTabs3} />
       <Stack.Screen name='SuppliersDetailProp3' component={SuppliersDetailProp3} />
       <Stack.Screen name='SupplierDetailList3' component={SupplierDetailList3} />
       <Stack.Screen name='BrandsProps3' component={BrandsProps3} />
      
       

       <Stack.Screen name='SupplierDetail4' component={SupplierDetail4} />
       <Stack.Screen name='SupplierDetailTabs4' component={SupplierDetailTabs4} />
       <Stack.Screen name='SuppliersDetailProp4' component={SuppliersDetailProp4} />
       <Stack.Screen name='SupplierDetailList4' component={SupplierDetailList4} />
       <Stack.Screen name='BrandsProps4' component={BrandsProps4} />

       <Stack.Screen name='SupplierDetail5' component={SupplierDetail5} />
       <Stack.Screen name='SupplierDetailTabs5' component={SupplierDetailTabs5} />
       <Stack.Screen name='SuppliersDetailProp5' component={SuppliersDetailProp5} />
       <Stack.Screen name='SupplierDetailList5' component={SupplierDetailList5} />
       <Stack.Screen name='BrandsProps5' component={BrandsProps5} />

       <Stack.Screen name='SupplierDetail6' component={SupplierDetail6} />
       <Stack.Screen name='SupplierDetailTabs6' component={SupplierDetailTabs6} />
       <Stack.Screen name='SuppliersDetailProp6' component={SuppliersDetailProp6} />
       <Stack.Screen name='SupplierDetailList6' component={SupplierDetailList6} />
       <Stack.Screen name='BrandsProps6' component={BrandsProps6} />

       <Stack.Screen name='SupplierDetail7' component={SupplierDetail7} />
       <Stack.Screen name='SupplierDetailTabs7' component={SupplierDetailTabs7} />
       <Stack.Screen name='SuppliersDetailProp7' component={SuppliersDetailProp7} />
       <Stack.Screen name='BrandsProps7' component={BrandsProps7} />
       <Stack.Screen name='SupplierDetailList7' component={SupplierDetailList7} />

       <Stack.Screen name='SupplierDetail8' component={SupplierDetail8} />
       <Stack.Screen name='SupplierDetailTabs8' component={SupplierDetailTabs8} />
       <Stack.Screen name='SuppliersDetailProp8' component={SuppliersDetailProp8} />
       <Stack.Screen name='SupplierDetailList8' component={SupplierDetailList8} />
       <Stack.Screen name='BrandsProps8' component={BrandsProps8} />

       <Stack.Screen name='SupplierDetail9' component={SupplierDetail9} />
       <Stack.Screen name='SupplierDetailTabs9' component={SupplierDetailTabs9} />
       <Stack.Screen name='SuppliersDetailProp9' component={SuppliersDetailProp9} />

       <Stack.Screen name='SupplierDetail10' component={SupplierDetail10} />
       <Stack.Screen name='SupplierDetailTabs10' component={SupplierDetailTabs10} />

       <Stack.Screen name='CategoriesTab1' component={CategoriesTab1} />
       <Stack.Screen name='CategoriesDetail1' component={CategoriesDetail1} />
       <Stack.Screen name='BuyAgainCategorie' component={buyAgainCategorie} />
       <Stack.Screen name='CategoriesBrand1' component={CategoriesBrand1} />
       <Stack.Screen name='CategoriesSpecialOffer1' component={CategoriesSpecialOffer1} />

       <Stack.Screen name='CategorieNewProduct1' component={CategorieNewProduct1} />
       <Stack.Screen name='CategorieAllProduct1' component={CategorieAllProduct1} />

       <Stack.Screen name='CategoriesList2' component={CategoriesList2} />
       <Stack.Screen name='CategoriesTab2' component={CategoriesTab2} />
       <Stack.Screen name='CategoriesDetail2' component={CategoriesDetail2}/>
      



       <Stack.Screen name='Dish1' component={Dish1} />
       <Stack.Screen name='Dish_Tab1' component={Dish_Tab1} />
       <Stack.Screen name='Dish_Detail1' component={Dish_Detail1}/>
       <Stack.Screen name='Dish_All_Product1' component={Dish_All_Product1}/>
       <Stack.Screen name='Dish_New_Product1' component={Dish_New_Product1} />

       <Stack.Screen name='Dish2' component={Dish2} />
       <Stack.Screen name='Dish_Tab2' component={Dish_Tab2} />
       <Stack.Screen name='Dish_Detail2' component={Dish_Detail2} />
       <Stack.Screen name='Dish_Brands2' component={Dish_Brands2} />
       <Stack.Screen name='Dish_All_Product2' component={Dish_All_Product2} />
       <Stack.Screen name='Dish_New_Product2' component={Dish_New_Product2} />

       <Stack.Screen name='Dish3' component={Dish3} />
       <Stack.Screen name='Dish_Tab3' component={Dish_Tab3} />
       <Stack.Screen name='Dish_Detail3' component={Dish_Detail3} />
       <Stack.Screen name='Dish_Brands3' component={Dish_Brands3} />
       <Stack.Screen name='Dish_All_Product3' component={Dish_All_Product3} />

       <Stack.Screen name='Dish4' component={Dish4} />
       <Stack.Screen name='Dish_Tab4' component={Dish_Tab4} />
       <Stack.Screen name='Dish_Detail4' component={Dish_Detail4} />
       <Stack.Screen name='Dish_All_Product4' component={Dish_All_Product4} />
       <Stack.Screen name='Dish_Brands4' component={Dish_Brands4} />

       <Stack.Screen name='Dish5' component={Dish5} />
       <Stack.Screen name='Dish_Tab5' component={Dish_Tab5} />
       <Stack.Screen name='Dish_Detail5' component={Dish_Detail5} />
       <Stack.Screen name='Dish_Brands5' component={Dish_Brands5} />
       <Stack.Screen name='Dish_All_Product5' component={Dish_All_Product5} />

       <Stack.Screen name='Dish6' component={Dish6} />
       <Stack.Screen name='Dish_Tab6' component={Dish_Tab6} />
       <Stack.Screen name='Dish_Brands6' component={Dish_Brands6} />
       <Stack.Screen name='Dish_Detail6' component={Dish_Detail6} />
       <Stack.Screen name='Dish_NewProduct6' component={Dish_NewProduct6} />
       <Stack.Screen name='Dish_All_Product6' component={Dish_All_Product6} />

       <Stack.Screen name='Dish7' component={Dish7} />
       <Stack.Screen name='Dish_Tab7' component={Dish_Tab7} />
       <Stack.Screen name='Dish_Detail7' component={Dish_Detail7} />
       <Stack.Screen name='Dish_Brands7' component={Dish_Brands7} />
       <Stack.Screen name='Dish_All_Product7' component={Dish_All_Product7} />

       <Stack.Screen name='Dish8' component={Dish8} />
       <Stack.Screen name='Dish_Tab8' component={Dish_Tab8} />
       <Stack.Screen name='Dish_Detail8' component={Dish_Detail8} />
       <Stack.Screen name='Dish_Brands8' component={Dish_Brands8} />
       <Stack.Screen name='Dish_NewProduct8' component={Dish_NewProduct8} />
       <Stack.Screen name='Dish_All_Product8' component={Dish_All_Product8} />

       <Stack.Screen name='Dish9' component={Dish9} />
       <Stack.Screen name='Dish_Tab9' component={Dish_Tab9} />
       <Stack.Screen name='Dish_NewProduct9' component={Dish_NewProduct9} />
       <Stack.Screen name='Dish_Brands9' component={Dish_Brands9} />
       <Stack.Screen name='Dish_All_Product9' component={Dish_All_Product9} />
       <Stack.Screen name='Dish_Detail9' component={Dish_Detail9} />
       

       <Stack.Screen name='Dish10' component={Dish10} />
       <Stack.Screen name='Dish_Tab10' component={Dish_Tab10} />
       <Stack.Screen name='Dish_NewProduct10' component={Dish_NewProduct10} />
       <Stack.Screen name='Dish_Detail10' component={Dish_Detail10} />
       <Stack.Screen name='Dish_All_Product10' component={Dish_All_Product10} />

       <Stack.Screen name='CategorieAllProduct2' component={CategorieAllProduct2} />
       <Stack.Screen name='CategorieAllProduct3' component={CategorieAllProduct3} />
       <Stack.Screen name='CategorieAllProduct4' component={CategorieAllProduct4} />
       <Stack.Screen name='CategorieAllProduct5' component={CategorieAllProduct5} />
       <Stack.Screen name='CategorieAllProduct6' component={CategorieAllProduct6} />
       <Stack.Screen name='CategorieAllProduct7' component={CategorieAllProduct7} />
       <Stack.Screen name='Categories_All_Product8' component={Categories_All_Product8} />
       <Stack.Screen name='Categories_All_Product9' component={Categories_All_Product9} />
       <Stack.Screen name='Categories_All_Product10' component={Categories_All_Product10} />

        <Stack.Screen name='CategoriesList3' component={CategoriesList3} />
        <Stack.Screen name='CategoriesTab3' component={CategoriesTab3} />
        <Stack.Screen name='CategoriesDetail3' component={CategoriesDetail3} />
       
        <Stack.Screen name='CategoriesDetail4' component={CategoriesDetail4} />
       <Stack.Screen name='CategoriesList4' component={CategoriesList4} />
       <Stack.Screen name='CategoriesTab4' component={CategoriesTab4} />

       <Stack.Screen name='CategoriesList5' component={CategoriesList5} />
       <Stack.Screen name='CategoriesTab5' component={CategoriesTab5} />
       <Stack.Screen name='CategoriesDetail5' component={CategoriesDetail5} />
       <Stack.Screen name='CategorieNewProduct5' component={CategorieNewProduct5} />

       <Stack.Screen name='CategoriesList6' component={CategoriesList6} />
       <Stack.Screen name='CategoriesBrand6' component={CategoriesBrand6} />
       <Stack.Screen name='CategoriesTab6' component={CategoriesTab6} />
       <Stack.Screen name='CategoriesDetail6' component={CategoriesDetail6} />
       <Stack.Screen name='CategorieNewProduct6' component={CategorieNewProduct6} />

       <Stack.Screen name='CategoriesList7' component={CategoriesList7} />
       <Stack.Screen name='CategoriesTab7' component={CategoriesTab7} />
       <Stack.Screen name='CategoriesDetail7' component={CategoriesDetail7} />
       <Stack.Screen name='CategoriesBrand7' component={CategoriesBrand7} />

       <Stack.Screen name='CategoriesList8' component={CategoriesList8} />
       <Stack.Screen name='CategoriesTab8' component={CategoriesTab8} />
       <Stack.Screen name='CategoriesDetail8' component={CategoriesDetail8} />

       <Stack.Screen name='CategoriesList9' component={CategoriesList9} />
       <Stack.Screen name='CategoriesTab9' component={CategoriesTab9} />
       <Stack.Screen name='CategoriesDetail9' component={CategoriesDetail9} />

       <Stack.Screen name='CategoriesList10' component={CategoriesList10} />
       <Stack.Screen name='CategoriesTab10' component={CategoriesTab10} />
       <Stack.Screen name='CategoriesDetail10' component={CategoriesDetail10} />



       <Stack.Screen name='Categories_new_product_props' component={Categories_new_product_props} />

       <Stack.Screen name='SearchStack' component={SearchStack} />

       {/* Supplier detail brands */}

       <Stack.Screen name='Brand_1'  component={Brand_1} />

       <Stack.Screen name='Brand3_D_388' component={Brand3_D_388} />
       <Stack.Screen name='Brand_Tab_388' component={Brand_Tab_388} />
       <Stack.Screen name='Brand_all_product_388' component={Brand_all_product_388} />

       
       <Stack.Screen name='Brand3_D_363' component={Brand3_D_363} />
       <Stack.Screen name='Brand_Tab_363' component={Brand_Tab_363} />
       <Stack.Screen name='Brand_all_product_363' component={Brand_all_product_363} />

       <Stack.Screen name='Brand4_D_357' component={Brand4_D_357} />
       <Stack.Screen name='Brand_Tab_357' component={Brand_Tab_357} />
       <Stack.Screen name='Brand_all_product_357' component={Brand_all_product_357} />

       <Stack.Screen name='Brand6_D_350' component={Brand6_D_350} />
       <Stack.Screen name='Brand_Tab_350' component={Brand_Tab_350} />
       <Stack.Screen name='Brand_all_product_350'  component={Brand_all_product_350} />

       <Stack.Screen name='Brand6_D_349'  component={Brand6_D_349} />
       <Stack.Screen name='Brand_Tab_349' component={Brand_Tab_349} />
       <Stack.Screen name='Brand_all_product_349' component={Brand_all_product_349} />

       <Stack.Screen name='Brand6_D_348' component={Brand6_D_348} />
       <Stack.Screen name='Brand_Tab_348' component={Brand_Tab_348} />
       <Stack.Screen name='Brand_all_product_348' component={Brand_all_product_348} />

       <Stack.Screen name='Brand7_D_362' component={Brand7_D_362} />
       <Stack.Screen name='Brand_Tab_362' component={Brand_Tab_362} />
       <Stack.Screen name='Brand_all_product_362' component={Brand_all_product_362} />

       <Stack.Screen name='Brand7_D_346' component={Brand7_D_346} />
       <Stack.Screen name='Brand_Tab_346' component={Brand_Tab_346} />
       <Stack.Screen name='Brand_all_product_346' component={Brand_all_product_346} />

       <Stack.Screen name='Brand7_D_345' component={Brand7_D_345} />
       <Stack.Screen name='Brand_Tab_345' component={Brand_Tab_345} />
       <Stack.Screen name='Brand_all_product_345' component={Brand_all_product_345} />

       <Stack.Screen name='Brand7_D_344' component={Brand7_D_344} />
       <Stack.Screen name='Brand_Tab_344' component={Brand_Tab_344} />
       <Stack.Screen name='Brand_all_product_344' component={Brand_all_product_344} />

       <Stack.Screen name='Brand8_D_354' component={Brand8_D_354} />
       <Stack.Screen name='Brand_Tab_354' component={Brand_Tab_354} />
       <Stack.Screen name='Brand_all_product_354' component={Brand_all_product_354} />

       <Stack.Screen name='Brand8_D_308' component={Brand8_D_308} />
       <Stack.Screen name='Brand_Tab_308' component={Brand_Tab_308} />
       <Stack.Screen name='Brand_all_product_308' component={Brand_all_product_308} />

       <Stack.Screen name='Brand8_D_305' component={Brand8_D_305} />
       <Stack.Screen name='Brand_Tab_305' component={Brand_Tab_305} />
       <Stack.Screen name='Brand_all_product_305' component={Brand_all_product_305} />

       <Stack.Screen name='Cart2' component={Cart2} />
       <Stack.Screen name='Cart_Flatlist' component={Cart_Flatlist} />
       <Stack.Screen name='Cart_Detail1' component={Cart_Detail1} />
       <Stack.Screen name='Cart_BottomSheet' component={Cart_BottomSheet} />
       <Stack.Screen name='Cart_BottomSheet_5' component={Cart_BottomSheet_5} />
       <Stack.Screen name='Cart_BottomSheet_3' component={Cart_BottomSheet_3} />
       <Stack.Screen name='Cart_BottomSheet_2' component={Cart_BottomSheet_2} />
       <Stack.Screen name='Cart_BottomSheet_4' component={Cart_BottomSheet_4} />
       <Stack.Screen name='Cart_BottomSheet_1' component={Cart_BottomSheet_1} />
       <Stack.Screen name='Quote_BottomSheet' component={Quote_BottomSheet} />
       <Stack.Screen name='GetQuote_BottomSheet' component={GetQuote_BottomSheet} />
       <Stack.Screen name='GetQuote_WheelPicker' component={GetQuote_WheelPicker} />
       <Stack.Screen name='AlertBox' component={AlertBox} />
       <Stack.Screen name='AddToCart_Bs' component={AddToCart_Bs} />
       <Stack.Screen name='Pieces_Picker' component={Pieces_Picker} />
       <Stack.Screen name='UpdateQuantity_BS' component={UpdateQuantity_BS} />
       <Stack.Screen name='UpdateQuantity_Picker' component={UpdateQuantity_Picker} />
       <Stack.Screen name='AwaitingQuote_BS' component={AwaitingQuote_BS} />
       <Stack.Screen name='Unit_Picker' component={Unit_Picker} />

       <Stack.Screen name='SettingScreen' component={SettingScreen} />


       

    

  
       

      
      
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;

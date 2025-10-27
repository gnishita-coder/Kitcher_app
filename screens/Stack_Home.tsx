// SettingsStack.js

import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import Home from './Home';
import ProductDetailPage from './ProductDetailPage';
import ProductMoreDetail from './ProductMoreDetail';
import NewProductData from './NewProductData';
import ProductMoreDetail2 from './ProductMoreDetail2';
import ProductMoreDetail3 from './ProductMoreDetail3';
import ProductMoreDetail4 from './ProductMoreDetail4';
import ProductMoreDetail5 from './ProductMoreDetail5';
import ProductMoreDetail6 from './ProductMoreDetail6';
import ProductMoreDetail7 from './ProductMoreDetail7';
import ProductMoreDetail8 from './ProductMoreDetail8';
import ProductMoreDetail9 from './ProductMoreDetail9';
import ProductMoreDetail10 from './ProductMoreDetail10';
import SupplierDetail from './SupplierDetail';
import SupplierDetailTabs from '../props/SupplierDetailTabs';
import SupplierDetailList from '../props/SupplierDetailList';
import CategoriesList from './CategoriesList';
import SupplierDetail2 from './SupplierDetail2';
import SupplierDetail3 from './SupplierDetail3';
import SupplierDetail4 from './SupplierDetail4';
import SupplierDetail5 from './SupplierDetail5';
import SupplierDetail6 from './SupplierDetail6';
import SupplierDetail7 from './SupplierDetail7';
import SupplierDetail8 from './SupplierDetail8';
import SupplierDetail9 from './SupplierDetail9';
import SupplierDetail10 from './SupplierDetail10';
import CategoriesList2 from './CategoriesList2';
import CategoriesList3 from './CategoriesList3';
import CategoriesList4 from './CategoriesList4';
import CategoriesList5 from './CategoriesList5';
import CategoriesList6 from './CategoriesList6';
import CategoriesList7 from './CategoriesList7';
import CategoriesList8 from './CategoriesList8';
import Dish1 from './Dish1';
import Dish2 from './Dish2';
import Dish3 from './Dish3';
import Dish4 from './Dish4';
import Dish5 from './Dish5';
import Dish6 from './Dish6';
import Dish7 from './Dish7';
import Dish8 from './Dish8';
import Dish9 from './Dish9';
import Dish10 from './Dish10';
import CategoriesList10 from './CategoriesList10';
import CategoriesList9 from './CategoriesList9';
import Brand3_D_388 from '../props/Brand3_D_388';
import Brand3_D_363 from '../props/Brand3_D_363';
import Brand4_D_357 from '../props/Brand4_D_357';
import Brand6_D_350 from '../props/Brand6_D_350';
import Brand6_D_349 from '../props/Brand6_D_349';
import Brand6_D_348 from '../props/Brand6_D_348';
import Brand7_D_362 from '../props/Brand7_D_362';
import Brand7_D_346 from '../props/Brand7_D_346';
import Brand7_D_345 from '../props/Brand7_D_345';
import Brand7_D_344 from '../props/Brand7_D_344';
import Brand8_D_354 from '../props/Brand8_D_354';
import Cart2 from './Cart2';
import Cart_Detail1 from '../props/Cart_Detail1';
import Cart_BottomSheet_5 from './Cart_BottomSheet_5';
import Cart_BottomSheet_3 from './Cart_BottomSheet_3';
import Cart_BottomSheet_2 from './Cart_BottomSheet_2';


const Stack = createStackNavigator();

const Stack_Home = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="ProductDetailPage" component={ProductDetailPage} />
      <Stack.Screen name="ProductMoreDetail" component={ProductMoreDetail} />
      <Stack.Screen name='NewProductData' component={NewProductData}/>
      <Stack.Screen name='ProductMoreDetail2' component={ProductMoreDetail2} />
      <Stack.Screen name='ProductMoreDetail3' component={ProductMoreDetail3}/>
      <Stack.Screen name='ProductMoreDetail4' component={ProductMoreDetail4} />
      <Stack.Screen name='ProductMoreDetail5' component={ProductMoreDetail5} />
      <Stack.Screen name='ProductMoreDetail6' component={ProductMoreDetail6} />
      <Stack.Screen name='ProductMoreDetail7' component={ProductMoreDetail7} />
      <Stack.Screen name='ProductMoreDetail8' component={ProductMoreDetail8} />
      <Stack.Screen name='ProductMoreDetail9' component={ProductMoreDetail9} />
      <Stack.Screen name='ProductMoreDetail10' component={ProductMoreDetail10} />
      <Stack.Screen name="SupplierDetail"      component={SupplierDetail} />
      <Stack.Screen name='SupplierDetailTabs' component={SupplierDetailTabs} />
      <Stack.Screen name='SupplierDetailList' component={SupplierDetailList} />
      <Stack.Screen name='CategoriesList' component={CategoriesList} />
      <Stack.Screen name='SupplierDetail2' component={SupplierDetail2} />
      <Stack.Screen name='SupplierDetail3' component={SupplierDetail3} />
      <Stack.Screen name='SupplierDetail4' component={SupplierDetail4} />
      <Stack.Screen name='SupplierDetail5' component={SupplierDetail5} />
      <Stack.Screen name='SupplierDetail6' component={SupplierDetail6} />
      <Stack.Screen name='SupplierDetail7' component={SupplierDetail7} />
      <Stack.Screen name='SupplierDetail8' component={SupplierDetail8} />
      <Stack.Screen name='SupplierDetail9' component={SupplierDetail9} />
       <Stack.Screen name='SupplierDetail10' component={SupplierDetail10} />
       
       <Stack.Screen name='CategoriesList2' component={CategoriesList2} />
       <Stack.Screen name='CategoriesList3' component={CategoriesList3} />
       <Stack.Screen name='CategoriesList4' component={CategoriesList4} />
       <Stack.Screen name='CategoriesList5' component={CategoriesList5} />
       <Stack.Screen name='CategoriesList6' component={CategoriesList6} />
       <Stack.Screen name='CategoriesList7' component={CategoriesList7} />
       <Stack.Screen name='CategoriesList8' component={CategoriesList8} />
       <Stack.Screen name='Dish1' component={Dish1} />
       <Stack.Screen name='Dish2' component={Dish2} />
       <Stack.Screen name='Dish3' component={Dish3} />
       <Stack.Screen name='Dish4' component={Dish4} />
       <Stack.Screen name='Dish5' component={Dish5} />
       <Stack.Screen name='Dish6' component={Dish6} />
       <Stack.Screen name='Dish7' component={Dish7} />
       <Stack.Screen name='Dish8' component={Dish8} />
       <Stack.Screen name='Dish9' component={Dish9} />
       <Stack.Screen name='Dish10' component={Dish10} />
       <Stack.Screen name='CategoriesList10' component={CategoriesList10} />
       <Stack.Screen name='CategoriesList9' component={CategoriesList9} />


       <Stack.Screen name='Brand3_D_388' component={Brand3_D_388} />
       <Stack.Screen name='Brand3_D_363' component={Brand3_D_363} />
       <Stack.Screen name='Brand4_D_357' component={Brand4_D_357} />
      <Stack.Screen name='Brand6_D_350' component={Brand6_D_350} />
      <Stack.Screen name='Brand6_D_349' component={Brand6_D_349} />
      <Stack.Screen name='Brand6_D_348' component={Brand6_D_348} />
      <Stack.Screen name='Brand7_D_362' component={Brand7_D_362} />
      <Stack.Screen name='Brand7_D_346' component={Brand7_D_346} />
      <Stack.Screen name='Brand7_D_345' component={Brand7_D_345} />
      <Stack.Screen name='Brand7_D_344' component={Brand7_D_344} />
      <Stack.Screen name='Brand8_D_354' component={Brand8_D_354} />
      <Stack.Screen name='Cart2' component={Cart2} />
      <Stack.Screen name='Cart_Detail1' component={Cart_Detail1} />
      <Stack.Screen name='Cart_BottomSheet_5' component={Cart_BottomSheet_5} />
      <Stack.Screen name='Cart_BottomSheet_3' component={Cart_BottomSheet_3} />
      <Stack.Screen name='Cart_BottomSheet_2' component={Cart_BottomSheet_2} /> 
    
      
     
    </Stack.Navigator>
  );
};

export default Stack_Home;

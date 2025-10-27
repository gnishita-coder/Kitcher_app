import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  FlatList,
  ScrollView,
} from 'react-native';
import React, {useRef, useState} from 'react';
import UsedForProps from './UsedForProps';
import SimilarProducts from './SimilarProducts';

const DropDownProduct = () => {
  const [search, setSearch] = useState('');
  const [detailsClicked, setDetailsClicked] = useState(false);
  const [aboutBrandClicked, setAboutBrandClicked] = useState(false);

  const [aboutSupplierClicked, setAboutSupplierClicked] = useState(false);

  const [aboutIngredientsClicked, setAboutIngredientsClicked] = useState(false);

  const [aboutNutritionalClicked, setAboutNutritionalClicked] = useState(false);

  const [data, setData] = useState('');
  const searchRef = useRef();

  return (
    <View
      style={{
        flex: 1,
        paddingBottom: 20,
        top: 20,
        //backgroundColor: 'white',
        width: '100%',
      
      }}>
      {/* "DETAILS" dropdown */}
      <TouchableOpacity
        style={{
          width: '95%',
          height: 60,
          borderRadius: 10,
          borderWidth: 0.5,
          alignSelf: 'center',
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: 0,
          paddingRight: 15,
          borderColor: 'white',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 0},
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          backgroundColor: 'white',
          borderBottomColor: 'white',
        }}
        onPress={() => {
          setDetailsClicked(!detailsClicked);
        }}>
        <Text
          style={{
            position: 'absolute',
            left: 30,
            fontWeight: '600',
            fontSize: 14,
            color: '#424242',
          }}>
          DETAILS
        </Text>

        {detailsClicked ? (
          <Image
            source={require('../assets/productDetail/upload.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        ) : (
          <Image
            source={require('../assets/productDetail/dropdown.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        )}
      </TouchableOpacity>
      {detailsClicked ? (
        <View
          style={{
            width: '95%',
            height: 250,
            shadowColor: "#000000",
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity:  0.15,
            shadowRadius: 1.00,
            elevation: 1,
            marginTop: -5,
            
            

            alignSelf: 'center',

            backgroundColor: 'white',
            borderBottomEndRadius: 10,
            borderBottomStartRadius: 10,
            
            
            
          }}>
          <View
            style={{
              height: 234,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
    
            <Text
              style={{
                fontSize: 12,
                fontWeight: '400',
                lineHeight: 18,
                color: '#757575',
                textAlign: 'left',
              }}>
              Mutti® Pizza Sauce with Spices (Salsa per Pizza Aromatizzata) is a
              rich combination of 100% Italian sun-ripened tomatoes blended with
              traditional ingredients – aromatic basil, oregano, and onion. It
              spreads uniformly over the pizza giving it an enticing aroma,
              bright color, and rich taste. With 30% concentration, it is dense
              in texture and can be diluted with water without losing its rich
              consistency. This high performing product creates a greater yield
              and labor efficiencies in commercial kitchens. Restaurateurs who
              demand consistency use Mutti® Pizza Sauce with Spices so they can
              consistently delight their guests every time.
            </Text>
          </View>
        </View>
      ) : null}

      {/* "ABOUT THE BRAND" dropdown */}
      <TouchableOpacity
        style={{
          width: '95%',
          height: 60,
          borderRadius: 10,
          borderWidth: 0.5,
          alignSelf: 'center',
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: 0,
          paddingRight: 15,
          borderColor: 'white',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 0},
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          backgroundColor: 'white',
        }}
        onPress={() => {
          setAboutBrandClicked(!aboutBrandClicked);
        }}>
        <Text
          style={{
            position: 'absolute',
            left: 30,
            fontWeight: '500',
            fontSize: 14,
            color: '#424242',
          }}>
          ABOUT THE BRAND
        </Text>
        {aboutBrandClicked ? (
          <Image
            source={require('../assets/productDetail/upload.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        ) : (
          <Image
            source={require('../assets/productDetail/dropdown.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        )}
      </TouchableOpacity>
      {aboutBrandClicked ? (
        <View
          style={{
            width: '95%',
            height: 50,
            shadowColor: "#000000",
shadowOffset: {
  width: 0,
  height: 1,
},
shadowOpacity:  0.15,
shadowRadius: 1.00,
elevation: 1,
            marginTop: -5,

            alignSelf: 'center',

            backgroundColor: 'white',
            borderBottomEndRadius: 10,
            borderBottomStartRadius: 10,
          }}>
          <View
            style={{
              height: 40,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            {/* Render your "ABOUT THE BRAND" content here */}
            <Text>About the Brand Content Goes Here</Text>
          </View>
        </View>
      ) : null}

      {/* SUPPLIER DETAILS */}
      <TouchableOpacity
        style={{
          width: '95%',
          height: 60,
          borderRadius: 10,
          borderWidth: 0.5,
          alignSelf: 'center',
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: 0,
          paddingRight: 15,
          borderColor: 'white',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 0},
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          backgroundColor: 'white',
        }}
        onPress={() => {
          setAboutSupplierClicked(!aboutSupplierClicked);
        }}>
        <Text
          style={{
            position: 'absolute',
            left: 30,
            fontWeight: '500',
            fontSize: 14,
            color: '#424242',
          }}>
          SUPPLIER DETAILS
        </Text>
        {aboutSupplierClicked ? (
          <Image
            source={require('../assets/productDetail/upload.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        ) : (
          <Image
            source={require('../assets/productDetail/dropdown.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        )}
      </TouchableOpacity>
      {aboutSupplierClicked ? (
        <View
          style={{
            width: '95%',
            height: 50,
            shadowColor: "#000000",
            shadowOffset: {
              width: 0,
              height: 1,
            },
            shadowOpacity:  0.15,
            shadowRadius: 1.00,
            elevation: 1,
            marginTop: -5,

            alignSelf: 'center',

            backgroundColor: 'white',
            borderBottomEndRadius: 10,
            borderBottomStartRadius: 10,
          }}>
          <View
            style={{
              height: 40,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            {/* Render your "ABOUT THE BRAND" content here */}
            <Text>About the Brand Content Goes Here</Text>
          </View>
        </View>
      ) : null}

      {/* INGREDIENTS */}
      <TouchableOpacity
        style={{
          width: '95%',
          height: 60,
          borderRadius: 10,
          borderWidth: 0.5,
          alignSelf: 'center',
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: 0,
          paddingRight: 15,
          borderColor: 'white',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 0},
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          backgroundColor: 'white',
        }}
        onPress={() => {
          setAboutIngredientsClicked(!aboutIngredientsClicked);
        }}>
        <Text
          style={{
            position: 'absolute',
            left: 30,
            fontWeight: '500',
            fontSize: 14,
            color: '#424242',
          }}>
          INGREDIENTS
        </Text>
        {aboutIngredientsClicked ? (
          <Image
            source={require('../assets/productDetail/upload.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        ) : (
          <Image
            source={require('../assets/productDetail/dropdown.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        )}
      </TouchableOpacity>
      {aboutIngredientsClicked ? (
        <View
          style={{
            width: '95%',
            height: 50,
            shadowColor: "#000000",
shadowOffset: {
  width: 0,
  height: 1,
},
shadowOpacity:  0.15,
shadowRadius: 1.00,
elevation: 1,
            marginTop: -5,

            alignSelf: 'center',

            backgroundColor: 'white',
            borderBottomEndRadius: 10,
            borderBottomStartRadius: 10,
          }}>
          <View
            style={{
              height: 40,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            {/* Render your "ABOUT THE BRAND" content here */}
            <Text>About the Brand Content Goes Here</Text>
          </View>
        </View>
      ) : null}

      {/* NUTRITIONAL VALUES */}
      <TouchableOpacity
        style={{
          width: '95%',
          height: 60,
          borderRadius: 10,
          borderWidth: 0.5,
          alignSelf: 'center',
          marginTop: 10,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingLeft: 0,
          paddingRight: 15,
          borderColor: 'white',
          shadowColor: '#000',
          shadowOffset: {width: 0, height: 0},
          shadowOpacity: 0.1,
          shadowRadius: 10,
          elevation: 5,
          backgroundColor: 'white',
        }}
        onPress={() => {
          setAboutNutritionalClicked(!aboutNutritionalClicked);
        }}>
        <Text
          style={{
            position: 'absolute',
            left: 30,
            fontWeight: '500',
            fontSize: 14,
            color: '#424242',
          }}>
          NUTRITIONAL VALUES
        </Text>
        {aboutNutritionalClicked ? (
          <Image
            source={require('../assets/productDetail/upload.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        ) : (
          <Image
            source={require('../assets/productDetail/dropdown.png')}
            style={{width: 20, height: 20, position: 'absolute', right: 40}}
          />
        )}
      </TouchableOpacity>
      {aboutNutritionalClicked ? (
        <View
          style={{
            width: '95%',
            height: 50,
            shadowColor: "#000000",
shadowOffset: {
  width: 0,
  height: 1,
},
shadowOpacity:  0.15,
shadowRadius: 1.00,
elevation: 1,
            marginTop: -5,

            alignSelf: 'center',

            backgroundColor: 'white',
            borderBottomEndRadius: 10,
            borderBottomStartRadius: 10,
            borderColor: 'white',
          }}>
          <View
            style={{
              height: 40,
              width: 310,
              backgroundColor: 'white',
              alignSelf: 'center',
            }}>
            {/* Render your "ABOUT THE BRAND" content here */}
            <Text>About the Brand Content Goes Here</Text>
          </View>
        </View>
      ) : null}

      {/* Used for */}
      <View
        style={{
          height: 150,
          top: 15,
          width: '94%',
          alignSelf: 'center',
          backgroundColor: 'white',
        }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            height: 40,
            backgroundColor: 'white',
          }}>
          <Text
            style={{
              fontSize: 19,
              color: '#000000',
              position: 'absolute',
              top: 4,
              left: 0,
              textAlign: 'center',
              fontWeight: '700',
            }}>
            Used For
          </Text>
        </View>

        <View style={{width: '100%', height: 108.5, bottom: 15}}>
          <UsedForProps />
        </View>
      </View>

      {/* Similar product */}

      <View
        style={{
          height: 313,
          top: 30,
          width: '94%',
          backgroundColor: 'white',
          alignSelf: 'center',
        }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            height: 40,
            backgroundColor: 'white',
          }}>
          <Text
            style={{
              fontSize: 19,
              color: '#000000',
              position: 'absolute',
              top: 0,
              left: 0,
              fontWeight: '700',
            }}>
            Similar Products
          </Text>

          <TouchableOpacity
            style={{
              flexDirection: 'row',
              height: 40,
              position: 'absolute',
              right: 20,
            }}>
            <Text
              style={{
                fontSize: 15,
                color: '#424242',
                top: 5,
                right: 5,
                fontWeight: '500',
              }}>
              See More
            </Text>
            <Image
              style={{top: 10, left: 10}}
              source={require('../assets/Vector.png')}
            />
          </TouchableOpacity>
        </View>

        <View style={{width: '100%', height: 293}}>
          <SimilarProducts />
        </View>
      </View>

      {/* More from supplier */}
      <View
        style={{
          height: 313,
          top: 45,
          width: '94%',
          backgroundColor: 'white',
          alignSelf: 'center',
        }}>
        <View
          style={{
            flexDirection: 'row',
            width: '100%',
            height: 40,
            backgroundColor: 'white',
          }}>
          <Text
            style={{
              fontSize: 18,
              color: '#000000',
              position: 'absolute',
              top: 0,
              left: 0,
              fontWeight: '700',
            }}>
            More from the Supplier
          </Text>

          <TouchableOpacity
            style={{
              flexDirection: 'row',
              height: 40,
              position: 'absolute',
              right: 20,
            }}>
            <Text
              style={{
                fontSize: 15,
                color: '#424242',
                top: 5,
                right: 5,
                fontWeight: '500',
              }}>
              See More
            </Text>
            <Image
              style={{top: 10, left: 10}}
              source={require('../assets/Vector.png')}
            />
          </TouchableOpacity>
        </View>

        <View style={{width: '100%', height: 293}}>
          <SimilarProducts />
        </View>
      </View>

      <View
        style={{width: '100%', height: 42, backgroundColor: 'white', top: 45}}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '500',
            color: '#272728',
            left: 20,
            top: 10,
          }}>
          Price: €5.00 per unit (€21.00/kg)
        </Text>
      </View>

      <View
        style={{width: '100%', height: 58, backgroundColor: 'white', top: 45}}>
        <View
          style={{
            width: 360,
            height: 48,
            backgroundColor: 'white',
            alignSelf: 'center',
            flexDirection: 'row',
          }}>
          <TouchableOpacity
            style={{
              width: 177,
              height: 48,
              borderRadius: 11,
              borderWidth: 1,
              borderColor: '#DA5466',
              backgroundColor: '#FDF8F9',
            }}>
            <Text
              style={{
                fontSize: 12,
                color: '#DA5466',
                fontWeight: '500',
                textAlign: 'center',
                top: 12,
              }}>
              Decline
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{
              width: 177,
              height: 48,
              borderRadius: 11,
              borderWidth: 1,
              borderColor: '#297948',
              position: 'absolute',
              right: 0,
              backgroundColor: '#E9F1EC',
            }}>
            <Text
              style={{
                fontSize: 12,
                color: '#297948',
                fontWeight: '500',
                textAlign: 'center',
                top: 12,
              }}>
              Accept
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default DropDownProduct;

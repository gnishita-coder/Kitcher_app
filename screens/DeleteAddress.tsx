import React, {useState} from 'react';
import {
  View,
  Text,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import {Picker} from '@react-native-community/picker';

const DeleteAddress = ({navigation}: any) => {
  const [companyName, setCompanyName] = useState('');
  const [companyNumber, setComapnyNumber] = useState('');
  const [vatNo, setVatNo] = useState('');
  const [directorFullName, setDirectorFullName] = useState('');
  const [directorID, setDirectorID] = useState('');
  const [placeholderFocused, setPlaceholderFocused] = useState(false);

  const handleFocus = () => {
    setPlaceholderFocused(true);
  };

  const handleBlur = () => {
    setPlaceholderFocused(false);
  };

  return (
    <KeyboardAvoidingView
      style={{flex: 1, backgroundColor: 'white'}}
      enabled
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView bounces={false} contentContainerStyle={{flexGrow: 1}}>
        <View>
          <Image
            style={{width: 40, height: 40, top: 11.83, left: 9}}
            source={require('../assets/back.png')}
          />
          <Text style={styles.headerText}>Delivery address</Text>
        </View>

        {/* Address name */}

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            onChangeText={text => setCompanyName(text)}
            value={companyName}
            placeholder="Address name"
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <View
            style={[
              styles.line,
              {borderBottomColor: placeholderFocused ? 'red' : '#E3E3E5'},
            ]}
          />
        </View>

        {/* Adress */}

        <View style={styles.inputContainer}>
          <TextInput
            style={[styles.input, {top: 25}]}
            onChangeText={text => setComapnyNumber(text)}
            value={companyNumber}
            placeholder="Adress"
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <View
            style={[
              styles.line,
              styles.lineCompanyNo,
              {borderBottomColor: placeholderFocused ? 'red' : '#E3E3E5'},
            ]}
          />
        </View>

        {/* Vat No */}

        <View style={styles.inputContainer}>
          <Text
            style={{fontSize: 14, position: 'absolute', bottom: 80, left: 15}}>
            Zip code
          </Text>
          <TextInput
            style={[styles.input, {top: 15}]}
            onChangeText={text => setVatNo(text)}
            value={vatNo}
            placeholder="0000-0000"
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <View
            style={[
              styles.line,
              styles.lineVatNo,
              {borderBottomColor: placeholderFocused ? 'red' : '#E3E3E5'},
            ]}
          />
        </View>

        {/* Adress */}

        <View style={styles.addressContain}>
          <TextInput
            style={[styles.input, {top: 6}]}
            onChangeText={text => setComapnyNumber(text)}
            value={companyNumber}
            placeholder="Adress"
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <View
            style={[
              styles.line,
              styles.lineAddress,
              {borderBottomColor: placeholderFocused ? 'red' : '#E3E3E5'},
            ]}
          />
        </View>
      </ScrollView>

      {/* Continue Button */}
      <TouchableOpacity
        style={styles.continueButton}
        onPress={() => navigation.navigate('DeleteAddress')}>
        <Text style={styles.continueButtonText}>Save Address</Text>
      </TouchableOpacity>

      <View style={{position: 'absolute', bottom: 10, alignSelf: 'center'}}>
        <Image source={require('../assets/Home.png')} />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  headerText: {
    width: 254,
    height: 34,
    position: 'absolute',
    top: 15.02,
    left: 70,
    color: '#424242',
    textAlignVertical: 'center',
    textAlign: 'center',
    fontSize: 18,
  },
  inputContainer: {
    width: 375,
    height: 100,
    backgroundColor: 'white',
    paddingTop: 30, // Adjust this value as needed for equal gaps
    paddingLeft: 16,
  },
  input: {
    fontSize: 16,
    lineHeight: 20,
    color: '#858587',
    position: 'absolute',
    top: 50, // Adjust this value to vertically center the input text
    left: 12,
  },
  line: {
    position: 'absolute',
    top: 95, // Adjust this value to position the line properly
    flex: 1,
    alignItems: 'center',
    left: 15,
    width: 360,
    borderBottomWidth: 1,
  },
  linePicker: {
    position: 'absolute',
    top: 85, // Adjust this value to position the line properly
    flex: 1,
    alignItems: 'center',
    left: 15,

    width: 360,
    borderBottomWidth: 1,
  },
  lineCompanyNo: {
    position: 'absolute',
    top: 70, // Adjusted top value
    flex: 1,
    alignItems: 'center',
    left: 15,
    width: 360,
    borderBottomWidth: 1,
  },
  lineVatNo: {
    position: 'absolute',
    top: 60, // Adjusted top value
    flex: 1,
    alignItems: 'center',
    left: 15,
    width: 360,
    borderBottomWidth: 1,
  },
  lineDirectorName: {
    position: 'absolute',
    top: 55, // Adjusted top value
    flex: 1,
    alignItems: 'center',
    left: 15,
    width: 360,
    borderBottomWidth: 1,
  },
  lineDirectorId: {
    position: 'absolute',
    top: 50, // Adjusted top value
    flex: 1,
    alignItems: 'center',
    left: 15,
    width: 360,
    borderBottomWidth: 1,
  },
  continueButton: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,

    textAlign: 'center',
    backgroundColor: 'white',
    borderColor: '#DA5466',

    fontSize: 14,
    fontWeight: 'bold',
    width: Dimensions.get('window').width - 40,
    marginBottom: 30,
    alignSelf: 'center',
  },
  continueButtonText: {
    color: '#DA5466',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  addressContain: {
    width: 375,
    height: 100,
    backgroundColor: 'white',
    paddingTop: 50, // Adjust this value as needed for equal gaps
    paddingLeft: 16,
    position: 'absolute',
    top: 340,
  },
  lineAddress: {
    position: 'absolute',
    top: 50, // Adjusted top value
    flex: 1,
    alignItems: 'center',
    left: 15,
    width: 360,
    borderBottomWidth: 1,
  },
});
export default DeleteAddress;

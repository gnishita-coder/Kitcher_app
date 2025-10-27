import React, {useRef, useState} from 'react';
import {
  View,
  KeyboardAvoidingView,
  SafeAreaView,
  StyleSheet,
  ScrollView,
  Text,
  Platform,
  TouchableWithoutFeedback,
  Button,
  Keyboard,
  TextInput,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import OtpInputs from 'react-native-otp-inputs';

const OTP = ({navigation}: any) => {
  const handleChangeText = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOTP(newOtp.join(''));
    if (text === '' && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const [otp, setOTP] = useState<string>('');
  const inputRefs = useRef<TextInput[]>([]);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#FFFFFF'}}>
      <ScrollView contentContainerStyle={{flexGrow: 1}}>
        <View style={{flex: 1}}>
          <View style={{padding: 10}}>
           <TouchableOpacity   onPress={() => navigation.navigate('LoginScreen')}>
           <Image
              style={{width: 50, height: 50, left:10, top:10}}
              source={require('../assets/Left.png')}
            />
           </TouchableOpacity>
          </View>
          <View style={{marginLeft: 25, position:'absolute', top:90}}>
            <Text style={{fontSize: 28, fontWeight: '900', color: '#000'}}>
              OTP Verification
            </Text>
          </View>

          <View style={{position:'absolute', top:145, left:30}}>
            <Text
              style={{
                color: '#858587',
                fontSize: 15,
                fontFamily: 'Poppins',
                fontWeight:'500'
              }}>
              Enter the OTP sent to your email address
            </Text>
          </View>

          <View
            style={{
              flexDirection: 'row',

              alignItems: 'flex-start',
              justifyContent: 'flex-start',
              left:25,
              position:'absolute',
              top:200
            }}>
            {[...Array(4)].map((_, index) => (
              <TextInput
                key={index}
                style={styles.input}
                keyboardType="numeric"
                maxLength={1}
                onChangeText={text => handleChangeText(text, index)}
                ref={ref => (inputRefs.current[index] = ref)}
              />
            ))}
          </View>

          <View style={{flexDirection: 'row', position:'absolute', left:28, top:260}}>
            <Text style={{fontSize: 14, color: 'gray'}}>
              Don't receive the?
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Resend OTP')}>
              <Text style={{color: '#DA5466', fontSize: 14}}> Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View
        style={{
          flexDirection: 'row',
          position: 'absolute',
          bottom: 90,
          alignSelf: 'center',
        }}>
        <Text style={{fontSize: 15, color: 'gray', fontWeight:'400'}}>
          If you don’t have an account?
        </Text>
        <TouchableOpacity onPress={() => navigation.navigate('Sign Up')}>
          <Text style={{color: '#DA5466', fontSize: 15, fontWeight:'500'}}> Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View
        style={{
            flexDirection: 'row',
            position: 'absolute',
            bottom: 25,
            alignSelf: 'center',
            borderRadius:10
        }}>
        <TouchableOpacity
          style={styles.veriftButton}
          onPress={() => navigation.navigate('LoginScreen')}>
          <Text
            style={{
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 'bold',

              textAlign: 'center',
            }}>
            Verify & Proceed
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#F1F1F1',
    backgroundColor: '#F1F1F1',
    paddingHorizontal: 10,
    marginHorizontal: 5,
    width: 48,
    height: 48,

    textAlign: 'center',
    fontSize: 18,
    borderRadius: 10,
  },
  veriftButton: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,

    textAlign: 'center',
    backgroundColor: '#DA5466',
    borderColor: '#FFFFFF',
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    width: Dimensions.get('window').width - 60,
  },
});
export default OTP;

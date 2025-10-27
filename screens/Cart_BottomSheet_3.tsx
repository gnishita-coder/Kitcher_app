import React, {useEffect, useState} from 'react';
import {BottomSheet} from '@rneui/themed';
import {
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  Text,
  TextInput,
  ScrollView,
} from 'react-native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import CheckBox from '@react-native-community/checkbox';
import { fetchDataFromAPI } from '../ApiService';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Member {
  id: number;
  first_name: string;
  last_name: string;
  fullname : string
 
}



const Cart_BottomSheet_3 = ({isVisible, setIsVisible, icon, setSelectedNotifiedMembers}: any) => {
  const [text, setText] = useState('');
  // const [isSelected1, setSelection1] = useState(false);
  // const [isSelected2, setSelection2] = useState(false);
  // const [isSelected3, setSelection3] = useState(false);
  // const [isSelected4, setSelection4] = useState(false);
 // const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
 // const [selectedMembers, setSelectedMembers] = useState({});

  const [members, setMembers] = useState<Member[]>([]); 
const [selectedMembers, setSelectedMembers] = useState<{ [key: number]: boolean }>({}); // Type for selectedMembers state

useEffect(() => {
  const fetchMemberList = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('userToken');
      const user_id = await AsyncStorage.getItem('client_id');
      const device_id = (await AsyncStorage.getItem('device_id')) || '123456'; 

      if (!token || !user_id) {
        setError('No token or user ID available');
        setLoading(false);
        return;
      }

   
      const response = await axios.post(
        'https://devlr.websiteserverhost.biz/devlm/kitcher/public/api/memberlist',
        {
          user_id: user_id,
          auth_token: token,
          device_id: device_id,
        }
      );


      console.log('Member List Response:', response.data);


      if (response.data && response.data.data && Array.isArray(response.data.data)) {
        setMembers(response.data.data); 

        const savedSelectedMembers = await AsyncStorage.getItem('selectedMembers');
        if (savedSelectedMembers) {
          setSelectedMembers(JSON.parse(savedSelectedMembers));
        }
      } else {
        setError('Failed to fetch members list');
      }
    } catch (error) {    
      setError('Error fetching members list');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  }; 

  if (isVisible) {
    fetchMemberList(); 
  }
}, [isVisible]); 


  const toggleMemberSelection = (id: number) => {
    setSelectedMembers((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  
  // useEffect(() => {
  //   if (!isVisible) {
  //     const selected = members.filter((member) => selectedMembers[member.id]);
  //     setSelectedNotifiedMembers(selected);
  //   }
  // }, [isVisible, selectedMembers]);

  useEffect(() => {
    const saveSelectedMembers = async () => {
      try {
        await AsyncStorage.setItem('selectedMembers', JSON.stringify(selectedMembers));
      } catch (error) {
        console.error('Error saving selected members:', error);
      }
    };
  
    if (!isVisible) {
      saveSelectedMembers();
      const selected = members.filter((member) => selectedMembers[member.id]);
      setSelectedNotifiedMembers(selected);
    }
  }, [isVisible, selectedMembers]);
  

  
  

  return (
    <SafeAreaProvider>
      <BottomSheet modalProps={{}} isVisible={isVisible}>
        <View
          style={{
            backgroundColor: 'white',
            width: '100%',
            height: 437,
            alignItems: 'center',
            borderRadius: 20,
          }}>
          <View style={{width: '85%', height: 25, backgroundColor: 'white'}}>
            <Image
              style={{alignSelf: 'center', top: 10}}
              source={require('../assets/cart/Home.png')}
            />
          </View>

          <View
            style={{
              width: '100%',
              height: 95,
              backgroundColor: 'white',
              top: 15,
            }}>
            <View
              style={{
                width: '90%',
                height: 40,
                backgroundColor: 'white',
                alignSelf: 'center',
                flexDirection: 'row',
              }}>
              <Text style={{fontSize: 27, fontWeight: '700', color: '#111827'}}>
                Notify
              </Text>

              <TouchableOpacity
                style={{position: 'absolute', right: 0}}
                onPress={() => setIsVisible(false)}>
                <Image
                  style={{width: 40, height: 40}}
                  source={require('../assets/cross.png')}
                />
              </TouchableOpacity>
            </View>

            <View
              style={{
                width: '90%',
                height: 48,
                backgroundColor: 'white',
                alignSelf: 'center',
                position: 'absolute',
                bottom: 0,
              }}>
              <Text
                style={{
                  fontSize: 16,
                  fontWeight: '400',
                  color: '#272728',
                  lineHeight: 23,
                }}>
                Products will automatically be sorted into a {'\n'}dedicated
                sub-cart for each supplier.
              </Text>
            </View>
          </View>


          <View
            style={{
              width: '100%',
             // height: 192,
             flex:1,
              backgroundColor: 'white',
              top: 30,
              flexDirection: 'column',
            }}>
             <ScrollView>
            {/* 1 */}
            {(members || []).map((member) => (
            <View 
            key={member.id}
             style={{width: '100%', height: 48, backgroundColor: 'white'}}>
              <View
                style={{
                  width: '70%',
                  height: 48,
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                }}>
                <CheckBox
                  //value={isSelected1}
                 // onValueChange={setSelection1}
                  style={{alignSelf: 'center'}}
                  value={selectedMembers[member.id] || false}
                  onValueChange={() => toggleMemberSelection(member.id)}
                  
                />
                <Text
                  style={{
                    marginLeft: 8,
                    color: '#111827',
                    fontSize: 15,
                    fontWeight: '600',
                    bottom: 1,
                  }}>
                  {/* John Borg (Me) */}
                  {/* {member.first_name} {member.last_name} */}
                  {member.fullname}
                </Text>
              </View>
            </View>
            ))}
            </ScrollView>

            {/* 2 */}
            {/* <View
              style={{
                width: '100%',
                height: 48,
                backgroundColor: 'white',
              }}>
              <View
                style={{
                  width: '70%',
                  height: 48,
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                }}>
                <CheckBox
                  value={isSelected2}
                  onValueChange={setSelection2}
                  style={{alignSelf: 'center'}}
                />
                <Text
                  style={{
                    marginLeft: 8,
                    color: '#111827',
                    fontSize: 15,
                    fontWeight: '600',
                    bottom: 1,
                  }}>
                  John Borg
                </Text>
              </View>
            </View> */}

            {/* 3 */}
            {/* <View
              style={{
                width: '100%',
                height: 48,
                backgroundColor: 'white',
              }}>
              <View
                style={{
                  width: '70%',
                  height: 48,
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                }}>
                <CheckBox
                  value={isSelected3}
                  onValueChange={setSelection3}
                  style={{alignSelf: 'center'}}
                />
                <Text
                  style={{
                    marginLeft: 8,
                    color: '#111827',
                    fontSize: 15,
                    fontWeight: '600',
                    bottom: 1,
                  }}>
                  John Borg
                </Text>
              </View>
            </View> */}

            {/* 4 */}
            {/* <View
              style={{
                width: '100%',
                height: 48,
                backgroundColor: 'white',
              }}>
              <View
                style={{
                  width: '70%',
                  height: 48,
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 8,
                  backgroundColor: 'white',
                  alignSelf: 'center',
                }}>
                <CheckBox
                  value={isSelected4}
                  onValueChange={setSelection4}
                  style={{alignSelf: 'center'}}
                />
                <Text
                  style={{
                    marginLeft: 8,
                    color: '#111827',
                    fontSize: 15,
                    fontWeight: '600',
                    bottom: 1,
                  }}>
                  John Borg
                </Text>
              </View>
            </View> */}
          </View>
        

          <View
            style={{
              width: '100%',
              height: 80,
              backgroundColor: 'white',
              position: 'absolute',
              bottom: 0,
            }}>
            <TouchableOpacity
              style={{
                width: '85%',
                height: 48,
                borderRadius: 10,
                borderColor: '#176C37',
                borderWidth: 1.3,
                alignSelf: 'center',
                top: 8,
              }}
              onPress={() => setIsVisible(false)}>
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: '700',
                  color: '#297948',
                  textAlign: 'center',
                  top: 10,
                }}>
                Continue
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </BottomSheet>
    </SafeAreaProvider>
  );
};

export default Cart_BottomSheet_3;

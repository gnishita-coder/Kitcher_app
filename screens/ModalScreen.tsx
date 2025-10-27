// import React, { useState, useRef } from 'react';
// import { View, TextInput, Text, TouchableOpacity, StyleSheet } from 'react-native';

// const ModalScreen = () => {
//   const [selectedValue, setSelectedValue] = useState('');
//   const [pickerOpen, setPickerOpen] = useState(false);
//   const inputRef = useRef(null);

//   const handleTextInputFocus = () => {
//     setPickerOpen(true);
//   };

//   const handleTextInputBlur = () => {
//     setPickerOpen(false);
//   };

//   const handleOptionPress = (value) => {
//     setSelectedValue(value);
//     setPickerOpen(false);
//     inputRef.current.focus(); // Focus on the TextInput after selecting an option
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={handleTextInputFocus}>
//         <View style={[styles.inputContainer, pickerOpen && styles.inputContainerOpen]}>
//           <TextInput
//             style={styles.input}
//             value={selectedValue}
//             onFocus={handleTextInputFocus}
//             onBlur={handleTextInputBlur}
//             ref={inputRef}
//           />
//         </View>
//       </TouchableOpacity>
//       {pickerOpen && (
//         <View style={styles.pickerContainer}>
//           <TouchableOpacity onPress={() => handleOptionPress('Hi')}>
//             <Text style={styles.option}>Hi</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => handleOptionPress('JavaScript')}>
//             <Text style={styles.option}>JavaScript</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => handleOptionPress('Python')}>
//             <Text style={styles.option}>Python</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={() => handleOptionPress('Ruby')}>
//             <Text style={styles.option}>Ruby</Text>
//           </TouchableOpacity>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   inputContainer: {
//     marginBottom: 10,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: 'gray',
//   },
//   inputContainerOpen: {
//     borderBottomColor: 'red',
//   },
//   input: {
//     height: 40,
//     width: 150,
//   },
//   pickerContainer: {
//     marginTop: 5,
//     padding: 5,
//     borderWidth: 1,
//     borderColor: 'gray',
//     backgroundColor: 'white',
//   },
//   option: {
//     paddingVertical: 5,
//   },
// });

// export default ModalScreen;

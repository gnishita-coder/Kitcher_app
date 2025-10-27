import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Modal from 'react-native-modal';

const AlertBox = ({ isVisible, onClose, message }: any) => {
  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose} style={styles.modal}>
      <View style={styles.alertContainer}>
        <Text style={styles.alertMessage}>{message}</Text>
        <TouchableOpacity onPress={onClose} style={styles.alertButton}>
          <Text style={styles.alertButtonText}>OK</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modal: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertContainer: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    alignItems: 'center',
  },
  alertMessage: {
    fontSize: 11,
    marginBottom: 20,
    textAlign: 'center',
    color:'black'
  },
  alertButton: {
    backgroundColor: '#DA5466',
    paddingVertical: 5,
    paddingHorizontal: 5,
    borderRadius: 5,
  },
  alertButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize:10
  },
});

export default AlertBox;

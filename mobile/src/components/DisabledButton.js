import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DisabledButton = ({ title, style, textStyle }) => {
  return (
    <View style={[styles.button, style]}>
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 350,
    height: 55,
    backgroundColor: '#E1E6F0',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: 'rgba(0, 0, 0, 0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
  },
  text: {
    color: '#8A94A6', // Example disabled text color
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DisabledButton;

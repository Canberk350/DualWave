import React from 'react';
import { TouchableOpacity, View, StyleSheet } from 'react-native';
import { colors } from '../theme/theme';

const CustomSwitch = ({ value, onValueChange }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onValueChange && onValueChange(!value)}
      style={[
        styles.switchContainer,
        { backgroundColor: value ? colors.teal : colors.textLight }
      ]}
    >
      <View
        style={[
          styles.knob,
          value ? styles.knobActive : styles.knobInactive
        ]}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  switchContainer: {
    width: 52,
    height: 28,
    borderRadius: 100,
    padding: 2,
    flexDirection: 'row',
    alignItems: 'center',
  },
  knob: {
    width: 26,
    height: 24,
    backgroundColor: '#FFFFFF',
    borderRadius: 100,
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
    elevation: 2,
  },
  knobActive: {
    marginLeft: 22, // 52 (width) - 26 (knob width) - 4 (paddings) = 22px shift
  },
  knobInactive: {
    marginLeft: 0,
  }
});

export default CustomSwitch;

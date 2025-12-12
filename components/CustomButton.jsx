import React from 'react';
import {Pressable, Text, StyleSheet } from 'react-native';

export function CustomButton({title, color='#007bff', onPress}) {

  return (
    <Pressable
      style={[styles.button, {backgroundColor: color}]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 40,
    borderRadius: 50,
    alignItems: 'center',
  },
  text: {
    color: '#000000ff',
    fontWeight: 'bold',
  },
});

/*nombre → nombre del producto
precio → precio del producto
imagen → imagen del producto a mostrar
onPress → función a llamar cuando se pulse la ProductCard → mostrar un alert con el nombre del producto seleccionado: Ej.: “Has seleccionado el producto Portátil”.
*/
import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';

export function ProductCard({ nombre, precio, imagen,onPress }) {
  return (
    <Pressable
        onPress={onPress}
        style={[{pressed}]}>
            <View>
                <Text>{nombre}</Text>
                <Text>{precio}</Text>
                <Image source={{uri:imagen}}style={styles.image} />

            </View>
    </Pressable>
  )
}


const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginVertical: 10,
    marginHorizontal: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
content: {
    padding: 12,
  },
  image: {
    width: '100%',
    height: 180,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 6,
  },
  desc: {
    fontSize: 14,
    color: '#666',
  },
});

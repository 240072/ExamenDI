import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet , Image} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

export default function products() {
  const [nombre, setCuadros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const obtenerCuadros = async () => {
      try {
        const respuesta = await fetch('https://raw.githubusercontent.com/ccn-sam/react-native-json-demo/refs/heads/main/cuadros.json');
        const datos = await respuesta.json();
        setCuadros(datos);
      } catch (error) {
        setError('Error al cargar cuadros');
      } finally {
        setCargando(false);
      }
    };

    obtenerCuadros();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.nombre}>{item.Nombre}</Text>
      <Text>{item.Precio}</Text>
      <Image>{item.Imagen}</Image>
    </View>
  );

  if (cargando) {
    return (
      <View style={styles.cargando}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text>Cargando cuadros...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.error}>
        <Text>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView  style={styles.container}>

        <FlatList
          data={cuadros}
          renderItem={renderItem}
          keyExtractor={(item) => item.Title.toString()}
          ListEmptyComponent={<Text>No se encontraron cuadros.</Text>}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,           
    padding: 20,
  },
  item: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  nombre: {
    fontWeight: 'bold',
  },
  cargando: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  error: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8d7da',
    padding: 20,
  },
});




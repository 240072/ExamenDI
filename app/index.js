import { View, Text, StyleSheet} from 'react-native';
import { TextInput } from 'react-native-web';
import { CustomButton } from '../components/CustomButton';

export default function Index(){
    const handlePress = (producto = texto) => {
        router.push({
            pathname: "/products"
        })        
    }
    return (
      <View style={{ flex: 1, justifyContent: 'center',
alignItems: 'center' }}>
    
        <View>
            <Text>Introduce una categoría:</Text>
            <TextInput 
                style={styles.input}
                onChangeText={texto}
            ></TextInput >
        </View>
        <View>
            <CustomButton title={'Buscar Productos'} color='#ff0000ff' onPress={handlePress} ></CustomButton>
        </View>
    </View>
    
  
  );
}

const styles = StyleSheet.create({
    input:{
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 6,
    },
})
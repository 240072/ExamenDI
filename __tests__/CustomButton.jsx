import { render, fireEvent } from '@testing-library/react-native';
import { CustomButton } from '../components/CustomButton';

test('muestra el Button con el nombre correcto', () => {
    const mockOnGButton = jest.fn();
    const { getByText } = render(<CustomButton title="Buscar Productos" onPress={mockOnGButton} />);
    fireEvent.press(getByText('Buscar Productos'));
    expect(mockOnGButton).toHaveBeenCalledWith('Buscar Productos');

});

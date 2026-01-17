import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  ViewStyle, 
  TextStyle 
} from 'react-native';
import { Colors } from '../../constants/Colors';

interface Props {
  title: string;
  onPress: () => void;
  variant?: 'buyNow' | 'addToCart' | 'secondary';
  loading?: boolean;
  style?: ViewStyle;
}

export const CustomButton: React.FC<Props> = ({ 
  title, 
  onPress, 
  variant = 'addToCart', 
  loading,
  style 
}) => {
  
  // Determine background color based on variant
  const getButtonStyle = (): ViewStyle => {
    switch (variant) {
      case 'buyNow':
        return { backgroundColor: Colors.light.buttonBuyNow };
      case 'secondary':
        return { 
          backgroundColor: Colors.light.buttonGeneric,
          borderWidth: 1,
          borderColor: Colors.light.borderMedium 
        };
      case 'addToCart':
      default:
        return { backgroundColor: Colors.light.buttonAddToCart };
    }
  };

  return (
    <TouchableOpacity 
      style={[styles.button, getButtonStyle(), style]} 
      onPress={onPress}
      activeOpacity={0.7}
      disabled={loading}
    >
      {loading ? (
        <ActivityIndicator color={Colors.light.black} />
      ) : (
        <Text style={styles.text}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 44,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 6,
    // Amazon style subtle shadow
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  text: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.light.text,
  },
});
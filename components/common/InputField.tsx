import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  TextInputProps, 
  ViewStyle 
} from 'react-native';
import { Colors } from '../../constants/Colors';

interface Props extends TextInputProps {
  label: string;
  error?: string;
  containerStyle?: ViewStyle;
}

export const InputField: React.FC<Props> = ({ 
  label, 
  error, 
  containerStyle, 
  ...props 
}) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={styles.label}>{label}</Text>
      
      <TextInput
        style={[
          styles.input,
          isFocused && styles.inputFocused,
          error ? styles.inputError : null
        ]}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholderTextColor={Colors.light.textMuted}
        {...props}
      />
      
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
    width: '100%',
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.light.text,
    marginBottom: 5,
    paddingLeft: 2,
  },
  input: {
    height: 45,
    backgroundColor: Colors.light.white,
    borderWidth: 1,
    borderColor: Colors.light.borderMedium,
    borderRadius: 4,
    paddingHorizontal: 12,
    fontSize: 15,
    color: Colors.light.text,
  },
  inputFocused: {
    borderColor: Colors.light.accent, // Amazon Orange border on focus
    borderWidth: 1.5,
    // Subtle glow effect
    shadowColor: Colors.light.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  inputError: {
    borderColor: Colors.light.error,
  },
  errorText: {
    color: Colors.light.error,
    fontSize: 12,
    marginTop: 4,
    fontWeight: '500',
  },
});
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  KeyboardAvoidingView, 
  Platform,
  ScrollView,
  Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { CustomButton } from '../../components/common/CustomButton';
import { Info, Square, CheckSquare } from 'lucide-react-native';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Toggle state
  
  const router = useRouter();

  const handleRegister = () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    // Mock registration success
    Alert.alert(
      "Account Created", 
      "Welcome to Amazon Clone!", 
      [{ text: "OK", onPress: () => router.replace('/(auth)/login') }]
    );
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Amazon Logo */}
        <View style={styles.logoContainer}>
          <Image 
            source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' }} 
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.header}>Create account</Text>

          <Text style={styles.label}>Your name</Text>
          <TextInput
            style={styles.input}
            placeholder="First and last name"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Mobile number or email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="At least 6 characters"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />
          
          <View style={styles.infoRow}>
            <Info size={14} color="#0066c0" />
            <Text style={styles.infoText}>Passwords must be at least 6 characters.</Text>
          </View>

          <Text style={styles.label}>Re-enter password</Text>
          <TextInput
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
          />

          {/* Show Password Checkbox Row */}
          <TouchableOpacity 
            style={styles.checkboxContainer} 
            onPress={() => setShowPassword(!showPassword)}
            activeOpacity={0.7}
          >
            {showPassword ? (
              <CheckSquare size={20} color="#0066c0" />
            ) : (
              <Square size={20} color="#a6a6a6" />
            )}
            <Text style={styles.checkboxLabel}>Show password</Text>
          </TouchableOpacity>

          <CustomButton 
            title="Verify email" 
            variant="buyNow" 
            onPress={handleRegister}
            style={styles.registerBtn}
          />

          <Text style={styles.disclaimer}>
            By creating an account, you agree to Amazon's <Text style={styles.link}>Conditions of Use</Text> and <Text style={styles.link}>Privacy Notice</Text>.
          </Text>

          <View style={styles.divider} />

          <View style={styles.loginPrompt}>
            <Text style={styles.alreadyText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/login')}>
              <Text style={styles.link}>Sign in</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 20, alignItems: 'center', paddingBottom: 40 },
  logoContainer: { marginTop: 20, marginBottom: 20 },
  logo: { width: 100, height: 50 },
  card: {
    width: '100%',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  header: { fontSize: 28, fontWeight: '400', marginBottom: 20, color: '#0F1111' },
  label: { fontSize: 13, fontWeight: 'bold', marginBottom: 5, color: '#0F1111' },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#a6a6a6',
    borderRadius: 3,
    paddingHorizontal: 10,
    marginBottom: 12,
    fontSize: 15,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  infoText: { fontSize: 12, color: '#0F1111', marginLeft: 5, fontStyle: 'italic' },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 5,
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#0F1111',
    marginLeft: 10,
  },
  registerBtn: { marginTop: 10, height: 45 },
  disclaimer: { fontSize: 12, color: '#565959', marginTop: 20, lineHeight: 18 },
  link: { color: '#0066c0' },
  divider: { height: 1, backgroundColor: '#e7e7e7', marginVertical: 20 },
  loginPrompt: { flexDirection: 'row', alignItems: 'center' },
  alreadyText: { fontSize: 13, color: '#0F1111' },
});
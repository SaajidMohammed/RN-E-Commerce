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
  ScrollView
} from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../../context/StoreContext';
import { Colors } from '../../constants/Colors';
import { CustomButton } from '../../components/common/CustomButton';
import { Square, CheckSquare } from 'lucide-react-native'; // Icons for checkbox

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // Toggle state
  
  const { login } = useStore();
  const router = useRouter();

  const handleLogin = () => {
    if (!email || !password) {
      alert('Please fill in all fields');
      return;
    }

    // Using mock data for demonstration
    login({
      fullName: 'John Doe', 
      email: email,
      id: 'user_123',
      avatar: ''
    });
    
    router.replace('/(tabs)');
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
          <Text style={styles.header}>Sign in</Text>

          <Text style={styles.label}>Email or mobile phone number</Text>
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
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword} // Dynamic masking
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
            title="Continue" 
            variant="buyNow" 
            onPress={handleLogin}
            style={styles.signInBtn}
          />

          <Text style={styles.disclaimer}>
            By continuing, you agree to Amazon's <Text style={styles.link}>Conditions of Use</Text> and <Text style={styles.link}>Privacy Notice</Text>.
          </Text>
        </View>

        {/* New to Amazon Section */}
        <View style={styles.footer}>
          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>New to Amazon?</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity 
            style={styles.createBtn}
            onPress={() => router.push('/(auth)/register')}
          >
            <Text style={styles.createBtnText}>Create your Amazon account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    padding: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  logoContainer: {
    marginTop: 40,
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 50,
  },
  card: {
    width: '100%',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
  },
  header: {
    fontSize: 28,
    fontWeight: '400',
    marginBottom: 20,
    color: '#0F1111',
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#0F1111',
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#a6a6a6',
    borderRadius: 3,
    paddingHorizontal: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    marginTop: -5, // Pulls it closer to the password input
  },
  checkboxLabel: {
    fontSize: 14,
    color: '#0F1111',
    marginLeft: 10,
  },
  signInBtn: {
    marginTop: 10,
    height: 45,
  },
  disclaimer: {
    fontSize: 12,
    color: '#565959',
    marginTop: 20,
    lineHeight: 18,
  },
  link: {
    color: '#0066c0',
  },
  footer: {
    width: '100%',
    marginTop: 30,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#e7e7e7',
  },
  dividerText: {
    paddingHorizontal: 10,
    color: '#767676',
    fontSize: 12,
  },
  createBtn: {
    width: '100%',
    height: 45,
    backgroundColor: '#eff1f3',
    borderWidth: 1,
    borderColor: '#adb1b8',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  createBtnText: {
    fontSize: 13,
    color: '#0F1111',
  },
});
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useStore } from '../context/StoreContext';
import { Colors } from '../constants/Colors';
import { CustomButton } from '../components/common/CustomButton';
import { CreditCard, Truck, ShieldCheck } from 'lucide-react-native';

export default function PaymentScreen() {
  const { totalAmount, clearCart, user } = useStore();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = () => {
    setLoading(true);
    // Simulate a network delay for the payment
    setTimeout(() => {
      setLoading(false);
      clearCart();
      Alert.alert(
        "Order Placed!",
        "Thank you for shopping with Amazon Clone. Your items are on the way.",
        [{ text: "Back to Home", onPress: () => router.replace('/') }]
      );
    }, 2000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>Checkout</Text>

        {/* Shipping Address Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Truck size={20} color={Colors.light.text} />
            <Text style={styles.sectionTitle}>Shipping Address</Text>
          </View>
          <Text style={styles.addressText}>{user?.fullName || "Guest User"}</Text>
          <Text style={styles.addressSubText}>123 React Native Lane, Expo City, 600001</Text>
        </View>

        {/* Payment Method Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <CreditCard size={20} color={Colors.light.text} />
            <Text style={styles.sectionTitle}>Payment Method</Text>
          </View>
          <View style={styles.cardBox}>
            <Text style={styles.cardText}>Visa ending in 4242</Text>
            <Text style={styles.cardSubText}>Expires 12/28</Text>
          </View>
        </View>

        {/* Order Summary */}
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>Order Summary</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Items:</Text>
            <Text style={styles.value}>${totalAmount.toFixed(2)}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Shipping & handling:</Text>
            <Text style={styles.value}>$0.00</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text style={styles.totalLabel}>Order Total:</Text>
            <Text style={styles.totalValue}>${totalAmount.toFixed(2)}</Text>
          </View>
        </View>

        <View style={styles.securityNote}>
          <ShieldCheck size={16} color={Colors.light.success} />
          <Text style={styles.securityText}>Secure Transaction</Text>
        </View>
      </ScrollView>

      {/* Persistent Bottom Button */}
      <View style={styles.footer}>
        <CustomButton 
          title={loading ? "Processing..." : "Place Your Order"} 
          variant="buyNow" 
          onPress={handlePlaceOrder}
          loading={loading}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.light.background },
  scrollContent: { padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  section: { 
    backgroundColor: Colors.light.white, 
    padding: 16, 
    borderRadius: 8, 
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.light.borderLight
  },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  addressText: { fontSize: 15, fontWeight: '600' },
  addressSubText: { fontSize: 14, color: Colors.light.textMuted },
  cardBox: { marginTop: 5 },
  cardText: { fontSize: 15, fontWeight: '500' },
  cardSubText: { fontSize: 13, color: Colors.light.textMuted },
  summaryBox: { padding: 16, backgroundColor: Colors.light.white, borderRadius: 8 },
  summaryTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 4 },
  label: { fontSize: 14, color: Colors.light.textMuted },
  value: { fontSize: 14 },
  divider: { height: 1, backgroundColor: Colors.light.borderLight, marginVertical: 10 },
  totalLabel: { fontSize: 18, fontWeight: 'bold', color: Colors.light.price },
  totalValue: { fontSize: 18, fontWeight: 'bold', color: Colors.light.price },
  securityNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 20 },
  securityText: { marginLeft: 6, color: Colors.light.success, fontWeight: '500' },
  footer: { 
    padding: 16, 
    backgroundColor: Colors.light.white, 
    borderTopWidth: 1, 
    borderColor: Colors.light.borderLight 
  }
});
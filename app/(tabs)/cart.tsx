import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { useStore } from '../../context/StoreContext';
import { CartItem } from '../../components/cart/CartItem';
import { CustomButton } from '../../components/common/CustomButton';
import { CartHeader } from '../../components/cart/CartHeader';
import { Colors } from '../../constants/Colors';
import { ShoppingBag, CheckCircle2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function CartScreen() {
  const { cart, totalAmount } = useStore();
  const router = useRouter();

  const cartItemCount = cart.reduce((acc: any, item: { quantity: any; }) => acc + item.quantity, 0);
  const freeShippingThreshold = 25.00;
  const isFreeShipping = totalAmount >= freeShippingThreshold;

  const EmptyCart = () => (
    <View style={styles.flexContainer}>
      <CartHeader itemCount={0} />
      <View style={styles.emptyContent}>
        <View style={styles.emptyIconCircle}>
           <ShoppingBag size={50} color={Colors.light.textMuted} />
        </View>
        <Text style={styles.emptyTitle}>Your Amazon Cart is empty</Text>
        <TouchableOpacity style={styles.dealsBtn} onPress={() => router.push('/')}>
          <Text style={styles.dealsBtnText}>Shop today's deals</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {cart.length > 0 ? (
        <View style={styles.flexContainer}>
          <CartHeader itemCount={cartItemCount} />

          <FlatList
            data={cart}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CartItem item={item} />}
            // We use background color contrast for the list
            style={{ backgroundColor: '#f7f7f7' }}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={() => (
              <View style={styles.shippingIncentive}>
                <View style={styles.row}>
                  <CheckCircle2 size={20} color={isFreeShipping ? Colors.light.success : Colors.light.textMuted} />
                  <Text style={styles.shippingText}>
                    {isFreeShipping 
                      ? "Your order qualifies for FREE Shipping. Choose this option at checkout."
                      : `Add $${(freeShippingThreshold - totalAmount).toFixed(2)} of eligible items to get FREE Shipping.`
                    }
                  </Text>
                </View>
                {/* Progress Bar */}
                <View style={styles.progressBarBg}>
                  <View style={[styles.progressBarFill, { width: `${Math.min((totalAmount / freeShippingThreshold) * 100, 100)}%` }]} />
                </View>
              </View>
            )}
          />

          <View style={styles.footerContainer}>
            <View style={styles.subtotalRow}>
              <Text style={styles.subtotalText}>Subtotal</Text>
              <Text style={styles.totalPrice}>${totalAmount.toFixed(2)}</Text>
            </View>
            
            <CustomButton 
              title={`Proceed to Checkout (${cartItemCount} ${cartItemCount === 1 ? 'item' : 'items'})`} 
              variant="buyNow" 
              onPress={() => router.push('/payment')}
              style={styles.checkoutBtn}
            />
          </View>
        </View>
      ) : (
        <EmptyCart />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.white,
  },
  flexContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  shippingIncentive: {
    padding: 15,
    backgroundColor: Colors.light.white,
    marginBottom: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  shippingText: {
    fontSize: 13,
    color: Colors.light.text,
    flex: 1,
    lineHeight: 18,
  },
  progressBarBg: {
    height: 8,
    backgroundColor: '#e9e9e9',
    borderRadius: 4,
    marginTop: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.light.success,
  },
  footerContainer: {
    padding: 16,
    backgroundColor: Colors.light.white,
    borderTopWidth: 1,
    borderColor: '#ddd',
    elevation: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  subtotalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    justifyContent: 'flex-start',
    gap: 4,
  },
  subtotalText: {
    fontSize: 18,
    color: Colors.light.text,
  },
  totalPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  checkoutBtn: {
    height: 54,
    borderRadius: 8,
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#fff',
  },
  emptyIconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f8f9fa',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F1111',
    textAlign: 'center',
  },
  dealsBtn: {
    marginTop: 20,
    backgroundColor: Colors.light.buttonBuyNow,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  dealsBtnText: {
    fontWeight: '600',
    fontSize: 16,
  },
  shopLink: {
    color: Colors.light.link,
    fontSize: 16,
    marginTop: 10,
  },
});
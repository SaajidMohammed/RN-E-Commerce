import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  ScrollView,  
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PRODUCTS } from '../../constants/mockData';
import { Colors } from '../../constants/Colors';
import { CustomButton } from '../../components/common/CustomButton';
import { useStore } from '../../context/StoreContext';
import { Star, Share2, Heart } from 'lucide-react-native';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { addToCart } = useStore();

  // Find the product based on the dynamic ID
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.centered}>
        <Text>Product not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    // Optional: Navigate to cart or show a toast
    router.push('/cart');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header Actions */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: product.image }} style={styles.mainImage} resizeMode="contain" />
          <View style={styles.floatingActions}>
            <Share2 size={24} color={Colors.light.text} style={styles.icon} />
            <Heart size={24} color={Colors.light.text} style={styles.icon} />
          </View>
        </View>

        <View style={styles.detailsContainer}>
          <Text style={styles.category}>{product.category}</Text>
          <Text style={styles.title}>{product.title}</Text>
          
          {/* Rating Section */}
          <View style={styles.ratingRow}>
            <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Star 
                  key={s} 
                  size={16} 
                  color={s <= Math.floor(product.rating) ? Colors.light.rating : Colors.light.borderLight} 
                  fill={s <= Math.floor(product.rating) ? Colors.light.rating : 'transparent'}
                />
              ))}
            </View>
            <Text style={styles.reviewLink}>{product.reviews} ratings</Text>
          </View>

          <View style={styles.divider} />

          {/* Pricing Section */}
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Price: </Text>
            <Text style={styles.priceSymbol}>$</Text>
            <Text style={styles.priceValue}>{product.price.toFixed(2)}</Text>
          </View>
          <Text style={styles.primeBadge}>✓prime <Text style={styles.primeSub}>FREE Delivery Tomorrow</Text></Text>

          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.descriptionText}>{product.description}</Text>

          <View style={styles.spacer} />

          {/* Action Buttons */}
          <CustomButton 
            title="Add to Cart" 
            variant="addToCart" 
            onPress={handleAddToCart} 
          />
          <CustomButton 
            title="Buy Now" 
            variant="buyNow" 
            onPress={() => alert('Proceeding to Mock Checkout')} 
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.light.white },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  imageContainer: {
    width: '100%',
    height: 350,
    backgroundColor: Colors.light.white,
    position: 'relative',
    padding: 20,
  },
  mainImage: { width: '100%', height: '100%' },
  floatingActions: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  icon: { marginBottom: 15 },
  detailsContainer: { padding: 15 },
  category: { color: Colors.light.link, fontSize: 13, fontWeight: '500' },
  title: { fontSize: 18, color: Colors.light.text, marginTop: 5, lineHeight: 24 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 10 },
  stars: { flexDirection: 'row', marginRight: 10 },
  reviewLink: { color: Colors.light.link, fontSize: 14 },
  divider: { height: 1, backgroundColor: Colors.light.borderLight, marginVertical: 15 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline' },
  priceLabel: { fontSize: 14, color: Colors.light.textMuted },
  priceSymbol: { fontSize: 16, color: Colors.light.price, fontWeight: 'bold' },
  priceValue: { fontSize: 28, color: Colors.light.price, fontWeight: 'bold' },
  primeBadge: { color: Colors.light.primeBlue, fontWeight: 'bold', fontSize: 15, marginTop: 10 },
  primeSub: { color: Colors.light.text, fontWeight: 'normal' },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
  descriptionText: { fontSize: 15, color: Colors.light.text, lineHeight: 22 },
  spacer: { height: 20 }
});
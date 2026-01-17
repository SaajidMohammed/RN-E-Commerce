import React from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { useRouter } from 'expo-router';
import { Product } from '../../types';
import { Colors } from '../../constants/Colors';
import { Star } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const cardWidth = (width / 2) - 15; // Creates a 2-column grid with spacing

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const router = useRouter();

  // Helper to render stars based on rating
  const renderStars = () => {
    return [1, 2, 3, 4, 5].map((s) => (
      <Star 
        key={s} 
        size={14} 
        color={s <= Math.floor(product.rating) ? Colors.light.rating : Colors.light.borderLight} 
        fill={s <= Math.floor(product.rating) ? Colors.light.rating : 'transparent'}
      />
    ));
  };

  return (
    <TouchableOpacity 
      style={styles.card} 
      activeOpacity={0.9}
      onPress={() => router.push({ pathname: `/product/[id]`, params: { id: product.id } })}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={{ uri: product.image }} 
          style={styles.image} 
          resizeMode="contain" 
        />
      </View>
      
      <View style={styles.info}>
        <Text numberOfLines={2} style={styles.title}>
          {product.title}
        </Text>
        
        <View style={styles.ratingRow}>
          <View style={styles.stars}>{renderStars()}</View>
          <Text style={styles.reviewCount}>{product.reviews.toLocaleString()}</Text>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.currency}>$</Text>
          <Text style={styles.priceWhole}>{Math.floor(product.price)}</Text>
          <Text style={styles.priceFraction}>
            {(product.price % 1).toFixed(2).substring(2)}
          </Text>
        </View>
        
        <Text style={styles.deliveryText}>Get it as soon as Tomorrow</Text>
        <Text style={styles.primeBadge}>✓prime</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.light.cardBackground,
    width: cardWidth,
    borderRadius: 4,
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: Colors.light.borderLight,
  },
  imageContainer: {
    width: '100%',
    height: 150,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 13,
    color: Colors.light.text,
    lineHeight: 18,
    height: 36, // Forces 2 lines height consistency
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },
  stars: {
    flexDirection: 'row',
    marginRight: 6,
  },
  reviewCount: {
    fontSize: 12,
    color: Colors.light.link,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 2,
  },
  currency: {
    fontSize: 11,
    color: Colors.light.text,
    marginTop: 2,
  },
  priceWhole: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  priceFraction: {
    fontSize: 11,
    color: Colors.light.text,
    marginTop: 2,
  },
  deliveryText: {
    fontSize: 12,
    color: Colors.light.textMuted,
    marginTop: 4,
  },
  primeBadge: {
    color: Colors.light.primeBlue,
    fontWeight: '900',
    fontSize: 13,
    marginTop: 2,
  }
});
import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Trash2, Plus, Minus } from 'lucide-react-native';
import { CartItem as CartItemType } from '../../types';
import { Colors } from '../../constants/Colors';
import { useStore } from '../../context/StoreContext';

interface Props {
  item: CartItemType;
}

export const CartItem: React.FC<Props> = ({ item }) => {
  const { updateQuantity, removeFromCart } = useStore();

  return (
    <View style={styles.card}>
      <View style={styles.mainContent}>
        {/* Product Image Area */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: item.image }} style={styles.image} resizeMode="contain" />
        </View>

        {/* Product Details Area */}
        <View style={styles.details}>
          <Text numberOfLines={2} style={styles.title}>{item.title}</Text>
          <View style={styles.priceRow}>
            <Text style={styles.currency}>$</Text>
            <Text style={styles.priceInteger}>{Math.floor(item.price)}</Text>
            <Text style={styles.priceDecimal}>.{(item.price % 1).toFixed(2).split('.')[1]}</Text>
          </View>
          <Text style={styles.stockText}>In Stock</Text>
          <Text style={styles.shippingText}>Eligible for FREE Shipping</Text>
          <Text style={styles.prime}>✓ <Text style={styles.primeBlue}>prime</Text></Text>
        </View>
      </View>

      {/* Action Row */}
      <View style={styles.actionRow}>
        <View style={styles.quantityWrapper}>
          <TouchableOpacity 
            onPress={() => updateQuantity(item.id, -1)}
            style={styles.qtyBtn}
          >
            {item.quantity === 1 ? (
              <Trash2 size={18} color="#0F1111" />
            ) : (
              <Minus size={18} color="#0F1111" />
            )}
          </TouchableOpacity>
          
          <View style={styles.qtyValue}>
            <Text style={styles.qtyNumber}>{item.quantity}</Text>
          </View>

          <TouchableOpacity 
            onPress={() => updateQuantity(item.id, 1)}
            style={styles.qtyBtn}
          >
            <Plus size={18} color="#0F1111" />
          </TouchableOpacity>
        </View>

        <View style={styles.secondaryActions}>
          <TouchableOpacity 
            onPress={() => removeFromCart(item.id)}
            style={styles.textBtn}
          >
            <Text style={styles.btnLabel}>Delete</Text>
          </TouchableOpacity>

          <View style={styles.verticalDivider} />

          <TouchableOpacity style={styles.textBtn}>
            <Text style={styles.btnLabel}>Save for later</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    paddingTop: 16,
    paddingBottom: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 8, // Amazon uses thick dividers between items
    borderBottomColor: '#f0f2f2',
  },
  mainContent: {
    flexDirection: 'row',
  },
  imageContainer: {
    width: 120,
    height: 120,
    backgroundColor: '#f7f8f8',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
  details: {
    flex: 1,
    marginLeft: 16,
  },
  title: {
    fontSize: 15,
    color: '#0F1111',
    lineHeight: 20,
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 2,
  },
  currency: {
    fontSize: 12,
    marginTop: 2,
    color: '#0F1111',
  },
  priceInteger: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  priceDecimal: {
    fontSize: 12,
    marginTop: 2,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  stockText: {
    color: '#007600',
    fontSize: 12,
    marginTop: 4,
  },
  shippingText: {
    fontSize: 12,
    color: '#565959',
  },
  prime: {
    color: '#e47911',
    fontWeight: 'bold',
    marginTop: 4,
  },
  primeBlue: {
    color: '#00a8e1',
  },
  actionRow: {
    flexDirection: 'row',
    marginTop: 15,
    alignItems: 'center',
  },
  quantityWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F2F2',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    height: 40,
  },
  qtyBtn: {
    paddingHorizontal: 12,
    height: '100%',
    justifyContent: 'center',
  },
  qtyValue: {
    backgroundColor: '#fff',
    height: '100%',
    paddingHorizontal: 15,
    justifyContent: 'center',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: '#D5D9D9',
  },
  qtyNumber: {
    fontSize: 16,
    fontWeight: '500',
  },
  secondaryActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 15,
  },
  textBtn: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    backgroundColor: '#fff',
    marginRight: 8,
  },
  btnLabel: {
    fontSize: 13,
    color: '#0F1111',
  },
  verticalDivider: {
    // Hidden in modern mobile Amazon UI as they use separate buttons
  },
});
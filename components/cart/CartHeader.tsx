import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { ChevronLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';

interface Props {
  itemCount: number;
}

export const CartHeader: React.FC<Props> = ({ itemCount }) => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <TouchableOpacity 
          onPress={() => router.back()} 
          style={styles.backButton}
          activeOpacity={0.7}
        >
          <ChevronLeft size={28} color={Colors.light.black} />
        </TouchableOpacity>
        
        <View style={styles.titleContainer}>
          <Text style={styles.title}>Shopping Cart</Text>
          <Text style={styles.subtext}>
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 10,
    paddingTop: 40, // Increased for status bar clearance
    paddingBottom: 15,
    backgroundColor: Colors.light.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.borderLight,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    padding: 5,
    marginRight: 10,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: Colors.light.text,
  },
  subtext: {
    fontSize: 14,
    color: Colors.light.textMuted,
    marginTop: 2,
  },
});
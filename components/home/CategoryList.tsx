import React from 'react';
import { 
  ScrollView, 
  TouchableOpacity, 
  Text, 
  StyleSheet, 
  View 
} from 'react-native';
import { CATEGORIES } from '../../constants/mockData';
import { Colors } from '../../constants/Colors';

export const CategoryList: React.FC = () => {
  return (
    <View style={styles.outerContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        {CATEGORIES.map((category, index) => (
          <TouchableOpacity key={index} style={styles.categoryItem} activeOpacity={0.7}>
            <View style={styles.iconPlaceholder}>
              {/* In a real app, you'd use category-specific images here */}
              <Text style={styles.initial}>{category.charAt(0)}</Text>
            </View>
            <Text style={styles.categoryText}>{category}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    backgroundColor: Colors.light.white,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.borderLight,
  },
  container: {
    paddingHorizontal: 10,
  },
  categoryItem: {
    alignItems: 'center',
    marginHorizontal: 8,
    width: 70,
  },
  iconPlaceholder: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    backgroundColor: '#e3f2fd', // Soft blue background for icons
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    borderWidth: 1,
    borderColor: Colors.light.headerTop,
  },
  initial: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.light.tabBarActive,
  },
  categoryText: {
    fontSize: 11,
    color: Colors.light.text,
    textAlign: 'center',
    fontWeight: '500',
  },
});
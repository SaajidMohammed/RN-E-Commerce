import React from 'react';
import { 
  StyleSheet, 
  FlatList, 
  View, 
  Text, 
  Image,
  Dimensions,
  TouchableOpacity
} from 'react-native';
import { Redirect } from 'expo-router'; // Add this
import { Header } from '../../components/common/Header';
import { CategoryList } from '../../components/home/CategoryList';
import { ProductCard } from '../../components/home/ProductCard';
import { PRODUCTS } from '../../constants/mockData';
import { Colors } from '../../constants/Colors';
import { useStore } from '../../context/StoreContext'; // Add this

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { user } = useStore();

  // 1. If we are checking the session, show nothing
  // The loading state is handled in _layout.tsx to prevent flickering

  // 2. If no user is found, redirect to login immediately
  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  return (
    <View style={styles.container}>
      <Header />

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={2} 
        columnWrapperStyle={styles.row}
        ListHeaderComponent={() => (
          <View style={styles.headerGroup}>
            <View style={styles.categoryWrapper}>
              <CategoryList />
            </View>
            
            <TouchableOpacity activeOpacity={0.9} style={styles.heroContainer}>
              <Image 
                source={{ uri: 'https://m.media-amazon.com/images/I/61lwJy4B8PL._SX3000_.jpg' }} 
                style={styles.heroImage}
                resizeMode="cover"
              />
              <View style={styles.gradientOverlay} />
            </TouchableOpacity>

            <View style={styles.titleRow}>
              <Text style={styles.sectionTitle}>Trending Collections</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>See all</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        renderItem={({ item }) => (
          <ProductCard product={item} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#e3e6e6',
  },
  headerGroup: {
    backgroundColor: '#e3e6e6',
  },
  categoryWrapper: {
    backgroundColor: Colors.light.headerBottom,
    paddingBottom: 4,
  },
  listContent: {
    paddingBottom: 20,
  },
  row: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  heroContainer: {
    width: width,
    height: 220,
    marginBottom: -40,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    backgroundColor: 'transparent',
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#0F1111',
    letterSpacing: -0.5,
  },
  seeAllText: {
    color: '#007185',
    fontSize: 14,
    fontWeight: '500',
  },
});
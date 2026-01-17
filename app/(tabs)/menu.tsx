import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Image,
  Dimensions 
} from 'react-native';
import { CategoryList } from '../../components/home/CategoryList';
import { Colors } from '../../constants/Colors';
import { ChevronRight, Settings, User, Package, Heart, Clock } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const SHORTCUTS = [
  { id: '1', title: 'Orders', icon: <Package size={24} color="#000" /> },
  { id: '2', title: 'Keep Shopping', icon: <Clock size={24} color="#000" /> },
  { id: '3', title: 'Account', icon: <User size={24} color="#000" /> },
  { id: '4', title: 'Lists', icon: <Heart size={24} color="#000" /> },
];

const DEPARTMENTS = [
  { id: '1', title: 'Electronics', image: 'https://m.media-amazon.com/images/I/71r6Wh66VXL._AC_SL1500_.jpg' },
  { id: '2', title: 'Fashion', image: 'https://m.media-amazon.com/images/I/71oQt6nb76L._AC_UY1100_.jpg' },
  { id: '3', title: 'Home', image: 'https://m.media-amazon.com/images/I/61SUnmSBRnL._AC_SL1000_.jpg' },
  { id: '4', title: 'Beauty', image: 'https://m.media-amazon.com/images/I/61n9LOnH8eL._AC_SL1500_.jpg' },
];

export default function MenuScreen() {
  return (
    <View style={styles.container}>
      {/* 1. Enhanced Teal Header */}
      <View style={styles.header}>
        <View style={styles.profileRow}>
          <View style={styles.avatar}>
            <User size={28} color="#565959" />
          </View>
          <Text style={styles.greeting}>Hello, <Text style={styles.boldText}>Customer</Text></Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        {/* 2. Top Shortcut Pills */}
        <View style={styles.shortcutGrid}>
          {SHORTCUTS.map((item) => (
            <TouchableOpacity key={item.id} style={styles.shortcutCard}>
              <View style={styles.iconCircle}>{item.icon}</View>
              <Text style={styles.shortcutTitle}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 3. Shop by Department Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Department</Text>
          <View style={styles.deptGrid}>
            {DEPARTMENTS.map((dept) => (
              <TouchableOpacity key={dept.id} style={styles.deptCard}>
                <Image source={{ uri: dept.image }} style={styles.deptImage} />
                <Text style={styles.deptTitle}>{dept.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* 4. Settings List Group */}
        <View style={styles.settingsGroup}>
          <TouchableOpacity style={styles.listLink}>
            <Text style={styles.linkText}>Customer Service</Text>
            <ChevronRight size={18} color="#565959" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.listLink}>
            <Text style={styles.linkText}>Settings</Text>
            <ChevronRight size={18} color="#565959" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.listLink}>
            <Text style={styles.linkText}>Legal & About</Text>
            <ChevronRight size={18} color="#565959" />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2' },
  header: {
    backgroundColor: '#a2e2ee',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  amazonLogo: { fontSize: 22, fontWeight: 'bold', letterSpacing: -1 },
  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    elevation: 3,
  },
  greeting: { fontSize: 18, color: '#0F1111' },
  boldText: { fontWeight: 'bold' },
  scroll: { flex: 1 },
  shortcutGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    justifyContent: 'space-between',
    marginTop: -10, // Overlap effect
  },
  shortcutCard: {
    width: '48%',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f7f7f7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  shortcutTitle: { fontSize: 14, fontWeight: '500' },
  section: { padding: 15 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#0F1111' },
  deptGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  deptCard: {
    width: (width - 40) / 2 - 5,
    backgroundColor: '#fff',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 12,
    elevation: 1,
  },
  deptImage: { width: '100%', height: 120, resizeMode: 'cover' },
  deptTitle: { padding: 10, fontSize: 14, fontWeight: '600', textAlign: 'center' },
  settingsGroup: {
    backgroundColor: '#fff',
    marginTop: 10,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#D5D9D9',
  },
  listLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f2f2f2',
  },
  linkText: { fontSize: 16, color: '#0F1111' },
});
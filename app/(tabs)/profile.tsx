import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  Image, 
  TouchableOpacity, 
  Dimensions 
} from 'react-native';
import { useStore } from '../../context/StoreContext';
import { Colors } from '../../constants/Colors';
import { User, ChevronRight } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const { user } = useStore();

  const profileActions = [
    { id: '1', title: 'Your Orders' },
    { id: '2', title: 'Buy Again' },
    { id: '3', title: 'Your Account' },
    { id: '4', title: 'Your Lists' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContainer}>
        {/* 2. Gradient Welcome Section */}
        <View style={styles.welcomeGradient}>
          <View style={styles.welcomeRow}>
            <Text style={styles.welcomeText}>
              Hello, <Text style={styles.userName}>{user?.fullName || 'Customer'}</Text>
            </Text>
            <TouchableOpacity style={styles.avatarBorder}>
              <View style={styles.avatarInner}>
                 <User size={35} color="#565959" />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Modern Action Pills Grid */}
        <View style={styles.actionGrid}>
          {profileActions.map((item) => (
            <TouchableOpacity key={item.id} style={styles.actionPill}>
              <Text style={styles.pillLabel}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* 4. Orders Section */}
        <View style={styles.cardSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Orders</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>See all</Text>
            </TouchableOpacity>
          </View>
          
          {/* Mock Order Preview (Horizontal) */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalOrders}>
            <View style={styles.emptyOrderCard}>
              <Text style={styles.emptyCardText}>You haven't placed any orders in the last 3 months.</Text>
            </View>
          </ScrollView>
        </View>

        {/* 5. Account Settings List (Clean) */}
        <View style={styles.settingsContainer}>
          <Text style={styles.sectionTitleLarge}>Account Settings</Text>
          
          <View style={styles.settingsGrid}>
            <TouchableOpacity style={styles.settingBox}>
               <Text style={styles.settingLabel}>Login & security</Text>
               <ChevronRight size={18} color="#565959" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingBox}>
               <Text style={styles.settingLabel}>Your Addresses</Text>
               <ChevronRight size={18} color="#565959" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingBox}>
               <Text style={styles.settingLabel}>Content and devices</Text>
               <ChevronRight size={18} color="#565959" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingBox}>
               <Text style={styles.settingLabel}>Manage Prime Membership</Text>
               <ChevronRight size={18} color="#565959" />
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Text style={styles.logoutText}>Sign Out</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    backgroundColor: '#fff',
  },
  welcomeGradient: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 30,
    backgroundColor: '#a2e2ee', // Light Amazon Teal
    // If you use expo-linear-gradient, wrap this in a LinearGradient component
  },
  welcomeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop:20
  },
  welcomeText: {
    fontSize: 22,
    color: '#0F1111',
  },
  userName: {
    fontWeight: 'bold',
  },
  avatarBorder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    marginTop: -20, // Overlap effect
  },
  actionPill: {
    width: '47%',
    backgroundColor: '#fff',
    paddingVertical: 14,
    borderRadius: 50, // Amazon's modern rounded style
    borderWidth: 1,
    borderColor: '#D5D9D9',
    marginBottom: 10,
    marginHorizontal: '1.5%',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
  },
  pillLabel: {
    fontSize: 15,
    color: '#0F1111',
    fontWeight: '500',
  },
  cardSection: {
    marginTop: 20,
    paddingHorizontal: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F1111',
  },
  linkText: {
    color: '#007185',
    fontSize: 14,
  },
  horizontalOrders: {
    flexDirection: 'row',
  },
  emptyOrderCard: {
    width: width - 30,
    padding: 20,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    backgroundColor: '#fff',
  },
  emptyCardText: {
    color: '#565959',
    fontSize: 14,
    textAlign: 'center',
  },
  settingsContainer: {
    marginTop: 30,
    paddingHorizontal: 15,
  },
  sectionTitleLarge: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  settingsGrid: {
    borderTopWidth: 1,
    borderTopColor: '#D5D9D9',
  },
  settingBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#D5D9D9',
    alignItems: 'center',
  },
  settingLabel: {
    fontSize: 16,
    color: '#0F1111',
  },
  logoutBtn: {
    margin: 20,
    padding: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D5D9D9',
    alignItems: 'center',
    backgroundColor: '#f0f2f2',
  },
  logoutText: {
    color: '#0F1111',
    fontWeight: '500',
  }
});
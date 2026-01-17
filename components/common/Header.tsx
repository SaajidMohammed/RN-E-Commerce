import React from 'react';
import { 
  View, 
  TextInput, 
  StyleSheet,  
  TouchableOpacity, 
  Platform,
  StatusBar
} from 'react-native';
import { Search, Scan, Mic } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import { SafeAreaView } from 'react-native-safe-area-context';

export const Header: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.container}>
        {/* Search Bar Container */}
        <View style={styles.searchSection}>
          <TouchableOpacity style={styles.iconButton}>
            <Search size={22} color={Colors.light.headerSearchIcon} />
          </TouchableOpacity>

          <TextInput 
            placeholder="Search Amazon" 
            style={styles.input}
            placeholderTextColor={Colors.light.textMuted}
          />

          <View style={styles.rightIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Scan size={22} color={Colors.light.textMuted} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Mic size={22} color={Colors.light.textMuted} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
      
      {/* Sub-header (Optional: Location bar style) */}
      <View style={styles.locationBar}>
        <View style={styles.locationTextContainer}>
          <Text style={styles.locationText}>Deliver to John - Chennai 600001</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

// Import Text from react-native for the location bar
import { Text } from 'react-native';

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Colors.light.headerTop,
    // Add padding for Android to avoid status bar overlap
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    backgroundColor: Colors.light.headerTop,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchSection: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.light.white,
    borderRadius: 8,
    alignItems: 'center',
    paddingHorizontal: 8,
    height: 48,
    // Amazon style shadow/border
    borderWidth: 1,
    borderColor: Colors.light.borderMedium,
    elevation: 3,
    shadowColor: Colors.light.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconButton: {
    padding: 6,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.light.text,
    paddingHorizontal: 5,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationBar: {
    backgroundColor: Colors.light.headerBottom,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  locationTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 13,
    color: Colors.light.text,
    fontWeight: '400',
  }
});
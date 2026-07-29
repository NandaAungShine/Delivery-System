import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  Switch,
  SafeAreaView,
  Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';

export default function SettingsScreen() {
  // Toggle Switch States
  const [isPushNotification, setIsPushNotification] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', style: 'destructive', onPress: () => console.log('Logged out') },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* --- HEADER --- */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Settings & Profile</Text>
        </View>

        {/* --- PROFILE SECTION --- */}
        <View style={styles.profileCard}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>Aung Aung</Text>
            <Text style={styles.userEmail}>aung.aung@email.com</Text>
            <Text style={styles.userPhone}>+95 9 123 456 789</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Feather name="edit-3" size={18} color="#FF4D4D" />
          </TouchableOpacity>
        </View>

        {/* --- SECTION 1: ACCOUNT & ORDERS --- */}
        <Text style={styles.sectionTitle}>Account & Orders</Text>
        <View style={styles.menuContainer}>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="receipt-outline" size={20} color="#1E88E5" />
            </View>
            <Text style={styles.menuText}>My Orders</Text>
            <Ionicons name="chevron-forward" size={18} color="#CCC" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#E8F5E9' }]}>
              <Ionicons name="location-outline" size={20} color="#43A047" />
            </View>
            <Text style={styles.menuText}>Saved Addresses</Text>
            <Ionicons name="chevron-forward" size={18} color="#CCC" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#FFF3E0' }]}>
              <Ionicons name="card-outline" size={20} color="#FB8C00" />
            </View>
            <Text style={styles.menuText}>Payment Methods</Text>
            <Ionicons name="chevron-forward" size={18} color="#CCC" />
          </TouchableOpacity>

        </View>

        {/* --- SECTION 2: PREFERENCES --- */}
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.menuContainer}>
          
          {/* Push Notification Switch */}
          <View style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#F3E5F5' }]}>
              <Ionicons name="notifications-outline" size={20} color="#8E24AA" />
            </View>
            <Text style={styles.menuText}>Push Notifications</Text>
            <Switch
              value={isPushNotification}
              onValueChange={setIsPushNotification}
              trackColor={{ false: '#DDD', true: '#FF4D4D' }}
            />
          </View>

          <View style={styles.divider} />

          {/* Dark Mode Switch */}
          <View style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#ECEFF1' }]}>
              <Ionicons name="moon-outline" size={20} color="#546E7A" />
            </View>
            <Text style={styles.menuText}>Dark Mode</Text>
            <Switch
              value={isDarkMode}
              onValueChange={setIsDarkMode}
              trackColor={{ false: '#DDD', true: '#FF4D4D' }}
            />
          </View>

          <View style={styles.divider} />

          {/* Language Selection */}
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#E0F2F1' }]}>
              <Ionicons name="language-outline" size={20} color="#00897B" />
            </View>
            <Text style={styles.menuText}>Language</Text>
            <View style={styles.rightValueContainer}>
              <Text style={styles.valueText}>English</Text>
              <Ionicons name="chevron-forward" size={18} color="#CCC" />
            </View>
          </TouchableOpacity>

        </View>

        {/* --- SECTION 3: SUPPORT & ABOUT --- */}
        <Text style={styles.sectionTitle}>Support</Text>
        <View style={styles.menuContainer}>
          
          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#FFEBEE' }]}>
              <MaterialIcons name="help-outline" size={20} color="#E53935" />
            </View>
            <Text style={styles.menuText}>Help Center / FAQ</Text>
            <Ionicons name="chevron-forward" size={18} color="#CCC" />
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem}>
            <View style={[styles.iconBox, { backgroundColor: '#E8EAF6' }]}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#3F51B5" />
            </View>
            <Text style={styles.menuText}>Privacy Policy</Text>
            <Ionicons name="chevron-forward" size={18} color="#CCC" />
          </TouchableOpacity>

        </View>

        {/* --- LOGOUT BUTTON --- */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#FF4D4D" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>App Version 1.0.0</Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingTop: 10,
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 15,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 15,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
  },
  userEmail: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  userPhone: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  editBtn: {
    padding: 8,
    backgroundColor: '#FFEAEA',
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  menuContainer: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 15,
    borderRadius: 16,
    paddingHorizontal: 15,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#222',
  },
  rightValueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueText: {
    fontSize: 13,
    color: '#888',
    marginRight: 5,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFEAEA',
    marginHorizontal: 20,
    marginTop: 10,
    paddingVertical: 14,
    borderRadius: 12,
  },
  logoutText: {
    color: '#FF4D4D',
    fontWeight: 'bold',
    fontSize: 15,
    marginLeft: 8,
  },
  versionText: {
    textAlign: 'center',
    color: '#AAA',
    fontSize: 12,
    marginVertical: 20,
  },
});
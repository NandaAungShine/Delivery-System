import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
  const { colors, isDarkMode, toggleDarkMode } = useAppTheme();
  const router = useRouter();

  const menuItems = [
    { icon: 'location-outline', title: 'Saved Addresses' },
    { icon: 'card-outline', title: 'Payment Methods' },
    { icon: 'notifications-outline', title: 'Notifications' },
    { icon: 'help-circle-outline', title: 'Help & Support' },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 20 }}>
        {/* Profile Card */}
        <View style={styles.profileHeader}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarText}>A</Text>
          </View>
          <View style={{ marginLeft: 16 }}>
            <Text style={[styles.userName, { color: colors.text }]}>Aung Aung</Text>
            <Text style={{ color: colors.subText }}>+95 9 123 456 789</Text>
          </View>
        </View>

        {/* Dark Mode Toggle */}
        <View style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.menuLeft}>
            <Ionicons name={isDarkMode ? 'moon' : 'sunny-outline'} size={20} color={colors.primary} />
            <Text style={[styles.menuText, { color: colors.text }]}>Dark Mode</Text>
          </View>
          <Switch value={isDarkMode} onValueChange={toggleDarkMode} />
        </View>

        {/* Menu Items */}
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.menuItem, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <View style={styles.menuLeft}>
              <Ionicons name={item.icon as any} size={20} color={colors.primary} />
              <Text style={[styles.menuText, { color: colors.text }]}>{item.title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.subText} />
          </TouchableOpacity>
        ))}

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: colors.primary }]}
          onPress={() => router.replace('/loginsignup')}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.primary} />
          <Text style={[styles.logoutText, { color: colors.primary }]}>Log Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileHeader: { flexDirection: 'row', alignItems: 'center', marginVertical: 24 },
  avatar: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#FFF', fontSize: 24, fontWeight: 'bold' },
  userName: { fontSize: 20, fontWeight: 'bold' },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    borderWidth: 1,
  },
  menuLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  menuText: { fontSize: 15, fontWeight: '600' },
  logoutBtn: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 20,
    gap: 8,
  },
  logoutText: { fontWeight: 'bold', fontSize: 15 },
});
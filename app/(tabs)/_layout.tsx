import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';

interface AnimatedTabIconProps {
  focused: boolean;
  name: keyof typeof Ionicons.glyphMap;
  title: string;
  color: string;
}

const AnimatedTabIcon = ({ focused, name, title, color }: AnimatedTabIconProps) => {
  const translateY = useRef(new Animated.Value(focused ? -18 : 0)).current;

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: focused ? -18 : 0, // Active ဖြစ်ချိန် အပေါ်သို့ သိသိသာသာ Pop-up ကြွတက်မည်
      useNativeDriver: true,
      bounciness: 10,
    }).start();
  }, [focused]);

  // Active ဖြစ်ချိန် Solid Icon ပြောင်းရန်
  const iconName = focused ? (name.replace('-outline', '') as any) : name;

  return (
    <View style={styles.itemWrapper}>
      <Animated.View
        style={[
          styles.animatedContainer,
          {
            transform: [{ translateY }],
          },
        ]}
      >
        <View style={[styles.iconCircle, focused && styles.activeIconCircle]}>
          <Ionicons name={iconName} size={focused ? 24 : 22} color={focused ? '#FFF' : color} />
        </View>
        {focused && <Text style={styles.activeLabel}>{title}</Text>}
      </Animated.View>
    </View>
  );
};

export default function TabLayout() {
  const { colors, isDarkMode } = useAppTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          bottom: 20,
          left: 16,
          right: 16,
          height: 65,
          borderRadius: 35, // Curved Shape
          backgroundColor: isDarkMode ? '#1E1E1E' : '#2A2A2A', // Dark Curve Bar Style
          borderTopWidth: 0,
          elevation: 12,
          shadowColor: '#000',
          shadowOpacity: 0.3,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 5 },
          paddingBottom: 0,
        },
        tabBarItemStyle: {
          height: 65,
          justifyContent: 'center',
          alignItems: 'center',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              name="home-outline"
              title="Home"
              color="#A0A0A0"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'Shop',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              name="cart-outline"
              title="Shop"
              color="#A0A0A0"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              name="person-outline"
              title="Profile"
              color="#A0A0A0"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Orders',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              name="receipt-outline"
              title="Orders"
              color="#A0A0A0"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorite',
          tabBarIcon: ({ focused }) => (
            <AnimatedTabIcon
              focused={focused}
              name="heart-outline"
              title="Favorite"
              color="#A0A0A0"
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  itemWrapper: {
    height: 65,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animatedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconCircle: {
    backgroundColor: '#FF4D4D', // Red Floating Pop-up Circle
    width: 48,
    height: 48,
    borderRadius: 24,
    shadowColor: '#FF4D4D',
    shadowOpacity: 0.6,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  activeLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FF4D4D',
    marginTop: 3,
    position: 'absolute',
    bottom: -18,
  },
});
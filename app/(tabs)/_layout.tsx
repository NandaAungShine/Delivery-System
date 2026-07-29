import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#FF4D4D' }}>
      
      {/* Home Tab */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              name={focused ? 'home' : 'home-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />

      <Tabs.Screen
  name="shop" // app/shop.tsx ဖြစ်လို့ name="shop" လို့ ရေးရပါမယ်
  options={{
    title: 'Shop',
    tabBarIcon: ({ color, focused }) => (
      <Ionicons 
        name={focused ? 'bag-handle' : 'bag-handle-outline'} 
        size={24} 
        color={color} 
      />
    ),
  }}
/>

      {/* --- SETTINGS TAB ICON ပြင်ရန်နေရာ --- */}
      <Tabs.Screen
        name="Settings" // သင့် settings file နာမည် (app/settings.tsx ဆိုရင် 'settings' လို့ရေးရပါမယ်)
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, focused }) => (
            <Ionicons 
              // Active ဖြစ်ရင် အပြည့်၊ inactive ဆိုရင် Outline အဖြစ် ပြောင်းချင်ရင်:
              name={focused ? 'settings' : 'settings-outline'} 
              size={24} 
              color={color} 
            />
          ),
        }}
      />

    </Tabs>
  );
}
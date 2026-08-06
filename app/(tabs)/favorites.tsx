import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';

export default function FavoritesScreen() {
  const { colors } = useAppTheme();

  const favList = [
    {
      id: 'f1',
      name: 'The Burger Joint',
      category: 'Burgers • Fast Food',
      rating: '4.8 ⭐',
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    },
    {
      id: 'f2',
      name: 'KFC Myanmar',
      category: 'Fried Chicken',
      rating: '4.6 ⭐',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    },
  ];

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Favorites ❤️</Text>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100, paddingHorizontal: 16 }}>
        {favList.map((item) => (
          <View key={item.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={[styles.name, { color: colors.text }]}>{item.name}</Text>
              <Text style={{ color: colors.subText, fontSize: 12 }}>{item.category}</Text>
              <Text style={{ color: colors.primary, fontWeight: 'bold', marginTop: 4 }}>{item.rating}</Text>
            </View>
            <TouchableOpacity style={styles.heartBtn}>
              <Ionicons name="heart" size={24} color="#FF4D4D" />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold' },
  card: { flexDirection: 'row', borderRadius: 16, padding: 12, marginBottom: 12, borderWidth: 1, alignItems: 'center' },
  image: { width: 70, height: 70, borderRadius: 12 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 16, fontWeight: 'bold' },
  heartBtn: { padding: 8 },
});
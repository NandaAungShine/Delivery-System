import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  SafeAreaView,
  FlatList,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';

// Dummy Categories Data
const CATEGORIES = [
  { id: '1', name: 'All', icon: 'grid-outline' },
  { id: '2', name: 'Food', icon: 'fast-food-outline' },
  { id: '3', name: 'Grocery', icon: 'cart-outline' },
  { id: '4', name: 'Drinks', icon: 'beer-outline' },
  { id: '5', name: 'Pharma', icon: 'medkit-outline' },
];

// Dummy Shops Data
const SHOPS = [
  {
    id: '1',
    name: 'City Mart Express',
    category: 'Grocery',
    rating: 4.8,
    time: '15-25 min',
    deliveryFee: 'Free',
    discount: '20% OFF',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&q=80',
  },
  {
    id: '2',
    name: 'KFC - Kamayut',
    category: 'Food',
    rating: 4.6,
    time: '20-30 min',
    deliveryFee: '1,000 Ks',
    discount: 'Buy 1 Get 1',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
  },
  {
    id: '3',
    name: 'G&G Convenience Store',
    category: 'Grocery',
    rating: 4.5,
    time: '10-20 min',
    deliveryFee: '500 Ks',
    discount: null,
    image: 'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=500&q=80',
  },
  {
    id: '4',
    name: 'CP Fresh Mart',
    category: 'Food & Meat',
    rating: 4.7,
    time: '25-35 min',
    deliveryFee: 'Free',
    discount: '10% OFF',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
  },
];

export default function ShopScreen() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* --- 1. HEADER SECTION --- */}
        <View style={styles.header}>
          <View>
            <Text style={styles.headerTitle}>Explore Shops 🛒</Text>
            <Text style={styles.headerSubtitle}>Find your favorite stores & items</Text>
          </View>
          <TouchableOpacity style={styles.cartBtn}>
            <Ionicons name="cart-outline" size={24} color="#111" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>2</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* --- 2. SEARCH & FILTER --- */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Ionicons name="search-outline" size={20} color="#888" style={styles.searchIcon} />
            <TextInput
              placeholder="Search stores, brands, products..."
              placeholderTextColor="#888"
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={22} color="#FFF" />
          </TouchableOpacity>
        </View>

        {/* --- 3. CATEGORY SELECTOR (HORIZONTAL) --- */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryList}
        >
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.categoryChip, isSelected && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(cat.name)}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={18}
                  color={isSelected ? '#FFF' : '#555'}
                />
                <Text style={[styles.categoryText, isSelected && styles.categoryTextActive]}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* --- 4. FEATURED BANNER --- */}
        <View style={styles.bannerCard}>
          <View style={styles.bannerTextCol}>
            <Text style={styles.bannerTag}>GROCERY SPECIAL</Text>
            <Text style={styles.bannerTitle}>Free Delivery</Text>
            <Text style={styles.bannerSub}>On orders over 15,000 Ks</Text>
          </View>
          <FontAwesome5 name="shopping-bag" size={50} color="rgba(255,255,255,0.3)" />
        </View>

        {/* --- 5. SHOPS LISTING --- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Featured Stores</Text>
          <Text style={styles.resultCount}>{SHOPS.length} Stores found</Text>
        </View>

        <View style={styles.shopGrid}>
          {SHOPS.map((shop) => (
            <TouchableOpacity key={shop.id} style={styles.shopCard}>
              {/* Image & Discount Badge */}
              <View style={styles.imageContainer}>
                <Image source={{ uri: shop.image }} style={styles.shopImage} />
                {shop.discount && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{shop.discount}</Text>
                  </View>
                )}
                <TouchableOpacity style={styles.favoriteBtn}>
                  <Ionicons name="heart-outline" size={18} color="#FFF" />
                </TouchableOpacity>
              </View>

              {/* Shop Details */}
              <View style={styles.shopInfo}>
                <View style={styles.titleRow}>
                  <Text style={styles.shopName} numberOfLines={1}>{shop.name}</Text>
                  <View style={styles.ratingBox}>
                    <Ionicons name="star" size={12} color="#FFC107" />
                    <Text style={styles.ratingText}>{shop.rating}</Text>
                  </View>
                </View>

                <Text style={styles.categorySub}>{shop.category}</Text>

                <View style={styles.footerRow}>
                  <View style={styles.infoChip}>
                    <Ionicons name="time-outline" size={12} color="#666" />
                    <Text style={styles.infoText}> {shop.time}</Text>
                  </View>
                  <View style={styles.infoChip}>
                    <MaterialIcons name="delivery-dining" size={14} color="#666" />
                    <Text style={styles.infoText}> {shop.deliveryFee}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111',
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 2,
  },
  cartBtn: {
    width: 44,
    height: 44,
    backgroundColor: '#FFF',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
  },
  cartBadge: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: '#FF4D4D',
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 15,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEE',
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 48,
    marginRight: 10,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  filterBtn: {
    width: 48,
    height: 48,
    backgroundColor: '#FF4D4D',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryList: {
    paddingLeft: 20,
    paddingRight: 10,
    marginBottom: 15,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#EAEAEA',
  },
  categoryChipActive: {
    backgroundColor: '#FF4D4D',
    borderColor: '#FF4D4D',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#555',
    marginLeft: 6,
  },
  categoryTextActive: {
    color: '#FFF',
  },
  bannerCard: {
    backgroundColor: '#111',
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTextCol: {
    flex: 1,
  },
  bannerTag: {
    color: '#FF4D4D',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 4,
  },
  bannerSub: {
    color: '#AAA',
    fontSize: 12,
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  resultCount: {
    fontSize: 12,
    color: '#888',
  },
  shopGrid: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  shopCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: 140,
  },
  shopImage: {
    width: '100%',
    height: '100%',
  },
  discountBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: '#FF4D4D',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  discountText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  favoriteBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shopInfo: {
    padding: 14,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  shopName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
    flex: 1,
    marginRight: 10,
  },
  ratingBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF9E6',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  ratingText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#111',
    marginLeft: 3,
  },
  categorySub: {
    fontSize: 12,
    color: '#777',
    marginTop: 3,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  infoText: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
});
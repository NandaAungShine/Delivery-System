import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  SafeAreaView,
  Dimensions,
  Modal
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';

const { width } = Dimensions.get('window');

// 1. CATEGORIES DATA (Horizontal Original Style)
const CATEGORIES = [
  { id: '1', name: 'Burger', icon: 'hamburger', type: 'FontAwesome5' },
  { id: '2', name: 'Pizza', icon: 'pizza-slice', type: 'FontAwesome5' },
  { id: '3', name: 'Groceries', icon: 'shopping-basket', type: 'FontAwesome5' },
  { id: '4', name: 'Dessert', icon: 'birthday-cake', type: 'FontAwesome5' },
  { id: '5', name: 'Drinks', icon: 'local-drink', type: 'MaterialIcons' },
];

// 2. BANNERS DATA (3-4 Banners)
const BANNERS = [
  { id: 'b1', title: '30% OFF', subtitle: 'On your first order today!', color: '#FF4D4D', icon: 'card-giftcard' },
  { id: 'b2', title: 'FREE DELIVERY', subtitle: 'For all orders over 10,000 Ks', color: '#4CAF50', icon: 'local-shipping' },
  { id: 'b3', title: '2X POINTS', subtitle: 'Earn double rewards this weekend', color: '#FF9800', icon: 'stars' },
];

// 3. RESTAURANTS DATA (2-Column Grid Style)
const RESTAURANTS = [
  {
    id: 'r1',
    name: 'The Burger Joint',
    rating: '4.8',
    cuisine: 'Fast Food • Burgers',
    delivery: '20-30 min',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    menu: [
      { id: 'm1', name: 'Classic Cheese Burger', price: 6500 },
      { id: 'm2', name: 'Double Bacon Burger', price: 9500 },
    ],
  },
  {
    id: 'r2',
    name: 'Pizza House',
    rating: '4.5',
    cuisine: 'Italian • Pizza',
    delivery: '30-40 min',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80',
    menu: [
      { id: 'm3', name: 'Pepperoni Pizza (M)', price: 18000 },
      { id: 'm4', name: 'Seafood Pasta', price: 12000 },
    ],
  },
  {
    id: 'r3',
    name: 'Sushi Zen',
    rating: '4.9',
    cuisine: 'Japanese • Sushi',
    delivery: '25-35 min',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=500&q=80',
    menu: [
      { id: 'm5', name: 'Salmon Roll Set', price: 15000 },
      { id: 'm6', name: 'Tuna Sashimi', price: 14000 },
    ],
  },
  {
    id: 'r4',
    name: 'Cafe De Myanmar',
    rating: '4.6',
    cuisine: 'Coffee • Desserts',
    delivery: '15-25 min',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=500&q=80',
    menu: [
      { id: 'm7', name: 'Iced Americano', price: 3500 },
      { id: 'm8', name: 'Cheesecake Slice', price: 5500 },
    ],
  },
];

export default function HomeScreen() {
  const { colors, isDarkMode } = useAppTheme();
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);
  const [cartItems, setCartItems] = useState<Record<string, any>>({});

  const addToCart = (item: any) => {
    setCartItems(prev => ({
      ...prev,
      [item.id]: {
        ...item,
        quantity: (prev[item.id]?.quantity || 0) + 1
      }
    }));
  };

  const totalCartCount = Object.values(cartItems).reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = Object.values(cartItems).reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />

      {/* --- 1. HEADER (NO HOME TEXT, ONLY LOCATION & PROFILE) --- */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.deliverToText, { color: colors.subText }]}>DELIVER TO</Text>
          <View style={styles.locationWrapper}>
            <Ionicons name="location-sharp" size={16} color="#FF4D4D" />
            <Text style={[styles.locationText, { color: colors.text }]}>Yangon, Kamayut Township</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Ionicons name="person-circle-sharp" size={40} color={isDarkMode ? '#AAA' : '#555'} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

        {/* --- 2. SEARCH BAR --- */}
        <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#222' : '#EEE' }]}>
          <Ionicons name="search-outline" size={20} color={colors.subText} style={styles.searchIcon} />
          <TextInput 
            placeholder="Search food, groceries, drinks..." 
            placeholderTextColor={colors.subText}
            style={[styles.searchInput, { color: colors.text }]}
          />
        </View>

        {/* --- 3. CATEGORIES SECTION (ORIGINAL HORIZONTAL SCROLL) --- */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Categories</Text>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.id} style={styles.categoryCard}>
              <View style={[styles.iconCircle, { backgroundColor: colors.card }]}>
                {cat.type === 'FontAwesome5' ? (
                  <FontAwesome5 name={cat.icon as any} size={24} color="#FF4D4D" />
                ) : (
                  <MaterialIcons name={cat.icon as any} size={28} color="#FF4D4D" />
                )}
              </View>
              <Text style={[styles.categoryText, { color: colors.text }]}>{cat.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* --- 4. MULTIPLE PROMO BANNERS (HORIZONTAL SLIDER) --- */}
        <ScrollView 
          horizontal 
          pagingEnabled 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.bannerContainer}
        >
          {BANNERS.map((banner) => (
            <View key={banner.id} style={[styles.banner, { backgroundColor: banner.color }]}>
              <View style={styles.bannerTextContainer}>
                <Text style={styles.bannerTitle}>{banner.title}</Text>
                <Text style={styles.bannerSubtitle}>{banner.subtitle}</Text>
              </View>
              <MaterialIcons name={banner.icon as any} size={50} color="#FFF" style={styles.bannerIcon} />
            </View>
          ))}
        </ScrollView>

        {/* --- 5. POPULAR NEAR YOU (2-COLUMN GRID) --- */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Popular Near You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.restaurantGrid}>
          {RESTAURANTS.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={[styles.gridCard, { backgroundColor: colors.card }]}
              onPress={() => setSelectedRestaurant(item)}
            >
              <Image source={{ uri: item.image }} style={styles.gridImage} />
              <View style={styles.gridInfo}>
                <Text style={[styles.gridTitle, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
                <Text style={[styles.gridSub, { color: colors.subText }]} numberOfLines={1}>{item.cuisine}</Text>
                
                <View style={styles.gridFooter}>
                  <View style={styles.ratingWrapper}>
                    <Ionicons name="star" size={12} color="#FFC107" />
                    <Text style={[styles.ratingText, { color: colors.text }]}> {item.rating}</Text>
                  </View>
                  <Text style={[styles.deliveryText, { color: colors.subText }]}>{item.delivery}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      {/* --- CART OVERLAY BAR --- */}
      {totalCartCount > 0 && (
        <View style={[styles.cartBarContainer, { backgroundColor: isDarkMode ? '#222' : '#111' }]}>
          <View style={styles.cartInfo}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{totalCartCount}</Text>
            </View>
            <Text style={styles.cartPriceText}>{totalCartPrice.toLocaleString()} Ks</Text>
          </View>
          <TouchableOpacity style={styles.checkoutBtn}>
            <Text style={styles.checkoutText}>View Cart</Text>
            <Ionicons name="arrow-forward" size={18} color="#FFF" />
          </TouchableOpacity>
        </View>
      )}

      {/* --- MENU MODAL (WHEN A RESTAURANT IS CLICKED) --- */}
      <Modal visible={!!selectedRestaurant} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>{selectedRestaurant?.name}</Text>
              <TouchableOpacity onPress={() => setSelectedRestaurant(null)}>
                <Ionicons name="close-circle" size={28} color={colors.subText} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.modalSubTitle, { color: colors.subText }]}>Menu Items:</Text>

            {selectedRestaurant?.menu.map((menu: any) => (
              <View key={menu.id} style={[styles.menuItemRow, { borderBottomColor: isDarkMode ? '#333' : '#EEE' }]}>
                <View>
                  <Text style={[styles.menuName, { color: colors.text }]}>{menu.name}</Text>
                  <Text style={styles.menuPrice}>{menu.price.toLocaleString()} Ks</Text>
                </View>
                <TouchableOpacity style={styles.addCartBtn} onPress={() => addToCart(menu)}>
                  <Text style={styles.addCartText}>+ Add</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 15,
  },
  deliverToText: {
    fontSize: 12,
    fontWeight: '600',
  },
  locationWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  locationText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 3,
  },
  profileBtn: {},
  scrollContent: {
    paddingBottom: 110, // Tab bar မကွယ်သွားစေရန် အောက်ခြေ Space လေး ညှိထားသည်
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 12,
    height: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  seeAllText: {
    color: '#FF4D4D',
    fontWeight: '600',
  },

  /* CATEGORIES (ORIGINAL HORIZONTAL SCROLL) */
  categoriesContainer: {
    paddingLeft: 20,
    marginBottom: 10,
    paddingRight: 10,
  },
  categoryCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    width: 70,
  },
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },

  /* BANNERS SLIDER */
  bannerContainer: {
    paddingHorizontal: 10,
  },
  banner: {
    width: width - 40,
    marginHorizontal: 10,
    marginVertical: 15,
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  bannerSubtitle: {
    color: '#FFF',
    fontSize: 12,
    marginTop: 4,
  },
  bannerIcon: {
    opacity: 0.8,
  },

  /* POPULAR NEAR YOU (2-COLUMN GRID) */
  restaurantGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  gridCard: {
    width: '48%',
    borderRadius: 12,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  gridImage: {
    width: '100%',
    height: 110,
  },
  gridInfo: {
    padding: 10,
  },
  gridTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  gridSub: {
    fontSize: 11,
    marginTop: 2,
  },
  gridFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  ratingWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 11,
    fontWeight: 'bold',
  },
  deliveryText: {
    fontSize: 10,
  },

  /* CART BAR OVERLAY */
  cartBarContainer: {
    position: 'absolute',
    bottom: 85, // Floating Tab bar အပေါ် တိတိကျကျ ရောက်စေရန် Margin ညှိထားသည်
    left: 20,
    right: 20,
    borderRadius: 14,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 8,
  },
  cartInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#FF4D4D',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 8,
  },
  badgeText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  cartPriceText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkoutText: {
    color: '#FFF',
    fontWeight: 'bold',
    marginRight: 5,
  },

  /* MODAL STYLES */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '50%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalSubTitle: {
    fontSize: 14,
    marginVertical: 10,
  },
  menuItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  menuName: {
    fontSize: 14,
    fontWeight: '600',
  },
  menuPrice: {
    fontSize: 12,
    color: '#FF4D4D',
    marginTop: 2,
  },
  addCartBtn: {
    backgroundColor: '#FF4D4D',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  addCartText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
});
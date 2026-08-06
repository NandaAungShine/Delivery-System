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
  Modal,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { useAppTheme } from '@/context/ThemeContext';

// Dummy Categories Data
const CATEGORIES = [
  { id: '1', name: 'All', icon: 'grid-outline' },
  { id: '2', name: 'Food', icon: 'fast-food-outline' },
  { id: '3', name: 'Grocery', icon: 'cart-outline' },
  { id: '4', name: 'Drinks', icon: 'beer-outline' },
  { id: '5', name: 'Pharma', icon: 'medkit-outline' },
];

// Dummy Shops Data with Products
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
    products: [
      { id: 'p1', name: 'Fresh Milk 1L', price: 4500, desc: 'Pasteurized whole milk' },
      { id: 'p2', name: 'Whole Wheat Bread', price: 3200, desc: 'Freshly baked sliced bread' },
      { id: 'p3', name: 'Organic Bananas (1kg)', price: 3800, desc: 'Sweet imported bananas' },
    ],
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
    products: [
      { id: 'p4', name: 'Zinger Burger Bucket', price: 18500, desc: '2 Zinger burgers & fries' },
      { id: 'p5', name: 'Hot & Crispy Chicken (4pcs)', price: 14000, desc: 'Signature fried chicken' },
    ],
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
    products: [
      { id: 'p6', name: 'Potato Chips (Large)', price: 2500, desc: 'Salted crisp potato chips' },
      { id: 'p7', name: 'Energy Drink 250ml', price: 2000, desc: 'Chilled energy drink' },
    ],
  },
  {
    id: '4',
    name: 'CP Fresh Mart',
    category: 'Food',
    rating: 4.7,
    time: '25-35 min',
    deliveryFee: 'Free',
    discount: '10% OFF',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&q=80',
    products: [
      { id: 'p8', name: 'Fresh Chicken Breast (500g)', price: 6500, desc: 'Hygienically packed fresh meat' },
      { id: 'p9', name: 'Frozen Pork Dumplings', price: 5800, desc: 'Ready to cook pack of 12' },
    ],
  },
];

export default function ShopScreen() {
  const { colors, isDarkMode } = useAppTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeShop, setActiveShop] = useState<any>(null); // For Shop Details Pop-up
  const [isCartVisible, setIsCartVisible] = useState(false); // For Cart Pop-up Modal
  const [cartItems, setCartItems] = useState<{ [key: string]: any }>({});

  // Add Item to Cart
  const addToCart = (product: any, shopName: string) => {
    setCartItems((prev) => ({
      ...prev,
      [product.id]: {
        ...product,
        shopName,
        quantity: (prev[product.id]?.quantity || 0) + 1,
      },
    }));
  };

  // Remove Item from Cart
  const removeFromCart = (productId: string) => {
    setCartItems((prev) => {
      const updated = { ...prev };
      if (updated[productId]?.quantity > 1) {
        updated[productId].quantity -= 1;
      } else {
        delete updated[productId];
      }
      return updated;
    });
  };

  // Calculated Properties
  const cartItemList = Object.values(cartItems);
  const totalCartCount = cartItemList.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cartItemList.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Filter Shops by Selected Category
  const filteredShops = selectedCategory === 'All'
    ? SHOPS
    : SHOPS.filter((s) => s.category.toLowerCase().includes(selectedCategory.toLowerCase()));

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.bg }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* --- 1. HEADER SECTION --- */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.text }]}>Explore Shops 🛒</Text>
            <Text style={[styles.headerSubtitle, { color: colors.subText }]}>Find your favorite stores & items</Text>
          </View>
          <TouchableOpacity 
            style={[styles.cartBtn, { backgroundColor: colors.card }]} 
            onPress={() => setIsCartVisible(true)}
          >
            <Ionicons name="cart-outline" size={24} color={colors.text} />
            {totalCartCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{totalCartCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* --- 2. SEARCH & FILTER --- */}
        <View style={styles.searchRow}>
          <View style={[styles.searchContainer, { backgroundColor: isDarkMode ? '#222' : '#EEE' }]}>
            <Ionicons name="search-outline" size={20} color={colors.subText} style={styles.searchIcon} />
            <TextInput
              placeholder="Search stores, brands, products..."
              placeholderTextColor={colors.subText}
              style={[styles.searchInput, { color: colors.text }]}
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
                style={[
                  styles.categoryChip, 
                  { backgroundColor: colors.card, borderColor: isDarkMode ? '#333' : '#EAEAEA' },
                  isSelected && styles.categoryChipActive
                ]}
                onPress={() => setSelectedCategory(cat.name)}
              >
                <Ionicons
                  name={cat.icon as any}
                  size={18}
                  color={isSelected ? '#FFF' : colors.subText}
                />
                <Text style={[
                  styles.categoryText, 
                  { color: colors.subText }, 
                  isSelected && styles.categoryTextActive
                ]}>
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
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Stores</Text>
          <Text style={[styles.resultCount, { color: colors.subText }]}>{filteredShops.length} Stores found</Text>
        </View>

        <View style={styles.shopGrid}>
          {filteredShops.map((shop) => (
            <TouchableOpacity
              key={shop.id}
              style={[styles.shopCard, { backgroundColor: colors.card }]}
              onPress={() => setActiveShop(shop)}
            >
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

              <View style={styles.shopInfo}>
                <View style={styles.titleRow}>
                  <Text style={[styles.shopName, { color: colors.text }]} numberOfLines={1}>{shop.name}</Text>
                  <View style={styles.ratingBox}>
                    <Ionicons name="star" size={12} color="#FFC107" />
                    <Text style={styles.ratingText}>{shop.rating}</Text>
                  </View>
                </View>

                <Text style={[styles.categorySub, { color: colors.subText }]}>{shop.category}</Text>

                <View style={[styles.footerRow, { borderTopColor: isDarkMode ? '#333' : '#F5F5F5' }]}>
                  <View style={styles.infoChip}>
                    <Ionicons name="time-outline" size={12} color={colors.subText} />
                    <Text style={[styles.infoText, { color: colors.subText }]}> {shop.time}</Text>
                  </View>
                  <View style={styles.infoChip}>
                    <MaterialIcons name="delivery-dining" size={14} color={colors.subText} />
                    <Text style={[styles.infoText, { color: colors.subText }]}> {shop.deliveryFee}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>

      {/* --- POP-UP MODAL 1: SHOP DETAILS & PRODUCTS LIST --- */}
      <Modal visible={!!activeShop} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheetContainer, { backgroundColor: colors.card }]}>
            {/* Modal Header */}
            <View style={styles.modalHeaderRow}>
              <Text style={[styles.modalShopTitle, { color: colors.text }]}>{activeShop?.name}</Text>
              <TouchableOpacity onPress={() => setActiveShop(null)}>
                <Ionicons name="close-circle" size={28} color={colors.subText} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalSectionSub, { color: colors.subText }]}>Available Products</Text>

            <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 350 }}>
              {activeShop?.products.map((item: any) => {
                const qty = cartItems[item.id]?.quantity || 0;
                return (
                  <View key={item.id} style={[styles.productRow, { borderBottomColor: isDarkMode ? '#333' : '#F0F0F0' }]}>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.productName, { color: colors.text }]}>{item.name}</Text>
                      <Text style={[styles.productDesc, { color: colors.subText }]}>{item.desc}</Text>
                      <Text style={styles.productPrice}>{item.price.toLocaleString()} Ks</Text>
                    </View>

                    {qty === 0 ? (
                      <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => addToCart(item, activeShop.name)}
                      >
                        <Text style={styles.addBtnText}>+ ADD</Text>
                      </TouchableOpacity>
                    ) : (
                      <View style={styles.qtyController}>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                          <Text style={styles.qtyBtnText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyCount}>{qty}</Text>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item, activeShop.name)}>
                          <Text style={styles.qtyBtnText}>+</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                );
              })}
            </ScrollView>

            <TouchableOpacity style={styles.doneBtn} onPress={() => setActiveShop(null)}>
              <Text style={styles.doneBtnText}>Done</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* --- POP-UP MODAL 2: MY CART VIEW --- */}
      <Modal visible={isCartVisible} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheetContainer, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeaderRow}>
              <Text style={[styles.modalShopTitle, { color: colors.text }]}>My Shopping Cart 🛒</Text>
              <TouchableOpacity onPress={() => setIsCartVisible(false)}>
                <Ionicons name="close-circle" size={28} color={colors.subText} />
              </TouchableOpacity>
            </View>

            {cartItemList.length === 0 ? (
              <View style={styles.emptyCartContainer}>
                <Ionicons name="cart-outline" size={60} color={colors.subText} />
                <Text style={[styles.emptyCartText, { color: colors.subText }]}>Your cart is currently empty!</Text>
              </View>
            ) : (
              <>
                <ScrollView style={{ maxHeight: 300 }}>
                  {cartItemList.map((item) => (
                    <View key={item.id} style={[styles.cartItemRow, { borderBottomColor: isDarkMode ? '#333' : '#F0F0F0' }]}>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.productName, { color: colors.text }]}>{item.name}</Text>
                        <Text style={[styles.productDesc, { color: colors.subText }]}>{item.shopName}</Text>
                        <Text style={styles.productPrice}>
                          {(item.price * item.quantity).toLocaleString()} Ks
                        </Text>
                      </View>

                      <View style={styles.qtyController}>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => removeFromCart(item.id)}>
                          <Text style={styles.qtyBtnText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyCount}>{item.quantity}</Text>
                        <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item, item.shopName)}>
                          <Text style={styles.qtyBtnText}>+</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </ScrollView>

                {/* Checkout Section */}
                <View style={[styles.cartFooter, { borderTopColor: isDarkMode ? '#333' : '#EEE' }]}>
                  <View style={styles.totalRow}>
                    <Text style={[styles.totalLabel, { color: colors.subText }]}>Total Amount:</Text>
                    <Text style={styles.totalValue}>{totalCartPrice.toLocaleString()} Ks</Text>
                  </View>
                  <TouchableOpacity style={styles.checkoutBtn}>
                    <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
                  </TouchableOpacity>
                </View>
              </>
            )}
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

// --- STYLES ---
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
    marginTop: 10,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    marginTop: 2,
  },
  cartBtn: {
    width: 44,
    height: 44,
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
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
  },
  categoryChipActive: {
    backgroundColor: '#FF4D4D',
    borderColor: '#FF4D4D',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '600',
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
  },
  resultCount: {
    fontSize: 12,
  },
  shopGrid: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  shopCard: {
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
    marginTop: 3,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
  },
  infoChip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 15,
  },
  infoText: {
    fontSize: 12,
    fontWeight: '500',
  },

  /* MODALS & BOTTOM SHEETS STYLES */
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalSheetContainer: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    maxHeight: '80%',
  },
  modalHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalShopTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalSectionSub: {
    fontSize: 13,
    marginBottom: 15,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  cartItemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  productDesc: {
    fontSize: 11,
    marginTop: 2,
  },
  productPrice: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FF4D4D',
    marginTop: 4,
  },
  addBtn: {
    backgroundColor: '#FFEAEA',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addBtnText: {
    color: '#FF4D4D',
    fontWeight: 'bold',
    fontSize: 12,
  },
  qtyController: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF4D4D',
    borderRadius: 8,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  qtyBtn: {
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  qtyBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  qtyCount: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 13,
    paddingHorizontal: 4,
  },
  doneBtn: {
    backgroundColor: '#FF4D4D',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 15,
  },
  doneBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  emptyCartContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyCartText: {
    fontSize: 14,
    marginTop: 10,
  },
  cartFooter: {
    borderTopWidth: 1,
    paddingTop: 15,
    marginTop: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  totalLabel: {
    fontSize: 15,
    fontWeight: '600',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF4D4D',
  },
  checkoutBtn: {
    backgroundColor: '#FF4D4D',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  checkoutBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
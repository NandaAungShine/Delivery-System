import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  ScrollView, 
  TouchableOpacity, 
  Image, 
  SafeAreaView 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
// --- Vector Icons တွေကို IMPORT လုပ်သည် ---
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* --- 1. HEADER SECTION --- */}
        <View style={styles.header}>
          <View>
            <Text style={styles.deliverToText}>DELIVER TO</Text>
            <View style={styles.locationWrapper}>
              {/* Location Icon (Ionicons) */}
              <Ionicons name="location-sharp" size={16} color="#FF4D4D" />
              <Text style={styles.locationText}>Yangon, Kamayut Township</Text>
            </View>
          </View>
          {/* Profile Picture Placeholder */}
          <TouchableOpacity style={styles.profileBtn}>
            {/* Person Icon (Ionicons) */}
            <Ionicons name="person-circle-sharp" size={40} color="#555" />
          </TouchableOpacity>
        </View>

        {/* --- 2. SEARCH BAR --- */}
        <View style={styles.searchContainer}>
          {/* Search Icon (Ionicons) */}
          <Ionicons name="search-outline" size={20} color="#888" style={styles.searchIcon} />
          <TextInput 
            placeholder="Search food, groceries, drinks..." 
            placeholderTextColor="#888"
            style={styles.searchInput}
          />
        </View>

        {/* --- 3. CATEGORIES SECTION --- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesContainer}>
          {/* Category: Burger */}
          <TouchableOpacity style={styles.categoryCard}>
            <View style={styles.iconCircle}>
              {/* Hamburger Icon (FontAwesome5) */}
              <FontAwesome5 name="hamburger" size={24} color="#FF4D4D" />
            </View>
            <Text style={styles.categoryText}>Burger</Text>
          </TouchableOpacity>

          {/* Category: Pizza */}
          <TouchableOpacity style={styles.categoryCard}>
            <View style={styles.iconCircle}>
              {/* Pizza Slice Icon (FontAwesome5) */}
              <FontAwesome5 name="pizza-slice" size={24} color="#FF4D4D" />
            </View>
            <Text style={styles.categoryText}>Pizza</Text>
          </TouchableOpacity>

          {/* Category: Groceries */}
          <TouchableOpacity style={styles.categoryCard}>
            <View style={styles.iconCircle}>
              {/* Shopping Bag Icon (FontAwesome5) */}
              <FontAwesome5 name="shopping-basket" size={22} color="#FF4D4D" />
            </View>
            <Text style={styles.categoryText}>Groceries</Text>
          </TouchableOpacity>

          {/* Category: Desserts */}
          <TouchableOpacity style={styles.categoryCard}>
            <View style={styles.iconCircle}>
              {/* Cake Icon (FontAwesome5) */}
              <FontAwesome5 name="birthday-cake" size={24} color="#FF4D4D" />
            </View>
            <Text style={styles.categoryText}>Dessert</Text>
          </TouchableOpacity>

          {/* Category: Drinks */}
          <TouchableOpacity style={styles.categoryCard}>
            <View style={styles.iconCircle}>
              {/* Drinks Icon (MaterialIcons) */}
              <MaterialIcons name="local-drink" size={28} color="#FF4D4D" />
            </View>
            <Text style={styles.categoryText}>Drinks</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* --- 4. PROMO BANNER --- */}
        <View style={styles.banner}>
          <View style={styles.bannerTextContainer}>
            <Text style={styles.bannerTitle}>30% OFF</Text>
            <Text style={styles.bannerSubtitle}>On your first order today!</Text>
          </View>
          {/* Gift Icon (MaterialIcons) */}
          <MaterialIcons name="card-giftcard" size={50} color="#FFF" style={styles.bannerIcon} />
        </View>

        {/* --- 5. POPULAR RESTAURANTS LIST --- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Near You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        {/* Restaurant Card 1 */}
        <TouchableOpacity style={styles.restaurantCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80' }} 
            style={styles.restaurantImage} 
          />
          <View style={styles.restaurantInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.restaurantName}>The Burger Joint</Text>
              <View style={styles.ratingWrapper}>
                {/* Star Icon (Ionicons) */}
                <Ionicons name="star" size={14} color="#FFC107" />
                <Text style={styles.ratingText}> 4.8</Text>
              </View>
            </View>
            <Text style={styles.restaurantSub}>Fast Food • Burgers • Drinks</Text>
            <View style={styles.deliveryRow}>
              {/* Motorcycle Icon (FontAwesome5) */}
              <FontAwesome5 name="motorcycle" size={14} color="#555" />
              <Text style={styles.deliveryDetails}> 20-30 min  |  Free Delivery</Text>
            </View>
          </View>
        </TouchableOpacity>

        {/* Restaurant Card 2 */}
        <TouchableOpacity style={styles.restaurantCard}>
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&q=80' }} 
            style={styles.restaurantImage} 
          />
          <View style={styles.restaurantInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.restaurantName}>Pizza House</Text>
              <View style={styles.ratingWrapper}>
                {/* Star Icon (Ionicons) */}
                <Ionicons name="star" size={14} color="#FFC107" />
                <Text style={styles.ratingText}> 4.5</Text>
              </View>
            </View>
            <Text style={styles.restaurantSub}>Italian • Pizza • Pasta</Text>
            <View style={styles.deliveryRow}>
              {/* Motorcycle Icon (FontAwesome5) */}
              <FontAwesome5 name="motorcycle" size={14} color="#555" />
              <Text style={styles.deliveryDetails}> 30-40 min  |  1,500 Ks</Text>
            </View>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

// --- STYLES (ပြင်ထားတဲ့ Icons အတွက်) ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
    paddingTop: 10, // Top padding added for better iOS spacing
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
    color: '#888',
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
    color: '#111',
    marginLeft: 3,
  },
  profileBtn: {
    // Styling adjusted for Icon button
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEE',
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
    marginTop: 15,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  seeAllText: {
    color: '#FF4D4D',
    fontWeight: '600',
  },
  categoriesContainer: {
    paddingLeft: 20,
    marginBottom: 10,
    paddingRight: 10, // Ensures rightmost card isn't cut off
  },
  categoryCard: {
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
    width: 70,
  },
  iconCircle: {
    backgroundColor: '#FFF',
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
    color: '#333',
  },
  banner: {
    backgroundColor: '#FF4D4D',
    marginHorizontal: 20,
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
    fontSize: 24,
    fontWeight: 'bold',
  },
  bannerSubtitle: {
    color: '#FFF',
    fontSize: 13,
    marginTop: 4,
    width: '80%',
  },
  bannerIcon: {
    opacity: 0.8,
  },
  restaurantCard: {
    backgroundColor: '#FFF',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  restaurantImage: {
    width: '100%',
    height: 160,
  },
  restaurantInfo: {
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111',
  },
  ratingWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontWeight: 'bold',
    color: '#111',
    fontSize: 12,
  },
  restaurantSub: {
    color: '#777',
    fontSize: 13,
    marginVertical: 4,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  deliveryDetails: {
    color: '#555',
    fontSize: 12,
    fontWeight: '500',
  },
});
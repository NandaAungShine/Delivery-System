import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { cartItems, removeFromCart, processCheckout } = useCart();
  const router = useRouter();

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Notice', 'Cart ထဲတွင် ပစ္စည်းများ မရှိသေးပါ');
      return;
    }

    processCheckout(); // Cart ကို Orders ထဲသို့ ရွှေ့ပြီး Clear လုပ်မည်
    router.replace('/(tabs)/orders'); // Orders Screen သို့ ပို့ပေးမည်
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Cart 🛒 ({cartItems.length})</Text>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Cart ထဲတွင် ပစ္စည်းများ မရှိသေးပါ</Text>
        </View>
      ) : (
        <FlatList
          data={cartItems}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.card}>
              <Image source={{ uri: item.image }} style={styles.image} />
              <View style={styles.info}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.price}>{item.price}</Text>
              </View>
              <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
        <Text style={styles.checkoutBtnText}>Process to Checkout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#888', fontSize: 16 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F9F9F9', padding: 12, borderRadius: 12, marginBottom: 10 },
  image: { width: 50, height: 50, borderRadius: 8 },
  info: { flex: 1, marginLeft: 12 },
  title: { fontSize: 14, fontWeight: 'bold' },
  price: { color: '#FF4D4D', fontSize: 13 },
  removeText: { color: 'red', fontSize: 12 },
  checkoutBtn: { backgroundColor: '#FF4D4D', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  checkoutBtnText: { color: '#FFF', fontWeight: 'bold', fontSize: 16 },
});
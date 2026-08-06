import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '@/context/CartContext';

export default function OrdersScreen() {
  const { orders } = useCart();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Orders 📦</Text>

      {orders.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Order အချက်အလက်များ မရှိသေးပါ</Text>
        </View>
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>{item.id}</Text>
                <Text style={styles.orderStatus}>{item.status}</Text>
              </View>
              <Text style={styles.orderDate}>Date: {item.date}</Text>
              <Text style={styles.orderTotal}>Items: {item.items.length} | Total: ${item.totalPrice.toFixed(2)}</Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF', padding: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#888', fontSize: 16 },
  orderCard: { backgroundColor: '#F9F9F9', padding: 14, borderRadius: 12, marginBottom: 12, borderWidth: 1, borderColor: '#EEE' },
  orderHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  orderId: { fontWeight: 'bold', fontSize: 14 },
  orderStatus: { color: '#FF4D4D', fontWeight: 'bold', fontSize: 12 },
  orderDate: { color: '#666', fontSize: 12 },
  orderTotal: { marginTop: 6, fontWeight: '600', fontSize: 13 },
});
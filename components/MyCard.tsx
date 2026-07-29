import { StyleSheet, Text, View } from 'react-native';

export default function MyCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>မင်္ဂလာပါ!</Text>
      <Text>ဒါက Components folder ထဲက Card ပါ။</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#5a5a5a',
    padding: 20,
    borderRadius: 10,
    marginVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  }
});
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function SignsScreen() {
  return (
    <View style={styles.container}>
      <FontAwesome5 name="traffic-light" size={60} color="#e74c3c" />
      <Text style={styles.text}>මාර්ග සංඥා සියල්ල (Traffic Signs)</Text>
      <Text style={styles.subText}>මීළඟ පියවරේදී පින්තූර මෙතනට ඇතුළත් වේ.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f6fa' },
  text: { fontSize: 20, fontWeight: 'bold', color: '#1e3c72', marginTop: 15 },
  subText: { fontSize: 14, color: '#7f8c8d', marginTop: 5 }
});
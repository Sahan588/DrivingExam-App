import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <FontAwesome5 name="user-circle" size={80} color="#1e3c72" />
      <Text style={styles.text}>මගේ විස්තර (User Profile)</Text>
      <Text style={styles.subText}>ඔබේ ප්‍රගතිය සහ විස්තර මෙතනින් බලාගන්න.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f6fa' },
  text: { fontSize: 20, fontWeight: 'bold', color: '#1e3c72', marginTop: 15 },
  subText: { fontSize: 14, color: '#7f8c8d', marginTop: 5 }
});
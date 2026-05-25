import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FontAwesome5 name="car" size={100} color="#1e3c72" />
      <Text style={styles.title}>Driving Exam Master</Text>
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.navigate('Quiz')}
      >
        <Text style={styles.buttonText}>Start Quiz 🚀</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f6fa' },
  title: { fontSize: 24, fontWeight: 'bold', marginVertical: 20, color: '#1e3c72' },
  button: { backgroundColor: '#10ac84', padding: 15, borderRadius: 30, width: '70%', alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
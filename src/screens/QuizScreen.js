import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const QUESTIONS = [
  {
    id: 1,
    question: "1. මේ මාර්ග සංඥාවෙන් කියවෙන්නේ කුමක්ද? [ ⛔ ]",
    options: ["ඇතුළුවීම තහනම්", "නැවතීම තහනම්", "ඉදිරියෙන් පටු මාර්ගයකි", "வேග සීමාව අවසන්"],
    correctAnswer: 0
  },
  {
    id: 2,
    question: "2. මහා මාර්ගයේ ධාවනය වන විට කහ පැහැති තනි ඉරක් (Single Yellow Line) මඟින් අදහස් කරන්නේ කුමක්ද?",
    options: ["ඉර කැපීම සපුරා තහනම්", "නැවැත්වීම තහනම් නමුත් මගීන් බෑවිය හැක", "පරෙස්සමෙන් ඉර කැපිය හැක", "වාහන ඉස්සර කිරීම තහනම්"],
    correctAnswer: 1
  }
];

export default function QuizScreen() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.progress}>ප්‍රශ්න: {currentIndex + 1} / {QUESTIONS.length}</Text>
      <View style={styles.card}>
        <Text style={styles.qText}>{QUESTIONS[currentIndex].question}</Text>
      </View>
      
      {QUESTIONS[currentIndex].options.map((opt, i) => (
        <TouchableOpacity 
          key={i} 
          style={[styles.optBtn, selected === i && styles.selectedOpt]} 
          onPress={() => setSelected(i)}
        >
          <Text style={[styles.optTxt, selected === i && {color: '#fff'}]}>{opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f5f6fa' },
  progress: { fontSize: 14, color: '#7f8c8d', marginBottom: 10 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 20, elevation: 3 },
  qText: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  optBtn: { backgroundColor: '#fff', padding: 15, borderRadius: 12, marginTop: 10, borderWidth: 1, borderColor: '#ddd' },
  selectedOpt: { backgroundColor: '#1e3c72', borderColor: '#1e3c72' },
  optTxt: { fontSize: 16, color: '#2c3e50' }
});
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

// දැනට Sample එකක් විදිහට යූසර්ට වැරදුණු ප්‍රශ්න 2ක් දාලා තියෙන්නේ (පස්සේ මේවා dynamic කරමු)
const MISTAKEN_QUESTIONS = [
  {
    id: 1,
    question: "මහා මාර්ගයේ ධාවනය වන විට කහ පැහැති තනි ඉරක් (Single Yellow Line) මඟින් අදහස් කරන්නේ කුමක්ද?",
    yourAnswer: "පරෙස්සමෙන් ඉර කැපිය හැක",
    correctAnswer: "නැවැත්වීම තහනම් නමුත් මගීන් බෑවිය හැක",
  },
  {
    id: 2,
    question: "සාමාන්‍ය සැහැල්ලු වාහනයක් (Car) ධාවනය කළ හැකි උපරිම වේග සීමාව නාගරික ප්‍රදේශයකදී කොපමණද?",
    yourAnswer: "60 km/h",
    correctAnswer: "50 km/h",
  }
];

export default function MistakesScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerBox}>
        <FontAwesome5 name="exclamation-triangle" size={40} color="#e74c3c" />
        <Text style={styles.headerTitle}>වැරදුණු ප්‍රශ්න පුහුණුව</Text>
        <Text style={styles.headerSub}>විභාගයට කලින් ඔබ වැරදූ ප්‍රශ්න නැවත අධ්‍යයනය කරන්න.</Text>
      </View>

      {MISTAKEN_QUESTIONS.length > 0 ? (
        MISTAKEN_QUESTIONS.map((item, index) => (
          <View key={item.id} style={styles.mistakeCard}>
            <Text style={styles.qText}>{index + 1}. {item.question}</Text>
            
            <View style={styles.answerRow}>
              <FontAwesome5 name="times-circle" size={16} color="#e74c3c" />
              <Text style={[styles.ansText, styles.wrongAns]}>ඔබේ පිළිතුර: {item.yourAnswer}</Text>
            </View>

            <View style={styles.answerRow}>
              <FontAwesome5 name="check-circle" size={16} color="#10ac84" />
              <Text style={[styles.ansText, styles.correctAns]}>නිවැරදි පිළිතුර: {item.correctAnswer}</Text>
            </View>
          </View>
        ))
      ) : (
        <View style={styles.emptyBox}>
          <FontAwesome5 name="smile-beam" size={50} color="#10ac84" />
          <Text style={styles.emptyText}>නියමයි! ඔබට වැරදුණු ප්‍රශ්න කිසිවක් නැත.</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 15,
  },
  headerBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e3c72',
    marginTop: 10,
  },
  headerSub: {
    fontSize: 13,
    color: '#7f8c8d',
    textAlign: 'center',
    marginTop: 5,
  },
  mistakeCard: {
    backgroundColor: '#ffffff',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#e74c3c', // වරදින ප්‍රශ්න නිසා රතු පාට Border එකක්
    elevation: 2,
  },
  qText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 12,
    lineHeight: 22,
  },
  answerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  ansText: {
    fontSize: 14,
    marginLeft: 8,
    fontWeight: '500',
  },
  wrongAns: {
    color: '#e74c3c',
  },
  correctAns: {
    color: '#10ac84',
    fontWeight: 'bold',
  },
  emptyBox: {
    alignItems: 'center',
    marginTop: 50,
  },
  emptyText: {
    fontSize: 16,
    color: '#7f8c8d',
    marginTop: 10,
    fontWeight: '500',
  },
});
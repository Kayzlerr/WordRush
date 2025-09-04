import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function ScoreScreen({ navigation, route }) {
  const { teams, winner, targetScore } = route.params;
  
  // Sorteer teams op basis van score voor de ranglijst
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

  return (
    <LinearGradient colors={['#4A148C', '#6A1B9A']} style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
        <Ionicons name="home" size={28} color="white" />
      </TouchableOpacity>
      
      <Text style={styles.title}>
        {winner ? `${winner.name} heeft gewonnen!` : 'Eindscores'}
      </Text>
      
      {winner && (
        <Text style={styles.subtitle}>
          Doelscore van {targetScore} punten is behaald!
        </Text>
      )}

      <View style={styles.content}>
        {sortedTeams.map((team, index) => (
          <View 
            key={team.id} 
            style={[
              styles.scoreRow, 
              index === 0 && styles.winnerRow // De bovenste is altijd de winnaar in de gesorteerde lijst
            ]}
          >
            <Text style={styles.teamName}>
              {index === 0 ? '🏆' : `#${index + 1}`} {team.name}
            </Text>
            <Text style={styles.score}>{team.score} punten</Text>
          </View>
        ))}
      </View>
      
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.buttonText}>Nieuw Spel</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
    backButton: { padding: 5, alignSelf: 'flex-start' },
    title: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 10 },
    subtitle: { fontSize: 16, color: '#DDD', textAlign: 'center', marginBottom: 40 },
    content: { flex: 1 },
    scoreRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: 20, marginVertical: 5, borderRadius: 10 },
    winnerRow: { backgroundColor: 'rgba(74, 222, 128, 0.3)', borderWidth: 2, borderColor: '#4ADE80' },
    teamName: { fontSize: 18, color: 'white', fontWeight: 'bold' },
    score: { fontSize: 18, color: '#4ADE80', fontWeight: 'bold' },
    button: { width: '100%', height: 60, backgroundColor: '#4ADE80', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 50 },
    buttonText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
});
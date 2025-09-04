import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// Definieer de spellengtes en bijbehorende scores
const gameLengths = {
  Kort: 40,
  Gemiddeld: 80,
  Lang: 120,
};

export default function GameSettingsScreen({ navigation }) {
  const [numTeams, setNumTeams] = useState(2);
  const [selectedLength, setSelectedLength] = useState('Gemiddeld');

  const handleTeamChange = (amount) => {
    const newNumTeams = numTeams + amount;
    if (newNumTeams >= 2 && newNumTeams <= 6) {
      setNumTeams(newNumTeams);
    }
  };

  const handleNext = () => {
    const targetScore = gameLengths[selectedLength];
    navigation.navigate('PlayerEntry', { numTeams, targetScore });
  };

  return (
    <LinearGradient colors={['#4A148C', '#6A1B9A']} style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={28} color="white" />
      </TouchableOpacity>
      
      <Text style={styles.title}>Spelinstellingen</Text>

      <View style={styles.content}>
        {/* Aantal Teams Instellen */}
        <View style={styles.settingRow}>
          <Text style={styles.label}>Aantal teams</Text>
          <View style={styles.stepper}>
            <TouchableOpacity onPress={() => handleTeamChange(-1)} disabled={numTeams <= 2} style={styles.stepperButton}>
              <Text style={styles.stepperText}>-</Text>
            </TouchableOpacity>
            <Text style={styles.stepperValue}>{numTeams}</Text>
            <TouchableOpacity onPress={() => handleTeamChange(1)} disabled={numTeams >= 6} style={styles.stepperButton}>
              <Text style={styles.stepperText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Spellengte Kiezen */}
        <View style={styles.settingRow}>
          <Text style={styles.label}>Spellengte</Text>
          <View style={styles.lengthSelector}>
            {Object.keys(gameLengths).map((length) => (
              <TouchableOpacity
                key={length}
                style={[styles.lengthButton, selectedLength === length && styles.selectedLengthButton]}
                onPress={() => setSelectedLength(length)}
              >
                <Text style={styles.lengthButtonText}>{length}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>Spelers Toevoegen</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  backButton: { marginBottom: 20, padding: 5, alignSelf: 'flex-start' },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 60 },
  content: { flex: 1 },
  settingRow: { marginBottom: 40 },
  label: { color: 'white', fontSize: 20, marginBottom: 15, fontWeight: '600' },
  stepper: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: 10 },
  stepperButton: { paddingHorizontal: 20, paddingVertical: 10 },
  stepperText: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  stepperValue: { color: '#4ADE80', fontSize: 32, fontWeight: 'bold', marginHorizontal: 30 },
  lengthSelector: { flexDirection: 'row', justifyContent: 'space-around' },
  lengthButton: { paddingVertical: 15, paddingHorizontal: 20, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 10 },
  selectedLengthButton: { backgroundColor: '#4ADE80' },
  lengthButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  button: { width: '100%', height: 60, backgroundColor: '#4ADE80', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 50 },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
});
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from "@expo/vector-icons";

export default function PlayerEntryScreen({ navigation, route }) {
  const { numTeams, targetScore } = route.params;
  const [players, setPlayers] = useState([]);
  const [playerName, setPlayerName] = useState('');

  const handleAddPlayer = () => {
    if (playerName.trim() !== '' && !players.includes(playerName.trim())) {
      setPlayers([...players, playerName.trim()]);
      setPlayerName(''); // Maak het invoerveld leeg
    }
  };

  const handleRemovePlayer = (nameToRemove) => {
    setPlayers(players.filter(p => p !== nameToRemove));
  };

  const minPlayersNeeded = numTeams * 2;
  const canProceed = players.length >= minPlayersNeeded;

  return (
    <LinearGradient colors={['#4A148C', '#6A1B9A']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="white" />
        </TouchableOpacity>
        
        <Text style={styles.title}>Wie spelen er mee?</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            placeholder="Voer een naam in"
            placeholderTextColor="#999"
            value={playerName}
            onChangeText={setPlayerName}
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAddPlayer}>
            <Text style={styles.addButtonText}>Voeg toe</Text>
          </TouchableOpacity>
        </View>

        {/* FlatList neemt de beschikbare ruimte in beslag en de knop blijft onderaan */}
        <FlatList
          data={players}
          keyExtractor={(item) => item}
          renderItem={({ item }) => (
            <View style={styles.playerRow}>
              <Text style={styles.playerName}>{item}</Text>
              <TouchableOpacity onPress={() => handleRemovePlayer(item)}>
                <Ionicons name="close-circle" size={24} color="#FF6B6B" />
              </TouchableOpacity>
            </View>
          )}
          style={styles.playerList} // Gebruik een specifieke stijl voor de lijst
        />

        <View style={styles.bottomContainer}>
          <TouchableOpacity 
            style={[styles.button, !canProceed && styles.disabledButton]} 
            disabled={!canProceed}
            onPress={() => navigation.navigate('TeamAssignment', { players, numTeams, targetScore })}
          >
            <Text style={styles.buttonText}>Teams Indelen</Text>
          </TouchableOpacity>
          {!canProceed && <Text style={styles.infoText}>Voeg minimaal {minPlayersNeeded} spelers toe.</Text>}
        </View>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  backButton: { marginBottom: 20, padding: 5, alignSelf: 'flex-start' },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 20 },
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  textInput: { flex: 1, backgroundColor: 'white', paddingHorizontal: 15, paddingVertical: 12, borderRadius: 8, fontSize: 16, marginRight: 10 },
  addButton: { backgroundColor: '#4ADE80', justifyContent: 'center', alignItems: 'center', borderRadius: 8, paddingHorizontal: 20 },
  addButtonText: { color: '#000', fontWeight: 'bold' },
  playerList: { flexGrow: 1, marginBottom: 20 }, // Hier is de aanpassing
  playerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', padding: 15, marginVertical: 5, borderRadius: 10 },
  playerName: { color: 'white', fontSize: 18 },
  bottomContainer: { paddingBottom: 20 }, // Container voor knop en info tekst
  button: { width: '100%', height: 60, backgroundColor: '#4ADE80', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 0 }, // Geen extra marginTop
  disabledButton: { backgroundColor: '#9E9E9E' },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  infoText: { color: 'white', textAlign: 'center', marginTop: 10, marginBottom: 0 },
});
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function TeamAssignmentScreen({ navigation, route }) {
  const { players, numTeams, targetScore } = route.params;
  
  // State voor de teams array die we aan het bouwen zijn
  const [teams, setTeams] = useState(
    Array.from({ length: numTeams }, (_, i) => ({
      id: i + 1,
      name: `Team ${i + 1}`,
      players: [],
      score: 0,
    }))
  );
  
  // Index van het team dat we nu indelen (0 = Team 1)
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);

  // Spelers die geselecteerd zijn voor het HUIDIGE team
  const [selectedPlayers, setSelectedPlayers] = useState([]);

  // Spelers die beschikbaar zijn voor selectie (niet in een vorig, bevestigd team)
  const [availablePlayers, setAvailablePlayers] = useState(players);

  // Deze 'useEffect' is de kern van de logica. Het wordt uitgevoerd telkens als de team-index verandert.
  useEffect(() => {
    // 1. Bepaal welke spelers al in VOORGAANDE teams zitten
    const allAssignedPlayers = teams.flatMap((team, index) => 
        index < currentTeamIndex ? team.players : []
    );
    // 2. De beschikbare spelers zijn alle spelers minus de al toegewezen spelers
    const currentlyAvailable = players.filter(p => !allAssignedPlayers.includes(p));
    setAvailablePlayers(currentlyAvailable);

    // 3. Logica voor het bewerken van een team als je terug navigeert
    const playersInCurrentTeamToEdit = teams[currentTeamIndex].players;

    // 4. Als je bij het laatste team bent, selecteer dan automatisch de overgebleven spelers
    if (currentTeamIndex === numTeams - 1) {
      setSelectedPlayers(currentlyAvailable);
    } else {
      // Als je teruggaat, herstel de vorige selectie. Anders, begin leeg.
      setSelectedPlayers(playersInCurrentTeamToEdit);
    }
  }, [currentTeamIndex, teams, players, numTeams]);

  const handleSelectPlayer = (playerName) => {
    // De selectie van het laatste team kan niet gewijzigd worden
    if (currentTeamIndex === numTeams - 1) {
      Alert.alert("Laatste team", "De overgebleven spelers worden automatisch aan het laatste team toegewezen.");
      return;
    }

    if (selectedPlayers.includes(playerName)) {
      setSelectedPlayers(selectedPlayers.filter(p => p !== playerName));
    } else {
      setSelectedPlayers([...selectedPlayers, playerName]);
    }
  };

  const handleConfirmTeam = () => {
    // --- Validatie Check ---
    const remainingTeamsToFill = numTeams - (currentTeamIndex + 1);
    const remainingAvailablePlayers = availablePlayers.length - selectedPlayers.length;

    if (selectedPlayers.length < 2) {
      Alert.alert("Te weinig spelers", "Een team moet uit minimaal 2 spelers bestaan.");
      return;
    }

    if (remainingAvailablePlayers < remainingTeamsToFill * 2) {
      Alert.alert(
        "Indeling onmogelijk",
        `Je moet minimaal ${remainingTeamsToFill * 2} spelers overlaten voor de komende ${remainingTeamsToFill} team(s). Pas je selectie aan.`
      );
      return;
    }

    // --- Update de Teams State ---
    const updatedTeams = teams.map((team, index) =>
      index === currentTeamIndex ? { ...team, players: selectedPlayers } : team
    );
    setTeams(updatedTeams);

    // --- Ga naar de volgende stap ---
    if (currentTeamIndex < numTeams - 1) {
      setCurrentTeamIndex(currentTeamIndex + 1);
    } else {
      // Dit was het laatste team, start het spel
      navigation.navigate('Game', { teams: updatedTeams, targetScore });
    }
  };

  const handleGoBack = () => {
    if (currentTeamIndex === 0) {
      navigation.goBack();
    } else {
      const prevTeamIndex = currentTeamIndex - 1;
      // Belangrijk: maak de spelerlijst van het team waar je naartoe gaat leeg,
      // zodat je deze opnieuw kunt vullen.
      setTeams(teams.map((team, index) => 
          index === prevTeamIndex ? { ...team, players: [] } : team
      ));
      setCurrentTeamIndex(prevTeamIndex);
    }
  };

  return (
    <LinearGradient colors={['#4A148C', '#6A1B9A']} style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
        <Ionicons name="arrow-back" size={28} color="white" />
      </TouchableOpacity>
      
      <Text style={styles.title}>Wie zit er in Team {currentTeamIndex + 1}?</Text>
      
      <FlatList
        data={availablePlayers}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.playerRow, selectedPlayers.includes(item) && styles.selectedPlayerRow]}
            onPress={() => handleSelectPlayer(item)}
          >
            <Text style={styles.playerName}>{item}</Text>
          </TouchableOpacity>
        )}
        style={{ flex: 1 }}
      />
      
      <TouchableOpacity style={styles.button} onPress={handleConfirmTeam}>
        <Text style={styles.buttonText}>
          {currentTeamIndex === numTeams - 1 ? 'Start Spel!' : `Bevestig Team ${currentTeamIndex + 1}`}
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 50, paddingHorizontal: 20 },
  backButton: { marginBottom: 20, padding: 5, alignSelf: 'flex-start' },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 30 },
  playerRow: { backgroundColor: 'rgba(255,255,255,0.1)', padding: 20, marginVertical: 5, borderRadius: 10, borderWidth: 2, borderColor: 'transparent' },
  selectedPlayerRow: { borderColor: '#4ADE80', backgroundColor: 'rgba(74, 222, 128, 0.2)' },
  playerName: { color: 'white', fontSize: 18, textAlign: 'center' },
  button: { width: '100%', height: 60, backgroundColor: '#4ADE80', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 20, marginBottom: 50 },
  buttonText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
});
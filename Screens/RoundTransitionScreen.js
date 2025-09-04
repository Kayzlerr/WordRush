import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function RoundTransitionScreen({ navigation, route }) {
    const { teams, targetScore, bonusPoints, previousTeamIndex } = route.params;

    const previousTeam = teams[previousTeamIndex];
    const nextTeamIndex = (previousTeamIndex + 1) % teams.length;
    const nextTeam = teams[nextTeamIndex];

    // Sorteer teams voor de ranglijst
    const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
    const medalIcons = ['🏆', '🥈', '🥉'];

    const handleStartNextRound = () => {
        // We vervangen het GameScreen om te voorkomen dat je een oneindige stapel schermen opbouwt
        navigation.replace('Game', {
            teams: teams,
            targetScore: targetScore,
            // Belangrijk: geef de index van het VOLGENDE team door
            forcedTeamIndex: nextTeamIndex
        });
    };

    return (
        <LinearGradient colors={['#4A148C', '#6A1B9A']} style={styles.container}>
            {bonusPoints > 0 && (
                <Text style={styles.bonusText}>
                    +{bonusPoints} punten voor {previousTeam.name}!
                </Text>
            )}

            <View style={styles.leaderboardContainer}>
                {sortedTeams.map((team, index) => (
                    <View key={team.id} style={styles.teamRow}>
                        <Text style={styles.rank}>{medalIcons[index] || `#${index + 1}`}</Text>
                        <Text style={styles.teamName}>{team.name}</Text>
                        <Text style={styles.teamScore}>{team.score}</Text>
                    </View>
                ))}
            </View>

            <View style={styles.readyContainer}>
                <Text style={styles.readyText}>{nextTeam.name},</Text>
                <Text style={styles.readySubText}>ben je er klaar voor?</Text>
            </View>

            <TouchableOpacity style={styles.startButton} onPress={handleStartNextRound}>
                <Text style={styles.startButtonText}>Start Ronde!</Text>
            </TouchableOpacity>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'space-around', alignItems: 'center', padding: 20 },
    bonusText: { fontSize: 24, fontWeight: 'bold', color: '#4ADE80', textAlign: 'center', marginVertical: 20 },
    leaderboardContainer: { width: '90%', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 15, padding: 20 },
    teamRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
    rank: { fontSize: 24, color: 'white', width: 50 },
    teamName: { fontSize: 20, color: 'white', fontWeight: '600', flex: 1 },
    teamScore: { fontSize: 20, color: '#4ADE80', fontWeight: 'bold' },
    readyContainer: { alignItems: 'center' },
    readyText: { fontSize: 36, fontWeight: 'bold', color: 'white' },
    readySubText: { fontSize: 22, color: 'rgba(255,255,255,0.7)' },
    startButton: { backgroundColor: '#4ADE80', paddingVertical: 20, width: '80%', borderRadius: 20, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 8 },
    startButtonText: { color: '#000', fontSize: 22, fontWeight: 'bold' },
});
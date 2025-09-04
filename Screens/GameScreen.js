import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle } from 'react-native-svg';
import GameModal from './GameModal'; // Importeer onze nieuwe modal

// Data voor de kaarten
const allCards = [
    { id: 1, words: ["Hond", "Auto", "Boek", "Computer", "Pizza"] },
    { id: 2, words: ["Kat", "Fiets", "Telefoon", "Tafel", "Water"] },
    // Voeg hier meer kaarten toe
];

// De geanimeerde timer component
const AnimatedTimer = ({ timeLeft, totalTime = 30 }) => {
    const radius = 45;
    const strokeWidth = 8;
    const circumference = 2 * Math.PI * radius;
    const progress = timeLeft / totalTime;
    const strokeDashoffset = circumference * (1 - progress);
    let color = timeLeft <= 5 ? '#EF4444' : (timeLeft <= 15 ? '#F59E0B' : '#4ADE80');

    return (
        <View style={styles.timerContainer}>
            <Svg width={radius * 2 + strokeWidth} height={radius * 2 + strokeWidth}>
                <Circle stroke="rgba(255, 255, 255, 0.2)" fill="none" cx={radius + strokeWidth/2} cy={radius + strokeWidth/2} r={radius} strokeWidth={strokeWidth} />
                <Circle stroke={color} fill="none" cx={radius + strokeWidth/2} cy={radius + strokeWidth/2} r={radius} strokeWidth={strokeWidth} strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} strokeLinecap="round" transform={`rotate(-90, ${radius + strokeWidth/2}, ${radius + strokeWidth/2})`} />
            </Svg>
            <Text style={[styles.timer, { color: color }]}>{timeLeft}s</Text>
        </View>
    );
};


export default function GameScreen({ navigation, route }) {
    const { teams: initialTeams, targetScore, forcedTeamIndex } = route.params;
    const [teams, setTeams] = useState(initialTeams);
    const [currentTeamIndex, setCurrentTeamIndex] = useState(forcedTeamIndex !== undefined ? forcedTeamIndex : 0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isGameActive, setIsGameActive] = useState(false);
    const [currentCard, setCurrentCard] = useState(null);
    const [usedCardIds, setUsedCardIds] = useState([]);
    
    // --- STATE VOOR DE NIEUWE POP-UPS ---
    const [showLeaveModal, setShowLeaveModal] = useState(false);
    const [showTimesUpModal, setShowTimesUpModal] = useState(false);

    useEffect(() => {
        let timer;
        if (isGameActive && timeLeft > 0) {
            timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        } else if (timeLeft === 0 && isGameActive) {
            endRound();
        }
        return () => clearTimeout(timer);
    }, [isGameActive, timeLeft]);

    useEffect(() => {
        if (route.params?.teams) { setTeams(route.params.teams); }
        if (route.params?.forcedTeamIndex !== undefined) {
            setCurrentTeamIndex(route.params.forcedTeamIndex);
            setIsGameActive(false);
            setTimeLeft(30);
            setCurrentCard(null);
        }
    }, [route.params]);

    const startRound = () => {
        setTimeLeft(30);
        setIsGameActive(true);
        getRandomCard();
    };

    // --- ENDROUND GEBRUIKT NU DE CUSTOM POP-UP ---
    const endRound = () => {
        setIsGameActive(false);
        setShowTimesUpModal(true); // Toon de "Tijd is op!" pop-up
    };

    const getRandomCard = () => {
        let availableCards = allCards.filter(card => !usedCardIds.includes(card.id));
        if (availableCards.length === 0) {
            setUsedCardIds([]);
            availableCards = allCards;
        }
        const randomCard = availableCards[Math.floor(Math.random() * availableCards.length)];
        setCurrentCard({ ...randomCard, words: randomCard.words.map(w => ({ text: w, guessed: false })) });
        setUsedCardIds(prev => [...prev, randomCard.id]);
    };

    const handleWordPress = (wordIndex) => {
        if (!isGameActive) return;
        const updatedWords = [...currentCard.words];
        const isGuessed = updatedWords[wordIndex].guessed;
        const scoreChange = isGuessed ? -1 : 1;
        updatedWords[wordIndex].guessed = !isGuessed;
        setCurrentCard({ ...currentCard, words: updatedWords });

        const newTeams = teams.map((team, i) => i === currentTeamIndex ? { ...team, score: team.score + scoreChange } : team);
        setTeams(newTeams);

        if (newTeams[currentTeamIndex].score >= targetScore) {
            setIsGameActive(false);
            // Je kunt hier ook een custom pop-up voor maken!
            navigation.navigate('Score', { teams: newTeams, winner: newTeams[currentTeamIndex], targetScore });
        }
    };

    // --- NEXTTEAM GAAT NU DIRECT NAAR DE TRANSITIE ---
    const nextTeam = () => {
        navigation.navigate('RoundTransition', {
            teams,
            targetScore,
            bonusPoints: 0, // Geen bonuspunten meer
            previousTeamIndex: currentTeamIndex
        });
    };

    return (
        <LinearGradient colors={['#4A148C', '#6A1B9A']} style={styles.container}>
         {/* --- "SPEL VERLATEN" POP-UP --- */}
           <GameModal
             isVisible={showLeaveModal}
             title="Spel Verlaten?"
             message="De huidige voortgang gaat verloren."
             buttons={[
               { text: 'Nee', onPress: () => setShowLeaveModal(false), style: 'cancel' },
               // --- DEZE REGEL IS AANGEPAST ---
               { text: 'Ja', onPress: () => {
                  setShowLeaveModal(false); // 1. Sluit eerst de pop-up
                  navigation.navigate('Home'); // 2. Navigeer daarna pas weg
              }, style: 'confirm' },
          ]}
        />
            
            {/* --- "TIJD IS OP" POP-UP --- */}
            <GameModal
                isVisible={showTimesUpModal}
                title="Tijd is op!"
                message={`${teams[currentTeamIndex].name} is klaar. Tijd voor het volgende team!`}
                buttons={[
                    { text: 'Volgende', onPress: () => {
                        setShowTimesUpModal(false);
                        nextTeam();
                    }, style: 'confirm' },
                ]}
            />

            {/* --- BACK KNOP TOONT NU DE POP-UP --- */}
            <TouchableOpacity style={styles.backButton} onPress={() => setShowLeaveModal(true)}>
                <Ionicons name="arrow-back" size={28} color="white" />
            </TouchableOpacity>

            <View style={styles.gameHeader}>
                <Text style={styles.currentTeam}>{teams[currentTeamIndex].name}</Text>
                <AnimatedTimer timeLeft={timeLeft} />
            </View>

            <View style={styles.cardContainer}>
                {!isGameActive && !currentCard ? (
                    <TouchableOpacity style={styles.startGameButton} onPress={startRound}>
                        <Text style={styles.startGameButtonText}>Start Ronde</Text>
                    </TouchableOpacity>
                ) : currentCard ? (
                    <ScrollView contentContainerStyle={styles.card}>
                        {currentCard.words.map((word, index) => (
                            <TouchableOpacity key={index} onPress={() => handleWordPress(index)} style={styles.wordButtonTouchable}>
                                <LinearGradient colors={word.guessed ? ['#61E496', '#4ADE80'] : ['#8A3DBF', '#6A1B9A']} style={styles.wordWrapper}>
                                    <Text style={[styles.word, word.guessed && styles.guessedWord]}>{word.text}</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                ) : null}
            </View>

            {!isGameActive && (timeLeft === 0 || currentCard) && (
                <View style={styles.bottomControls}>
                    <TouchableOpacity style={styles.nextTeamButton} onPress={nextTeam}>
                        <Text style={styles.nextTeamText}>Volgende Team</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.endGameButton} onPress={() => navigation.navigate('Score', { teams, targetScore })}>
                        <Text style={styles.endGameText}>Spel Beëindigen</Text>
                    </TouchableOpacity>
                </View>
            )}
        </LinearGradient>
    );
}

// De styles blijven hetzelfde als in de vorige versie
const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 50 },
    backButton: { marginBottom: 20, padding: 5, alignSelf: 'flex-start', marginLeft: 20, zIndex: 10 },
    gameHeader: { alignItems: 'center', marginBottom: 15, paddingHorizontal: 20 },
    currentTeam: { fontSize: 24, color: 'white', fontWeight: 'bold', marginBottom: 15 },
    timerContainer: { width: 110, height: 110, justifyContent: 'center', alignItems: 'center', position: 'relative' },
    timer: { position: 'absolute', fontSize: 28, fontWeight: 'bold' },
    cardContainer: { flex: 1, justifyContent: 'center', width: '100%' },
    startGameButton: { backgroundColor: '#4ADE80', paddingHorizontal: 40, paddingVertical: 20, borderRadius: 15, alignSelf: 'center' },
    startGameButtonText: { color: '#000', fontSize: 20, fontWeight: 'bold' },
    card: { width: '100%', alignItems: 'center', paddingBottom: 20 },
    wordButtonTouchable: { width: '90%', marginVertical: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.35, shadowRadius: 6, elevation: 8, borderRadius: 18 },
    wordWrapper: { width: '100%', paddingVertical: 25, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
    word: { fontSize: 24, fontWeight: 'bold', color: 'white', textAlign: 'center' },
    guessedWord: { color: '#1E4032' },
    bottomControls: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 20, marginTop: 20, paddingBottom: 20 },
    nextTeamButton: { backgroundColor: '#4ADE80', padding: 15, borderRadius: 10, flex: 0.48, alignItems: 'center', justifyContent: 'center' },
    nextTeamText: { color: '#000', fontWeight: 'bold', fontSize: 16 },
    endGameButton: { backgroundColor: 'rgba(255, 255, 255, 0.2)', padding: 15, borderRadius: 10, flex: 0.48, alignItems: 'center', justifyContent: 'center' },
    endGameText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
});
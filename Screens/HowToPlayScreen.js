import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from "@expo/vector-icons";

export default function HowToPlayScreen({ navigation }) {
  return (
    <LinearGradient
      colors={['#4A148C', '#6A1B9A']}
      style={styles.container}
    >
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={28} color="white" />
      </TouchableOpacity>
      
      <Text style={styles.title}>Hoe werkt het?</Text>
      
      <View style={styles.content}>
        <Text style={styles.text}>
          1. Verdeel in teams van 2-6 spelers
        </Text>
        <Text style={styles.text}>
          2. Een speler beschrijft de woorden op de kaart
        </Text>
        <Text style={styles.text}>
          3. Je hebt 30 seconden de tijd
        </Text>
        <Text style={styles.text}>
          4. Het team met de meeste punten wint!
        </Text>
      </View>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Begrepen!</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  backButton: {
    marginBottom: 20,
    padding: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    marginBottom: 40,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    color: "white",
    marginVertical: 10,
    paddingHorizontal: 20,
  },
  button: {
    width: "70%",
    height: 60,
    backgroundColor: "#4ADE80",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 50,
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
    fontSize: 18,
  },
});
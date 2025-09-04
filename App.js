import React from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Importeer alle schermen
import HomeScreen from './Screens/HomeScreen';
import HowToPlayScreen from './Screens/HowToPlayScreen';
import GameSettingsScreen from './Screens/GameSettingsScreen';
import PlayerEntryScreen from './Screens/PlayerEntryScreen'; // Nieuw
import TeamAssignmentScreen from './Screens/TeamAssignmentScreen'; // Nieuw
import GameScreen from './Screens/GameScreen';
import ScoreScreen from './Screens/ScoreScreen';
import RoundTransitionScreen from './Screens/RoundTransitionScreen'; 

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          headerShown: false, 
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="HowToPlay" component={HowToPlayScreen} />
        <Stack.Screen name="GameSettings" component={GameSettingsScreen} />
        <Stack.Screen name="PlayerEntry" component={PlayerEntryScreen} />
        <Stack.Screen name="TeamAssignment" component={TeamAssignmentScreen} />
        <Stack.Screen name="Game" component={GameScreen} />
        <Stack.Screen name="RoundTransition" component={RoundTransitionScreen} />
        <Stack.Screen name="Score" component={ScoreScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
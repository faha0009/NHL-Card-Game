import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import HomeScreen from '../../src/screens/HomeScreen';
import GameScreen from '../../src/screens/GameScreen';

type GameMode = 'goals' | 'points' | 'wins';

export default function Index() {
  const [gameMode, setGameMode] = useState<GameMode | null>(null);

  const handleStartGame = (mode: GameMode) => {
    setGameMode(mode);
  };

  const handleExitGame = () => {
    setGameMode(null);
  };

  return (
    <ThemedView style={styles.container}>
      {!gameMode ? (
        <HomeScreen onStartGame={handleStartGame} />
      ) : (
        <GameScreen mode={gameMode} onExit={handleExitGame} />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
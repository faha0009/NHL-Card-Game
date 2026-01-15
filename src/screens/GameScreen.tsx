import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Animated, Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getPlayersForMode, Player } from '../services/nhlApi';

type GameMode = 'goals' | 'points' | 'wins';

interface GameScreenProps {
  mode: GameMode;
  onExit: () => void;
}

export default function GameScreen({ mode, onExit }: GameScreenProps) {
  const confettiRef = React.useRef<any>(null);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));
  const insets = useSafeAreaInsets();
  const [winningPlayer, setWinningPlayer] = useState<number | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [player1Card, setPlayer1Card] = useState<Player | null>(null);
  const [player2Card, setPlayer2Card] = useState<Player | null>(null);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [roundResult, setRoundResult] = useState<string>('');
  const [teamsRevealed, setTeamsRevealed] = useState(false);
  const [cardsRevealed, setCardsRevealed] = useState(false);
  const [player1HasSwapped, setPlayer1HasSwapped] = useState(false);
  const [player2HasSwapped, setPlayer2HasSwapped] = useState(false);

  useEffect(() => {
    loadPlayers();
  }, [mode]);

  const loadPlayers = async () => {
    setLoading(true);
    const fetchedPlayers = await getPlayersForMode(mode);
    setPlayers(fetchedPlayers);
    drawCards(fetchedPlayers);
    setLoading(false);
  };

  const drawCards = (playerPool: Player[]) => {
    if (playerPool.length < 2) return;
    
    const shuffled = [...playerPool].sort(() => Math.random() - 0.5);
    setPlayer1Card(shuffled[0]);
    setPlayer2Card(shuffled[1]);
    setTeamsRevealed(false);
    setCardsRevealed(false);
    setRoundResult('');
    setPlayer1HasSwapped(false);
    setPlayer2HasSwapped(false);
    setWinningPlayer(null);
    fadeAnim.setValue(0);
    scaleAnim.setValue(1);
  };

  const handleRevealTeams = () => {
    setTeamsRevealed(true);
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const handleSwapCard = (playerNumber: 1 | 2) => {
    if (!players.length) return;
    
    const availablePlayers = players.filter(p => 
      p.id !== player1Card?.id && p.id !== player2Card?.id
    );
    
    if (availablePlayers.length === 0) return;
    
    const randomIndex = Math.floor(Math.random() * availablePlayers.length);
    const newCard = availablePlayers[randomIndex];
    
    if (playerNumber === 1) {
      setPlayer1Card(newCard);
      setPlayer1HasSwapped(true);
    } else {
      setPlayer2Card(newCard);
      setPlayer2HasSwapped(true);
    }
  };

  const handleFlip = () => {
  if (!player1Card || !player2Card || cardsRevealed) return;
  
  setCardsRevealed(true);
  fadeAnim.setValue(0);
  
  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 600,
    useNativeDriver: true,
  }).start();
  
  const stat1 = getStat(player1Card);
  const stat2 = getStat(player2Card);
  
  if (stat1 > stat2) {
    setPlayer1Score(player1Score + 1);
    setRoundResult('Player 1 Wins!');
    setWinningPlayer(1);
    setTimeout(() => {
      animateWinningCard();
      confettiRef.current?.start();
    }, 400);
  } else if (stat2 > stat1) {
    setPlayer2Score(player2Score + 1);
    setRoundResult('Player 2 Wins!');
    setWinningPlayer(2);
    setTimeout(() => {
      animateWinningCard();
      confettiRef.current?.start();
    }, 400);
  } else {
    setRoundResult('Tie!');
    setWinningPlayer(null);
  }
};

  const animateWinningCard = () => {
    scaleAnim.setValue(1);
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const getStat = (player: Player): number => {
    if (mode === 'goals') return player.goals || 0;
    if (mode === 'points') return player.points || 0;
    if (mode === 'wins') return player.wins || 0;
    return 0;
  };

  const getStatLabel = (): string => {
    if (mode === 'goals') return 'Goals';
    if (mode === 'points') return 'Points';
    return 'Wins';
  };

  const handleNextRound = () => {
    drawCards(players);
  };

  if (loading) {
  return (
    <ThemedView style={styles.loadingContainer}>
      <ActivityIndicator size="large" />
      <ThemedText style={styles.loadingText}>Loading players...</ThemedText>
    </ThemedView>
  );
}

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top + 10 }]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onExit} style={styles.exitButton}>
          <ThemedText style={styles.exitText}>← Exit</ThemedText>
        </TouchableOpacity>
        <ThemedText style={styles.modeText}>{mode.toUpperCase()} MODE</ThemedText>
      </View>

      {/* Score */}
      <View style={styles.scoreContainer}>
        <ThemedText style={styles.score}>Player 1: {player1Score}</ThemedText>
        <ThemedText style={styles.score}>Player 2: {player2Score}</ThemedText>
      </View>

      {/* Cards */}
      <View style={styles.cardsContainer}>
        {/* Player 1 Card */}
        {player1Card && (
          <Animated.View style={[
            styles.card,
            cardsRevealed && winningPlayer === 1 && styles.winningCard,
            {
              opacity: (teamsRevealed || cardsRevealed) ? fadeAnim : 1,
              transform: [{ 
                scale: cardsRevealed && winningPlayer === 1 ? scaleAnim : 1 
              }]
            }
          ]}>
            <ThemedText style={styles.playerLabel}>Player 1</ThemedText>
            
            {/* Fully revealed */}
            {cardsRevealed && (
              <>
                <Image source={{ uri: player1Card.headshot }} style={styles.headshot} />
                <ThemedText style={styles.playerName}>
                  {player1Card.firstName} {player1Card.lastName}
                </ThemedText>
                <ThemedText style={styles.teamName}>#{player1Card.sweaterNumber} - {player1Card.teamAbbrev}</ThemedText>
                <ThemedText style={styles.stat}>
                  {getStatLabel()}: {getStat(player1Card)}
                </ThemedText>
              </>
            )}
            
            {/* Team revealed */}
            {teamsRevealed && !cardsRevealed && (
              <>
                <View style={styles.teamLogoContainer}>
                  <View style={styles.teamCircle}>
                    <ThemedText style={styles.teamAbbrevLarge}>{player1Card.teamAbbrev}</ThemedText>
                  </View>
                </View>
                {!player1HasSwapped && (
                  <TouchableOpacity 
                    style={styles.swapButton}
                    onPress={() => handleSwapCard(1)}
                  >
                    <ThemedText style={styles.swapButtonText}>🔄 SWAP</ThemedText>
                  </TouchableOpacity>
                )}
                {player1HasSwapped && (
                  <ThemedText style={styles.swappedText}>✓ Swapped</ThemedText>
                )}
              </>
            )}
            
            {/* Face down */}
            {!teamsRevealed && (
              <View style={styles.cardBack}>
                <ThemedText style={styles.cardBackText}>🏒</ThemedText>
              </View>
            )}
          </Animated.View>
        )}

        {/* Player 2 Card */}
        {player2Card && (
          <Animated.View style={[
            styles.card,
            cardsRevealed && winningPlayer === 2 && styles.winningCard,
            {
              opacity: (teamsRevealed || cardsRevealed) ? fadeAnim : 1,
              transform: [{ 
                scale: cardsRevealed && winningPlayer === 2 ? scaleAnim : 1 
              }]
            }
          ]}>
            <ThemedText style={styles.playerLabel}>Player 2</ThemedText>
            
            {/* Fully revealed */}
            {cardsRevealed && (
              <>
                <Image source={{ uri: player2Card.headshot }} style={styles.headshot} />
                <ThemedText style={styles.playerName}>
                  {player2Card.firstName} {player2Card.lastName}
                </ThemedText>
                <ThemedText style={styles.teamName}>#{player2Card.sweaterNumber} - {player2Card.teamAbbrev}</ThemedText>
                <ThemedText style={styles.stat}>
                  {getStatLabel()}: {getStat(player2Card)}
                </ThemedText>
              </>
            )}
            
            {/* Team revealed */}
            {teamsRevealed && !cardsRevealed && (
              <>
                <View style={styles.teamLogoContainer}>
                  <View style={styles.teamCircle}>
                    <ThemedText style={styles.teamAbbrevLarge}>{player2Card.teamAbbrev}</ThemedText>
                  </View>
                </View>
                {!player2HasSwapped && (
                  <TouchableOpacity 
                    style={styles.swapButton}
                    onPress={() => handleSwapCard(2)}
                  >
                    <ThemedText style={styles.swapButtonText}>🔄 SWAP</ThemedText>
                  </TouchableOpacity>
                )}
                {player2HasSwapped && (
                  <ThemedText style={styles.swappedText}>✓ Swapped</ThemedText>
                )}
              </>
            )}
            
            {/* Face down */}
            {!teamsRevealed && (
              <View style={styles.cardBack}>
                <ThemedText style={styles.cardBackText}>🏒</ThemedText>
              </View>
            )}
          </Animated.View>
        )}
      </View>

      {/* Result */}
      {roundResult && (
        <Animated.View style={{ opacity: fadeAnim }}>
          <ThemedText style={styles.result}>{roundResult}</ThemedText>
        </Animated.View>
      )}

      {/* Action Buttons */}
      {!teamsRevealed ? (
        <TouchableOpacity style={styles.revealButton} onPress={handleRevealTeams}>
          <ThemedText style={styles.revealButtonText}>REVEAL TEAMS</ThemedText>
        </TouchableOpacity>
      ) : !cardsRevealed ? (
        <TouchableOpacity style={styles.flipButton} onPress={handleFlip}>
          <ThemedText style={styles.flipButtonText}>FLIP CARDS</ThemedText>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.nextButton} onPress={handleNextRound}>
          <ThemedText style={styles.nextButtonText}>NEXT ROUND</ThemedText>
        </TouchableOpacity>
      )}
    {/* Confetti */}
      <ConfettiCannon
        ref={confettiRef}
        count={150}
        origin={{x: -10, y: 0}}
        autoStart={false}
        fadeOut={true}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  exitButton: {
    marginRight: 20,
  },
  exitText: {
    fontSize: 18,
    color: '#007AFF',
  },
  modeText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  score: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  card: {
    width: '45%',
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    minHeight: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  playerLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  teamLogoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  teamAbbrevLarge: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headshot: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  playerName: {
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 5,
  },
  teamName: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 5,
  },
  stat: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  cardBack: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  cardBackText: {
    fontSize: 60,
    lineHeight: 70,
  },
  swapButton: {
    backgroundColor: '#FFD93D',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  swapButtonText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  swappedText: {
    fontSize: 14,
    color: '#4ECDC4',
    fontWeight: 'bold',
  },
  result: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#4ECDC4',
  },
  revealButton: {
    backgroundColor: '#FFD93D',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  revealButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  flipButton: {
    backgroundColor: '#FF6B6B',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  flipButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  nextButton: {
    backgroundColor: '#4ECDC4',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
  },
  nextButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  winningCard: {
    borderWidth: 4,
    borderColor: '#4ECDC4',
    backgroundColor: '#f0fff0',
    shadowColor: '#4ECDC4',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
});
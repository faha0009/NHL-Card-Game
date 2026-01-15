import React from 'react';
import { StyleSheet, View, TouchableOpacity, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type GameMode = 'goals' | 'points' | 'wins';

interface HomeScreenProps {
  onStartGame: (mode: GameMode) => void;
}

export default function HomeScreen({ onStartGame }: HomeScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <ThemedView style={styles.container}>
      <ScrollView 
        contentContainerStyle={[
          styles.scrollContent, 
          { paddingTop: insets.top + 80 }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <ThemedText style={styles.titleEmoji}>🏒</ThemedText>
          <ThemedText style={styles.title} numberOfLines={1}>Faceoff</ThemedText>
          <ThemedText style={styles.subtitle}>Choose Your Battle Mode</ThemedText>
        </View>

        {/* Buttons */}
        <View style={styles.buttonsContainer}>
          {/* GOALS Button */}
          <TouchableOpacity 
            style={[styles.button, styles.goalsButton]}
            onPress={() => onStartGame('goals')}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.buttonText}>GOALS</ThemedText>
            <ThemedText style={styles.buttonSubtext}>Skaters Only</ThemedText>
          </TouchableOpacity>

          {/* POINTS Button */}
          <TouchableOpacity 
            style={[styles.button, styles.pointsButton]}
            onPress={() => onStartGame('points')}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.buttonText}>POINTS</ThemedText>
            <ThemedText style={styles.buttonSubtext}>Skaters Only</ThemedText>
          </TouchableOpacity>

          {/* WINS Button */}
          <TouchableOpacity 
            style={[styles.button, styles.winsButton]}
            onPress={() => onStartGame('wins')}
            activeOpacity={0.7}
          >
            <ThemedText style={styles.buttonText}>WINS</ThemedText>
            <ThemedText style={styles.buttonSubtext}>Goalies Only</ThemedText>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 50,
    paddingTop: 10,
  },
  titleEmoji: {
    fontSize: 50,
    marginBottom: 12,
    lineHeight: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 12,
    lineHeight: 44,
    includeFontPadding: false,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.6,
    lineHeight: 20,
  },
  buttonsContainer: {
    gap: 16,
  },
  button: {
    paddingVertical: 28,
    paddingHorizontal: 24,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalsButton: {
    backgroundColor: '#FF6B6B',
  },
  pointsButton: {
    backgroundColor: '#4ECDC4',
  },
  winsButton: {
    backgroundColor: '#FFD93D',
  },
  buttonText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
    lineHeight: 34,
  },
  buttonSubtext: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 18,
  },
});
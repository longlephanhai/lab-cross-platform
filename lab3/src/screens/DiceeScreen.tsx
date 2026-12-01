import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DiceButton } from '../components/DiceButton';
import { DiceValue, rollDie } from '../constants/diceImages';


export function DiceeScreen() {
  const [leftDiceNumber, setLeftDiceNumber] = useState<DiceValue>(1);
  const [rightDiceNumber, setRightDiceNumber] = useState<DiceValue>(1);

  const changeDiceFace = () => {
    setLeftDiceNumber(rollDie());
    setRightDiceNumber(rollDie());
  };

  const total = leftDiceNumber + rightDiceNumber;

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.headerSafeArea}>
        <View style={styles.appBar}>
          <Text style={styles.appBarTitle}>Dicee</Text>
        </View>
      </SafeAreaView>

      <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.body}>
        <View style={styles.diceRow}>
          <DiceButton
            value={leftDiceNumber}
            label="Xúc xắc trái"
            onPress={changeDiceFace}
          />
          <DiceButton
            value={rightDiceNumber}
            label="Xúc xắc phải"
            onPress={changeDiceFace}
          />
        </View>

        <Text style={styles.totalText}>Tổng điểm: {total}</Text>

        <Pressable
          onPress={changeDiceFace}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.rollButton,
            pressed && styles.rollButtonPressed,
          ]}
        >
          <Text style={styles.rollButtonText}>Tung Xúc Xắc</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#E53935',
  },
  headerSafeArea: {
    backgroundColor: '#C62828',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
  appBar: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  appBarTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1,
  },
  body: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  diceRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  totalText: {
    marginTop: 28,
    color: '#FFEBEE',
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  rollButton: {
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  rollButtonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.97 }],
  },
  rollButtonText: {
    color: '#C62828',
    fontSize: 16,
    fontWeight: '700',
  },
});


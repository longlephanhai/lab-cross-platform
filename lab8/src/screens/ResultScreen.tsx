import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';
import { BottomButton } from '../components/BottomButton';
import { ReusableCard } from '../components/ReusableCard';
import { COLORS } from '../constants/theme';
import type { RootStackParamList } from '../types/navigation';

type ResultScreenProps = NativeStackScreenProps<RootStackParamList, 'Result'>;


export function ResultScreen({ route, navigation }: ResultScreenProps) {
  const { bmiResult } = route.params;

  return (
    <View style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Your Result</Text>
      </View>

      <View style={styles.cardWrapper}>
        <ReusableCard color={COLORS.activeCard} style={styles.resultCard}>
          <Text style={[styles.resultText, { color: bmiResult.resultColor }]}>
            {bmiResult.resultText}
          </Text>

          <Text style={styles.bmiNumber}>{bmiResult.bmiText}</Text>

          <View style={styles.referenceBox}>
            <Text style={styles.referenceLabel}>Normal BMI range:</Text>
            <Text style={styles.referenceValue}>18.5 - 24.9 kg/m²</Text>
          </View>

          <Text style={styles.interpretation}>{bmiResult.interpretation}</Text>
        </ReusableCard>
      </View>

      <BottomButton title="RE-CALCULATE" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  headerContainer: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 6,
  },
  title: {
    color: COLORS.white,
    fontSize: 38,
    fontWeight: '800',
  },
  cardWrapper: {
    flex: 1,
    paddingHorizontal: 10,
    paddingBottom: 8,
  },
  resultCard: {
    justifyContent: 'space-evenly',
    paddingHorizontal: 22,
  },
  resultText: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  bmiNumber: {
    color: COLORS.white,
    fontSize: 84,
    fontWeight: '800',
  },
  referenceBox: {
    alignItems: 'center',
    gap: 4,
  },
  referenceLabel: {
    color: COLORS.label,
    fontSize: 16,
    fontWeight: '600',
  },
  referenceValue: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: '700',
  },
  interpretation: {
    color: COLORS.white,
    fontSize: 18,
    textAlign: 'center',
    lineHeight: 27,
  },
});


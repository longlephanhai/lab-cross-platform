import Slider from '@react-native-community/slider';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BottomButton } from '../components/BottomButton';
import { CounterCard } from '../components/CounterCard';
import { IconContent } from '../components/IconContent';
import { ReusableCard } from '../components/ReusableCard';
import { COLORS, LIMITS } from '../constants/theme';
import type { RootStackParamList } from '../types/navigation';
import { CalculatorBrain, Gender } from '../utils/CalculatorBrain';

type InputScreenProps = NativeStackScreenProps<RootStackParamList, 'Input'>;


export function InputScreen({ navigation }: InputScreenProps) {
  const [selectedGender, setSelectedGender] = useState<Gender>('male');
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(60);
  const [age, setAge] = useState<number>(22);

  const handleCalculate = () => {
    const brain = new CalculatorBrain(height, weight);
    navigation.navigate('Result', { bmiResult: brain.evaluate() });
  };

  return (
    <View style={styles.screen}>
      <View style={styles.body}>
        <View style={styles.row}>
          <ReusableCard
            color={
              selectedGender === 'male'
                ? COLORS.activeCard
                : COLORS.inactiveCard
            }
            onPress={() => setSelectedGender('male')}
            accessibilityLabel="Chọn giới tính Nam"
          >
            <IconContent
              iconName="male"
              label="MALE"
              active={selectedGender === 'male'}
            />
          </ReusableCard>

          <ReusableCard
            color={
              selectedGender === 'female'
                ? COLORS.activeCard
                : COLORS.inactiveCard
            }
            onPress={() => setSelectedGender('female')}
            accessibilityLabel="Chọn giới tính Nữ"
          >
            <IconContent
              iconName="female"
              label="FEMALE"
              active={selectedGender === 'female'}
            />
          </ReusableCard>
        </View>

        <View style={styles.row}>
          <ReusableCard color={COLORS.activeCard}>
            <Text style={styles.cardLabel}>HEIGHT</Text>
            <View style={styles.heightValueRow}>
              <Text style={styles.heightNumber}>{height}</Text>
              <Text style={styles.heightUnit}>cm</Text>
            </View>
            <Slider
              style={styles.slider}
              value={height}
              minimumValue={LIMITS.minHeight}
              maximumValue={LIMITS.maxHeight}
              step={1}
              minimumTrackTintColor={COLORS.accent}
              maximumTrackTintColor={COLORS.sliderInactive}
              thumbTintColor={COLORS.accent}
              onValueChange={setHeight}
            />
          </ReusableCard>
        </View>

        <View style={styles.row}>
          <CounterCard
            label="WEIGHT"
            value={weight}
            unit="kg"
            min={LIMITS.minWeight}
            max={LIMITS.maxWeight}
            onDecrement={() =>
              setWeight((prev) => Math.max(LIMITS.minWeight, prev - 1))
            }
            onIncrement={() =>
              setWeight((prev) => Math.min(LIMITS.maxWeight, prev + 1))
            }
          />

          <CounterCard
            label="AGE"
            value={age}
            min={LIMITS.minAge}
            max={LIMITS.maxAge}
            onDecrement={() =>
              setAge((prev) => Math.max(LIMITS.minAge, prev - 1))
            }
            onIncrement={() =>
              setAge((prev) => Math.min(LIMITS.maxAge, prev + 1))
            }
          />
        </View>
      </View>

      <BottomButton title="CALCULATE" onPress={handleCalculate} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  body: {
    flex: 1,
    paddingHorizontal: 8,
    paddingTop: 6,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  cardLabel: {
    color: COLORS.label,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
  heightValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: 4,
    gap: 4,
  },
  heightNumber: {
    color: COLORS.white,
    fontSize: 48,
    fontWeight: '800',
  },
  heightUnit: {
    color: COLORS.label,
    fontSize: 16,
    fontWeight: '600',
  },
  slider: {
    width: '92%',
    height: 40,
    marginTop: 6,
  },
});


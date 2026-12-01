import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';
import { ReusableCard } from './ReusableCard';
import { RoundIconButton } from './RoundIconButton';

interface CounterCardProps {
  label: string;
  value: number;
  unit?: string;
  min: number;
  max: number;
  onDecrement: () => void;
  onIncrement: () => void;
}


export function CounterCard({
  label,
  value,
  unit,
  min,
  max,
  onDecrement,
  onIncrement,
}: CounterCardProps) {
  return (
    <ReusableCard color={COLORS.activeCard}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueRow}>
        <Text style={styles.value}>{value}</Text>
        {unit ? <Text style={styles.unit}>{unit}</Text> : null}
      </View>
      <View style={styles.buttonsRow}>
        <RoundIconButton
          iconName="remove"
          onPress={onDecrement}
          disabled={value <= min}
          accessibilityLabel={`Giảm ${label}`}
        />
        <RoundIconButton
          iconName="add"
          onPress={onIncrement}
          disabled={value >= max}
          accessibilityLabel={`Tăng ${label}`}
        />
      </View>
    </ReusableCard>
  );
}

const styles = StyleSheet.create({
  label: {
    color: COLORS.label,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginVertical: 4,
    gap: 4,
  },
  value: {
    color: COLORS.white,
    fontSize: 44,
    fontWeight: '800',
  },
  unit: {
    color: COLORS.label,
    fontSize: 15,
    fontWeight: '600',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 4,
  },
});


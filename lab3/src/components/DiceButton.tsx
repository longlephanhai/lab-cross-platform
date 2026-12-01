import { Image, Pressable, StyleSheet } from 'react-native';
import { DICE_IMAGES, DiceValue } from '../constants/diceImages';

interface DiceButtonProps {
  value: DiceValue;
  label: string;
  onPress: () => void;
}


export function DiceButton({ value, label, onPress }: DiceButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}, mặt hiện tại là ${value}`}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed,
      ]}
    >
      <Image
        source={DICE_IMAGES[value]}
        style={styles.image}
        resizeMode="contain"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    aspectRatio: 1,
    maxWidth: 165,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.94 }],
  },
  image: {
    width: '100%',
    height: '100%',
  },
});


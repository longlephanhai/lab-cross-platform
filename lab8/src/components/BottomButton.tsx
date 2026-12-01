import { Pressable, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';

interface BottomButtonProps {
  title: string;
  onPress: () => void;
}


export function BottomButton({ title, onPress }: BottomButtonProps) {
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.button,
        { paddingBottom: Math.max(insets.bottom, 12) },
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '100%',
    backgroundColor: COLORS.accent,
    paddingTop: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
  },
  pressed: {
    opacity: 0.9,
  },
  title: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
});


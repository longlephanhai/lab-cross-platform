import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../constants/theme';

interface IconContentProps {
  iconName: keyof typeof Ionicons.glyphMap;
  label: string;
  active?: boolean;
}


export function IconContent({
  iconName,
  label,
  active = false,
}: IconContentProps) {
  return (
    <View style={styles.container}>
      <Ionicons
        name={iconName}
        size={64}
        color={active ? COLORS.white : COLORS.label}
      />
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  label: {
    color: COLORS.label,
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 1,
  },
  labelActive: {
    color: COLORS.white,
  },
});


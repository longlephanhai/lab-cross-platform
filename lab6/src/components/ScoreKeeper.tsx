import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

interface ScoreKeeperProps {
  results: boolean[];
}


export function ScoreKeeper({ results }: ScoreKeeperProps) {
  return (
    <View style={styles.container}>
      {results.map((isCorrect, index) => (
        <Ionicons
          key={index}
          name={isCorrect ? 'checkmark' : 'close'}
          size={24}
          color={isCorrect ? '#4CAF50' : '#F44336'}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: 32,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },
});


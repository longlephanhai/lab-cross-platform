import { setAudioModeAsync } from 'expo-audio';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { XylophoneKey } from '../components/XylophoneKey';
import { XYLOPHONE_NOTES } from '../constants/xylophoneNotes';


export function XylophoneScreen() {
  useEffect(() => {
    setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: 'mixWithOthers',
    }).catch(() => {});
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.keysColumn}>
        {XYLOPHONE_NOTES.map((note) => (
          <XylophoneKey key={note.id} note={note} />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  keysColumn: {
    flex: 1,
    padding: 8,
    gap: 6,
  },
});


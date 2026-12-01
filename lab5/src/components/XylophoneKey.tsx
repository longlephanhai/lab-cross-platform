import { useAudioPlayer } from 'expo-audio';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { XylophoneNote } from '../constants/xylophoneNotes';

interface XylophoneKeyProps {
  note: XylophoneNote;
}


export function XylophoneKey({ note }: XylophoneKeyProps) {
  const player = useAudioPlayer(note.sound);

  const handlePlayNote = async () => {
    try {
      await player.seekTo(0);
      player.play();
    } catch {
      player.play();
    }
  };

  return (
    <Pressable
      onPressIn={handlePlayNote}
      accessibilityRole="button"
      accessibilityLabel={`Nốt ${note.noteLabel} (${note.solfege})`}
      style={({ pressed }) => [
        styles.keyBar,
        { backgroundColor: note.color },
        pressed && styles.keyBarPressed,
      ]}
    >
      <View style={styles.screwDot} />
      <Text style={[styles.noteText, { color: note.textColor }]}>
        {note.noteLabel} · {note.solfege}
      </Text>
      <View style={styles.screwDot} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  keyBar: {
    flex: 1,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
  },
  keyBarPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.985 }],
  },
  screwDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255, 255, 255, 0.45)',
  },
  noteText: {
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 1,
  },
});


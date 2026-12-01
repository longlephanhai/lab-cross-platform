import { useRef, useState } from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChoiceButton } from '../components/ChoiceButton';
import { ChoiceNumber, StoryBrain } from '../data/StoryBrain';

const BACKGROUND_IMAGE = require('../../assets/images/background.png');


export function DestiniScreen() {
  const storyBrainRef = useRef(new StoryBrain());
  const [, setTick] = useState(0);

  const storyBrain = storyBrainRef.current;

  const handleChoice = (choiceNumber: ChoiceNumber) => {
    storyBrain.nextStory(choiceNumber);
    setTick((t) => t + 1);
  };

  return (
    <View style={styles.background}>
      <Image
        source={BACKGROUND_IMAGE}
        style={[StyleSheet.absoluteFill, styles.backgroundImage]}
        resizeMode="cover"
      />
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerBadge}>
            {storyBrain.buttonShouldBeVisible()
              ? `CHƯƠNG ${storyBrain.getStoryNumber() + 1}`
              : 'KẾT THÚC'}
          </Text>
        </View>

        <ScrollView
          style={styles.storyScroll}
          contentContainerStyle={styles.storyContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.storyText}>{storyBrain.getStory()}</Text>
        </ScrollView>

        <View style={styles.choicesArea}>
          <ChoiceButton
            label={storyBrain.getChoice1()}
            backgroundColor="#E53935"
            onPress={() => handleChoice(1)}
          />

          {storyBrain.buttonShouldBeVisible() ? (
            <ChoiceButton
              label={storyBrain.getChoice2()}
              backgroundColor="#1E88E5"
              onPress={() => handleChoice(2)}
            />
          ) : null}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#0A0E22',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  header: {
    alignItems: 'center',
    paddingTop: 4,
  },
  headerBadge: {
    color: '#CBD5E1',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 2,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 14,
    overflow: 'hidden',
  },
  storyScroll: {
    flex: 1,
  },
  storyContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingVertical: 20,
    paddingHorizontal: 6,
  },
  storyText: {
    color: '#F8FAFC',
    fontSize: 23,
    fontWeight: '500',
    lineHeight: 34,
    textAlign: 'left',
  },
  choicesArea: {
    paddingBottom: 8,
  },
});


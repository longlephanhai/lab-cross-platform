import { useRef, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnswerButton } from '../components/AnswerButton';
import { ScoreKeeper } from '../components/ScoreKeeper';
import { QuizBrain } from '../data/QuizBrain';


export function QuizzlerScreen() {
  const quizBrainRef = useRef(new QuizBrain());
  const [scoreKeeper, setScoreKeeper] = useState<boolean[]>([]);
  const [, setTick] = useState(0);

  const quizBrain = quizBrainRef.current;

  const resetQuiz = () => {
    quizBrain.reset();
    setScoreKeeper([]);
    setTick((t) => t + 1);
  };

  const checkAnswer = (userPickedAnswer: boolean) => {
    if (scoreKeeper.length >= quizBrain.getTotalQuestions()) {
      return;
    }

    const isCorrect = userPickedAnswer === quizBrain.getCorrectAnswer();
    const updatedScores = [...scoreKeeper, isCorrect];
    setScoreKeeper(updatedScores);

    if (quizBrain.isFinished()) {
      const correctCount = updatedScores.filter(Boolean).length;
      const total = quizBrain.getTotalQuestions();

      Alert.alert(
        'Hoàn thành!',
        `Bạn đã hoàn thành bài quiz với kết quả ${correctCount}/${total} câu đúng.`,
        [{ text: 'Làm lại', onPress: resetQuiz }],
        { cancelable: false }
      );
      return;
    }

    quizBrain.nextQuestion();
    setTick((t) => t + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.progressBar}>
        <Text style={styles.progressText}>
          Câu {quizBrain.getCurrentQuestionNumber()} /{' '}
          {quizBrain.getTotalQuestions()}
        </Text>
      </View>

      <View style={styles.questionArea}>
        <Text style={styles.questionText}>{quizBrain.getQuestionText()}</Text>
      </View>

      <View style={styles.controlsArea}>
        <AnswerButton
          label="True"
          backgroundColor="#4CAF50"
          onPress={() => checkAnswer(true)}
        />
        <AnswerButton
          label="False"
          backgroundColor="#F44336"
          onPress={() => checkAnswer(false)}
        />
        <ScoreKeeper results={scoreKeeper} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  progressBar: {
    alignItems: 'center',
    paddingTop: 4,
  },
  progressText: {
    color: '#9E9E9E',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  questionArea: {
    flex: 5,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  questionText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 35,
  },
  controlsArea: {
    paddingBottom: 8,
  },
});

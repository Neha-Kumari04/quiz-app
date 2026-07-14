import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";
import questions from "./questions.json";

const COLORS = {
  primary: "#6C63FF",
  secondary: "#FF6584",
  correct: "#4CAF50",
  incorrect: "#F44336",
  background: "#F5F7FA",
  card: "#FFFFFF",
  text: "#2D3436",
  textLight: "#636E72",
  white: "#FFFFFF",
};

function HomeScreen({ onStart }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.homeContainer}>
        {/* <View style={styles.logoContainer}>
          <Text style={styles.logoEmoji}>🧠</Text>
        </View> */}
        <Text style={styles.homeTitle}>Quiz Master</Text>
        <Text style={styles.homeSubtitle}>
          Test your knowledge with 10 questions
        </Text>
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            {/* <Text style={styles.infoIcon}>📝</Text> */}
            <Text style={styles.infoText}>10 Questions</Text>
          </View>
          <View style={styles.infoRow}>
            {/* <Text style={styles.infoIcon}>⏱️</Text> */}
            <Text style={styles.infoText}>No Time Limit</Text>
          </View>
          <View style={styles.infoRow}>
            {/* <Text style={styles.infoIcon}>🏆</Text> */}
            <Text style={styles.infoText}>Multiple Choice</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.startButton} onPress={onStart}>
          <Text style={styles.startButtonText}>Start Quiz</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

function QuizScreen({ onFinish }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (answer) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
    setShowFeedback(true);
    if (answer === currentQuestion.correctAnswer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      onFinish(score);
    }
  };

  const getOptionStyle = (option) => {
    if (!showFeedback) {
      return selectedAnswer === option
        ? styles.optionSelected
        : styles.optionDefault;
    }
    if (option === currentQuestion.correctAnswer) {
      return styles.optionCorrect;
    }
    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return styles.optionIncorrect;
    }
    return styles.optionDefault;
  };

  const getOptionTextStyle = (option) => {
    if (!showFeedback) {
      return selectedAnswer === option
        ? styles.optionTextSelected
        : styles.optionTextDefault;
    }
    if (option === currentQuestion.correctAnswer) {
      return styles.optionTextCorrect;
    }
    if (option === selectedAnswer && option !== currentQuestion.correctAnswer) {
      return styles.optionTextIncorrect;
    }
    return styles.optionTextDefault;
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.quizContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.questionCount}>
            {currentIndex + 1} / {questions.length}
          </Text>
          <Text style={styles.scoreText}>Score: {score}</Text>
        </View>

        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>

        <View style={styles.questionCard}>
          <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.optionButton, getOptionStyle(option)]}
              onPress={() => handleAnswer(option)}
              activeOpacity={showFeedback ? 1 : 0.7}
            >
              <View style={styles.optionLetter}>
                <Text style={styles.optionLetterText}>
                  {String.fromCharCode(65 + index)}
                </Text>
              </View>
              <Text style={[styles.optionText, getOptionTextStyle(option)]}>
                {option}
              </Text>
              {showFeedback && option === currentQuestion.correctAnswer && (
                <Text style={styles.checkmark}>✓</Text>
              )}
              {showFeedback &&
                option === selectedAnswer &&
                option !== currentQuestion.correctAnswer && (
                  <Text style={styles.crossmark}>✗</Text>
                )}
            </TouchableOpacity>
          ))}
        </View>

        {showFeedback && (
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextButtonText}>
              {currentIndex + 1 < questions.length ? "Next Question" : "See Results"}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
}

function ResultScreen({ score, onRestart }) {
  const total = questions.length;
  const percentage = Math.round((score / total) * 100);

  const getMessage = () => {
    if (percentage === 100) return "Perfect Score! ";
    if (percentage >= 80) return "Excellent! ";
    if (percentage >= 60) return "Good Job! ";
    if (percentage >= 40) return "Not Bad! ";
    return "Keep Trying! ";
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.resultContainer}>
        <View style={styles.resultCard}>
          {/* <Text style={styles.resultEmoji}>
            {percentage >= 80 ? "🏆" : percentage >= 60 ? "⭐" : "📊"}
          </Text> */}
          <Text style={styles.resultTitle}>Quiz Complete!</Text>
          <Text style={styles.resultMessage}>{getMessage()}</Text>

          <View style={styles.scoreCircle}>
            <Text style={styles.scoreNumber}>{score}</Text>
            <Text style={styles.scoreDivider}>/</Text>
            <Text style={styles.scoreTotal}>{total}</Text>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{percentage}%</Text>
              <Text style={styles.statLabel}>Accuracy</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{score}</Text>
              <Text style={styles.statLabel}>Correct</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{total - score}</Text>
              <Text style={styles.statLabel}>Wrong</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.restartButton} onPress={onRestart}>
          <Text style={styles.restartButtonText}>Play Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  const [screen, setScreen] = useState("home");
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = () => setScreen("quiz");
  const handleFinish = (score) => {
    setFinalScore(score);
    setScreen("result");
  };
  const handleRestart = () => {
    setFinalScore(0);
    setScreen("home");
  };

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      {screen === "home" && <HomeScreen onStart={handleStart} />}
      {screen === "quiz" && <QuizScreen onFinish={handleFinish} />}
      {screen === "result" && (
        <ResultScreen score={finalScore} onRestart={handleRestart} />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  // Home Screen
  homeContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    elevation: 8,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  logoEmoji: {
    fontSize: 48,
  },
  homeTitle: {
    fontSize: 36,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 8,
  },
  homeSubtitle: {
    fontSize: 16,
    color: COLORS.textLight,
    marginBottom: 32,
    textAlign: "center",
  },
  infoCard: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  infoIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  infoText: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: "500",
  },
  startButton: {
    width: "100%",
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  startButtonText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "bold",
  },
  // Quiz Screen
  quizContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  questionCount: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  scoreText: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.primary,
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 4,
    marginBottom: 24,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  questionCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  questionText: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.text,
    lineHeight: 28,
  },
  optionsContainer: {
    flex: 1,
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: "transparent",
  },
  optionDefault: {
    borderColor: "transparent",
  },
  optionSelected: {
    borderColor: COLORS.primary,
    backgroundColor: "#F0EFFF",
  },
  optionCorrect: {
    borderColor: COLORS.correct,
    backgroundColor: "#E8F5E9",
  },
  optionIncorrect: {
    borderColor: COLORS.incorrect,
    backgroundColor: "#FFEBEE",
  },
  optionLetter: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  optionLetterText: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.text,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: COLORS.text,
  },
  optionTextDefault: {
    color: COLORS.text,
  },
  optionTextSelected: {
    color: COLORS.primary,
    fontWeight: "600",
  },
  optionTextCorrect: {
    color: COLORS.correct,
    fontWeight: "600",
  },
  optionTextIncorrect: {
    color: COLORS.incorrect,
    fontWeight: "600",
  },
  checkmark: {
    fontSize: 20,
    color: COLORS.correct,
    fontWeight: "bold",
  },
  crossmark: {
    fontSize: 20,
    color: COLORS.incorrect,
    fontWeight: "bold",
  },
  nextButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  nextButtonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: "bold",
  },
  // Result Screen
  resultContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  resultCard: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: 32,
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    marginBottom: 24,
  },
  resultEmoji: {
    fontSize: 64,
    marginBottom: 16,
  },
  resultTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 8,
  },
  resultMessage: {
    fontSize: 18,
    color: COLORS.textLight,
    marginBottom: 24,
  },
  scoreCircle: {
    flexDirection: "row",
    alignItems: "baseline",
    marginBottom: 24,
  },
  scoreNumber: {
    fontSize: 56,
    fontWeight: "bold",
    color: COLORS.primary,
  },
  scoreDivider: {
    fontSize: 32,
    color: COLORS.textLight,
    marginHorizontal: 4,
  },
  scoreTotal: {
    fontSize: 32,
    color: COLORS.textLight,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
    color: COLORS.text,
  },
  statLabel: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#E0E0E0",
  },
  restartButton: {
    width: "100%",
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    elevation: 4,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  restartButtonText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "bold",
  },
});

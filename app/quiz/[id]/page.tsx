"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { getQuizById, type QuizQuestion } from "@/lib/quiz-data";
import { addLeaderboardEntry, getPlayerRank, formatTime as formatLeaderboardTime } from "@/lib/leaderboard";
import { Input } from "@/components/ui/input";
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  ArrowLeft,
  Trophy,
  RotateCcw,
  Home,
  Lightbulb,
  User,
  Medal,
  Share2
} from "lucide-react";

interface QuizState {
  currentQuestion: number;
  answers: (number | null)[];
  showResult: boolean;
  showExplanation: boolean;
  timeRemaining: number;
  isComplete: boolean;
  playerName: string;
  savedToLeaderboard: boolean;
  playerRank: number | null;
  startTime: number;
}

export default function QuizPlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const quiz = getQuizById(resolvedParams.id);

  const [state, setState] = useState<QuizState>({
    currentQuestion: 0,
    answers: [],
    showResult: false,
    showExplanation: false,
    timeRemaining: 0,
    isComplete: false,
    playerName: "",
    savedToLeaderboard: false,
    playerRank: null,
    startTime: Date.now(),
  });

  useEffect(() => {
    if (quiz) {
      // Try to get saved player name from localStorage
      const savedName = typeof window !== 'undefined' ? localStorage.getItem('sanatan_vidya_player_name') || '' : '';
      setState(prev => ({
        ...prev,
        answers: new Array(quiz.questions.length).fill(null),
        timeRemaining: quiz.duration * 60,
        playerName: savedName,
        startTime: Date.now(),
      }));
    }
  }, [quiz]);

  useEffect(() => {
    if (state.isComplete || !quiz) return;

    const timer = setInterval(() => {
      setState(prev => {
        if (prev.timeRemaining <= 1) {
          clearInterval(timer);
          return { ...prev, timeRemaining: 0, isComplete: true, showResult: true };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [state.isComplete, quiz]);

  if (!quiz) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Quiz Not Found</CardTitle>
            <CardDescription>The quiz you are looking for does not exist.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/quiz')} className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Back to Quizzes
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = quiz.questions[state.currentQuestion];
  const progress = ((state.currentQuestion + 1) / quiz.questions.length) * 100;
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswer = (optionIndex: number) => {
    if (state.answers[state.currentQuestion] !== null) return;
    
    const newAnswers = [...state.answers];
    newAnswers[state.currentQuestion] = optionIndex;
    setState(prev => ({ ...prev, answers: newAnswers, showExplanation: true }));
  };

  const handleNext = () => {
    if (state.currentQuestion < quiz.questions.length - 1) {
      setState(prev => ({ 
        ...prev, 
        currentQuestion: prev.currentQuestion + 1,
        showExplanation: false 
      }));
    } else {
      setState(prev => ({ ...prev, isComplete: true, showResult: true }));
    }
  };

  const handlePrevious = () => {
    if (state.currentQuestion > 0) {
      setState(prev => ({ 
        ...prev, 
        currentQuestion: prev.currentQuestion - 1,
        showExplanation: prev.answers[prev.currentQuestion - 1] !== null
      }));
    }
  };

  const calculateScore = () => {
    return state.answers.reduce((score, answer, index) => {
      if (answer === quiz.questions[index].correctAnswer) {
        return score + 1;
      }
      return score;
    }, 0);
  };

  const saveToLeaderboard = () => {
    if (!state.playerName.trim() || state.savedToLeaderboard) return;
    
    const score = calculateScore();
    const percentage = Math.round((score / quiz.questions.length) * 100);
    const timeSpent = Math.round((Date.now() - state.startTime) / 1000);
    
    // Save player name for future use
    localStorage.setItem('sanatan_vidya_player_name', state.playerName.trim());
    
    addLeaderboardEntry({
      playerName: state.playerName.trim(),
      quizId: quiz.id,
      quizTitle: quiz.title,
      score,
      totalQuestions: quiz.questions.length,
      percentage,
      timeSpent,
    });

    const rank = getPlayerRank(state.playerName.trim());
    setState(prev => ({ ...prev, savedToLeaderboard: true, playerRank: rank }));
  };

  const restartQuiz = () => {
    setState(prev => ({
      currentQuestion: 0,
      answers: new Array(quiz.questions.length).fill(null),
      showResult: false,
      showExplanation: false,
      timeRemaining: quiz.duration * 60,
      isComplete: false,
      playerName: prev.playerName,
      savedToLeaderboard: false,
      playerRank: null,
      startTime: Date.now(),
    }));
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return '';
    }
  };

  // Results Screen
  if (state.showResult) {
    const score = calculateScore();
    const percentage = Math.round((score / quiz.questions.length) * 100);
    const timeSpent = Math.round((Date.now() - state.startTime) / 1000);
    
    return (
      <div className="min-h-screen bg-background py-8 md:py-12">
        <div className="container mx-auto px-4 max-w-3xl">
          <Card className="overflow-hidden">
            <div className="bg-gradient-to-r from-primary/20 to-accent/20 p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-background flex items-center justify-center">
                <Trophy className={`w-10 h-10 ${percentage >= 70 ? 'text-yellow-500' : percentage >= 50 ? 'text-gray-400' : 'text-amber-700'}`} />
              </div>
              <h1 className="font-serif text-3xl font-bold mb-2">Quiz Complete!</h1>
              <p className="text-muted-foreground">{quiz.title}</p>
            </div>
            
            <CardContent className="p-6 md:p-8">
              {/* Score Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-3xl font-bold text-primary">{score}</p>
                  <p className="text-sm text-muted-foreground">Correct</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-3xl font-bold text-foreground">{quiz.questions.length - score}</p>
                  <p className="text-sm text-muted-foreground">Incorrect</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-3xl font-bold text-foreground">{percentage}%</p>
                  <p className="text-sm text-muted-foreground">Score</p>
                </div>
                <div className="text-center p-4 bg-muted rounded-lg">
                  <p className="text-3xl font-bold text-foreground">{formatLeaderboardTime(timeSpent)}</p>
                  <p className="text-sm text-muted-foreground">Time</p>
                </div>
              </div>

              {/* Save to Leaderboard Section */}
              <Card className="mb-8 border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  {state.savedToLeaderboard ? (
                    <div className="text-center">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Score Saved!</h3>
                      <p className="text-muted-foreground mb-4">
                        Your score has been added to the leaderboard.
                        {state.playerRank && (
                          <span className="block mt-1">
                            You are currently ranked <strong className="text-primary">#{state.playerRank}</strong> overall!
                          </span>
                        )}
                      </p>
                      <Button variant="outline" onClick={() => router.push('/leaderboard')}>
                        <Medal className="w-4 h-4 mr-2" />
                        View Leaderboard
                      </Button>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <Medal className="w-5 h-5 text-primary" />
                        <h3 className="font-semibold text-lg">Save to Leaderboard</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        Enter your name to save your score and compete with other learners!
                      </p>
                      <div className="flex gap-3">
                        <div className="relative flex-1">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            placeholder="Enter your name"
                            value={state.playerName}
                            onChange={(e) => setState(prev => ({ ...prev, playerName: e.target.value }))}
                            className="pl-9"
                            maxLength={30}
                          />
                        </div>
                        <Button 
                          onClick={saveToLeaderboard}
                          disabled={!state.playerName.trim()}
                        >
                          <Trophy className="w-4 h-4 mr-2" />
                          Save Score
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Review Answers */}
              <div className="space-y-4 mb-8">
                <h3 className="font-semibold text-lg">Review Answers</h3>
                {quiz.questions.map((q, index) => (
                  <div key={q.id} className="p-4 border rounded-lg">
                    <div className="flex items-start gap-3">
                      {state.answers[index] === q.correctAnswer ? (
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-sm mb-2">{index + 1}. {q.question}</p>
                        <p className="text-sm text-muted-foreground">
                          Your answer: <span className={state.answers[index] === q.correctAnswer ? 'text-green-600' : 'text-red-600'}>
                            {state.answers[index] !== null ? q.options[state.answers[index]] : 'Not answered'}
                          </span>
                        </p>
                        {state.answers[index] !== q.correctAnswer && (
                          <p className="text-sm text-green-600">
                            Correct: {q.options[q.correctAnswer]}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={restartQuiz} variant="outline" className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                <Button onClick={() => router.push('/quiz')} variant="outline" className="flex-1">
                  <Home className="w-4 h-4 mr-2" />
                  More Quizzes
                </Button>
                <Button onClick={() => router.push('/leaderboard')} className="flex-1">
                  <Medal className="w-4 h-4 mr-2" />
                  Leaderboard
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Quiz Screen
  return (
    <div className="min-h-screen bg-background py-8 md:py-12">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="font-serif text-2xl font-bold">{quiz.title}</h1>
              <p className="text-sm text-muted-foreground">{quiz.category}</p>
            </div>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${state.timeRemaining < 60 ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200' : 'bg-muted'}`}>
              <Clock className="w-4 h-4" />
              <span className="font-mono font-medium">{formatTime(state.timeRemaining)}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Progress value={progress} className="flex-1" />
            <span className="text-sm text-muted-foreground">
              {state.currentQuestion + 1}/{quiz.questions.length}
            </span>
          </div>
        </div>

        {/* Question Card */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline">Question {state.currentQuestion + 1}</Badge>
              <Badge className={getDifficultyColor(currentQ.difficulty)}>
                {currentQ.difficulty}
              </Badge>
            </div>
            <CardTitle className="text-xl leading-relaxed">{currentQ.question}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {currentQ.options.map((option, index) => {
                const isSelected = state.answers[state.currentQuestion] === index;
                const isCorrect = index === currentQ.correctAnswer;
                const showCorrectness = state.showExplanation && state.answers[state.currentQuestion] !== null;
                
                let optionStyle = 'border-border hover:border-primary hover:bg-primary/5';
                if (showCorrectness) {
                  if (isCorrect) {
                    optionStyle = 'border-green-500 bg-green-50 dark:bg-green-900/20';
                  } else if (isSelected && !isCorrect) {
                    optionStyle = 'border-red-500 bg-red-50 dark:bg-red-900/20';
                  }
                } else if (isSelected) {
                  optionStyle = 'border-primary bg-primary/10';
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={state.answers[state.currentQuestion] !== null}
                    className={`w-full p-4 text-left border-2 rounded-lg transition-all ${optionStyle} disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-full border-2 flex items-center justify-center font-medium text-sm flex-shrink-0">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="flex-1">{option}</span>
                      {showCorrectness && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-green-500" />
                      )}
                      {showCorrectness && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Explanation */}
            {state.showExplanation && (
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <div className="flex items-start gap-2">
                  <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm mb-1">Explanation</p>
                    <p className="text-sm text-muted-foreground">{currentQ.explanation}</p>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={state.currentQuestion === 0}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Previous
          </Button>
          
          <div className="flex gap-1">
            {quiz.questions.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full transition-colors ${
                  index === state.currentQuestion
                    ? 'bg-primary'
                    : state.answers[index] !== null
                    ? state.answers[index] === quiz.questions[index].correctAnswer
                      ? 'bg-green-500'
                      : 'bg-red-500'
                    : 'bg-muted-foreground/30'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={handleNext}
            disabled={state.answers[state.currentQuestion] === null}
          >
            {state.currentQuestion === quiz.questions.length - 1 ? 'Finish' : 'Next'}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, XCircle, HelpCircle, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const sampleQuestions = [
  {
    question: "Who narrated the Mahabharata to King Janamejaya?",
    options: ["Vyasa", "Vaisampayana", "Sanjaya", "Narada"],
    correct: 1,
  },
  {
    question: "How many years did Lord Rama spend in exile?",
    options: ["12 years", "13 years", "14 years", "15 years"],
    correct: 2,
  },
  {
    question: "Which Veda contains the Gayatri Mantra?",
    options: ["Samaveda", "Yajurveda", "Rigveda", "Atharvaveda"],
    correct: 2,
  },
]

export function QuizPreviewSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)

  const question = sampleQuestions[currentQuestion]

  const handleAnswer = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
    setShowResult(true)
    if (index === question.correct) {
      setScore((prev) => prev + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < sampleQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
  }

  const isComplete = currentQuestion === sampleQuestions.length - 1 && showResult

  return (
    <section className="bg-sidebar py-20 text-sidebar-foreground">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge variant="secondary" className="mb-4">
              <HelpCircle className="mr-1 h-3 w-3" />
              Test Your Knowledge
            </Badge>
            <h2 className="font-serif text-3xl font-bold md:text-4xl">
              <span className="text-balance">Interactive Quizzes</span>
            </h2>
            <p className="mt-4 text-pretty text-sidebar-foreground/70">
              Challenge yourself with our comprehensive quizzes covering all aspects of Indian mythology, history, and philosophy. Track your progress and earn achievements as you learn.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {[
                { label: "Quiz Categories", value: "20+" },
                { label: "Total Questions", value: "500+" },
                { label: "Difficulty Levels", value: "3" },
                { label: "Achievements", value: "50+" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-lg bg-sidebar-accent p-4">
                  <div className="font-serif text-2xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-sidebar-foreground/60">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button asChild size="lg">
                <Link href="/quizzes">
                  Explore All Quizzes
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div>
            <Card className="bg-card text-card-foreground">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge>Sample Quiz</Badge>
                  <div className="flex items-center gap-2 text-sm">
                    <Trophy className="h-4 w-4 text-primary" />
                    <span>{score}/{sampleQuestions.length}</span>
                  </div>
                </div>
                <CardTitle className="font-serif text-xl">
                  Quick Knowledge Check
                </CardTitle>
                <CardDescription>
                  Question {currentQuestion + 1} of {sampleQuestions.length}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {!isComplete ? (
                  <>
                    <p className="mb-6 font-medium">{question.question}</p>
                    <div className="space-y-3">
                      {question.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswer(index)}
                          disabled={showResult}
                          className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                            showResult
                              ? index === question.correct
                                ? "border-green-500 bg-green-500/10"
                                : index === selectedAnswer
                                  ? "border-red-500 bg-red-500/10"
                                  : "border-border"
                              : "border-border hover:border-primary/50 hover:bg-primary/5"
                          }`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-medium">
                            {String.fromCharCode(65 + index)}
                          </span>
                          <span className="flex-1">{option}</span>
                          {showResult && index === question.correct && (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          )}
                          {showResult && index === selectedAnswer && index !== question.correct && (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                        </button>
                      ))}
                    </div>
                    {showResult && (
                      <Button className="mt-6 w-full" onClick={nextQuestion}>
                        Next Question
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    )}
                  </>
                ) : (
                  <div className="text-center py-8">
                    <Trophy className="mx-auto h-12 w-12 text-primary" />
                    <h3 className="mt-4 font-serif text-2xl font-bold">Quiz Complete!</h3>
                    <p className="mt-2 text-muted-foreground">
                      You scored {score} out of {sampleQuestions.length}
                    </p>
                    <div className="mt-6 flex gap-3 justify-center">
                      <Button variant="outline" onClick={resetQuiz}>
                        Try Again
                      </Button>
                      <Button asChild>
                        <Link href="/quizzes">More Quizzes</Link>
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

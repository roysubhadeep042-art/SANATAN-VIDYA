"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { quizzes } from "@/lib/quiz-data";
import { getTopPlayers, type PlayerStats } from "@/lib/leaderboard";
import { Clock, BookOpen, Trophy, Filter, ArrowRight, Medal, Crown } from "lucide-react";

const categories = ["All", "Epics", "Scriptures", "Philosophy", "History", "Sages"];

export default function QuizPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [topPlayers, setTopPlayers] = useState<PlayerStats[]>([]);

  useEffect(() => {
    setTopPlayers(getTopPlayers(5));
  }, []);

  const filteredQuizzes = selectedCategory === "All" 
    ? quizzes 
    : quizzes.filter(quiz => quiz.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Trophy className="w-3 h-3 mr-1" />
              Interactive Learning
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Test Your <span className="text-primary">Knowledge</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Challenge yourself with quizzes on Indian mythology, scriptures, philosophy, and history. 
              Track your progress and deepen your understanding of our ancient heritage.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="flex-shrink-0"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredQuizzes.map((quiz) => (
              <Card key={quiz.id} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl mb-3">
                      {quiz.icon}
                    </div>
                    <Badge variant="outline">{quiz.category}</Badge>
                  </div>
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    {quiz.title}
                  </CardTitle>
                  <CardDescription>{quiz.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      <span>{quiz.questions.length} Questions</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{quiz.duration} mins</span>
                    </div>
                  </div>
                  <Link href={`/quiz/${quiz.id}`}>
                    <Button className="w-full group/btn">
                      Start Quiz
                      <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredQuizzes.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No quizzes found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Leaderboard Preview */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Top Players */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-500" />
                    <CardTitle className="font-serif">Top Players</CardTitle>
                  </div>
                  <Link href="/leaderboard">
                    <Button variant="ghost" size="sm">
                      View All
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Leading seekers of wisdom</CardDescription>
              </CardHeader>
              <CardContent>
                {topPlayers.length === 0 ? (
                  <div className="text-center py-8">
                    <Medal className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
                    <p className="text-muted-foreground text-sm">
                      No players yet. Be the first to complete a quiz!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {topPlayers.map((player, index) => (
                      <div
                        key={player.playerName}
                        className="flex items-center gap-3 p-3 rounded-lg bg-background"
                      >
                        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
                          {index === 0 ? (
                            <Crown className="w-5 h-5 text-yellow-500" />
                          ) : index === 1 ? (
                            <Medal className="w-5 h-5 text-gray-400" />
                          ) : index === 2 ? (
                            <Medal className="w-5 h-5 text-amber-600" />
                          ) : (
                            <span className="text-muted-foreground">#{index + 1}</span>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium truncate">{player.playerName}</p>
                          <p className="text-xs text-muted-foreground">
                            {player.totalQuizzes} quizzes
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-primary">{player.totalScore}</p>
                          <p className="text-xs text-muted-foreground">points</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Stats */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">Quiz Statistics</CardTitle>
                  <CardDescription>Challenge yourself with our collection</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <p className="text-3xl font-bold text-primary">{quizzes.length}</p>
                      <p className="text-sm text-muted-foreground">Total Quizzes</p>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <p className="text-3xl font-bold text-primary">
                        {quizzes.reduce((acc, quiz) => acc + quiz.questions.length, 0)}
                      </p>
                      <p className="text-sm text-muted-foreground">Questions</p>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <p className="text-3xl font-bold text-primary">{categories.length - 1}</p>
                      <p className="text-sm text-muted-foreground">Categories</p>
                    </div>
                    <div className="text-center p-4 bg-muted rounded-lg">
                      <p className="text-3xl font-bold text-primary">3</p>
                      <p className="text-sm text-muted-foreground">Difficulty Levels</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
                <CardContent className="p-6 text-center">
                  <Trophy className="w-10 h-10 mx-auto mb-3 text-primary" />
                  <h3 className="font-serif text-xl font-bold mb-2">Compete for Glory</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Complete quizzes to earn points and climb the leaderboard
                  </p>
                  <Link href="/leaderboard">
                    <Button variant="outline" className="w-full">
                      <Medal className="w-4 h-4 mr-2" />
                      View Leaderboard
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

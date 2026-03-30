"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { 
  getTopPlayers, 
  getRecentEntries, 
  getQuizLeaderboard,
  formatTime,
  type PlayerStats,
  type LeaderboardEntry
} from "@/lib/leaderboard";
import { quizzes } from "@/lib/quiz-data";
import { 
  Trophy, 
  Medal, 
  Clock, 
  Target, 
  TrendingUp, 
  Users, 
  Search,
  Crown,
  Award,
  Star,
  ArrowRight,
  Calendar
} from "lucide-react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";

function getRankIcon(rank: number) {
  switch (rank) {
    case 1:
      return <Crown className="w-5 h-5 text-yellow-500" />;
    case 2:
      return <Medal className="w-5 h-5 text-gray-400" />;
    case 3:
      return <Medal className="w-5 h-5 text-amber-600" />;
    default:
      return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
  }
}

function getRankBadgeColor(rank: number) {
  switch (rank) {
    case 1:
      return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-yellow-950";
    case 2:
      return "bg-gradient-to-r from-gray-300 to-gray-500 text-gray-950";
    case 3:
      return "bg-gradient-to-r from-amber-400 to-amber-600 text-amber-950";
    default:
      return "bg-muted text-muted-foreground";
  }
}

export default function LeaderboardPage() {
  const [topPlayers, setTopPlayers] = useState<PlayerStats[]>([]);
  const [recentEntries, setRecentEntries] = useState<LeaderboardEntry[]>([]);
  const [selectedQuiz, setSelectedQuiz] = useState<string>("all");
  const [quizLeaderboard, setQuizLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setTopPlayers(getTopPlayers(20));
    setRecentEntries(getRecentEntries(20));
  }, []);

  useEffect(() => {
    if (selectedQuiz !== "all") {
      setQuizLeaderboard(getQuizLeaderboard(selectedQuiz, 20));
    }
  }, [selectedQuiz]);

  const filteredTopPlayers = topPlayers.filter(player =>
    player.playerName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', { 
      day: 'numeric', 
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-primary/10 via-accent/5 to-background overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 w-32 h-32 border border-primary rounded-full" />
          <div className="absolute bottom-10 right-10 w-48 h-48 border border-accent rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary/50 rounded-full" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center shadow-lg">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <Badge variant="secondary" className="mb-4">
              <Star className="w-3 h-3 mr-1" />
              Hall of Wisdom
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              <span className="text-primary">Leaderboard</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Celebrate the seekers of knowledge. See who has mastered the wisdom of our ancient heritage.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
              <CardContent className="p-4 text-center">
                <Users className="w-6 h-6 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold text-foreground">{topPlayers.length}</p>
                <p className="text-xs text-muted-foreground">Total Players</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-transparent border-accent/20">
              <CardContent className="p-4 text-center">
                <Target className="w-6 h-6 mx-auto mb-2 text-accent" />
                <p className="text-2xl font-bold text-foreground">{recentEntries.length}</p>
                <p className="text-xs text-muted-foreground">Quizzes Taken</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-500/10 to-transparent border-green-500/20">
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-500" />
                <p className="text-2xl font-bold text-foreground">
                  {topPlayers.length > 0 ? `${Math.round(topPlayers.reduce((sum, p) => sum + p.averagePercentage, 0) / topPlayers.length)}%` : '0%'}
                </p>
                <p className="text-xs text-muted-foreground">Avg. Score</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-yellow-500/10 to-transparent border-yellow-500/20">
              <CardContent className="p-4 text-center">
                <Award className="w-6 h-6 mx-auto mb-2 text-yellow-500" />
                <p className="text-2xl font-bold text-foreground">
                  {topPlayers.length > 0 ? `${topPlayers[0]?.bestScore || 0}%` : '0%'}
                </p>
                <p className="text-xs text-muted-foreground">Best Score</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <Tabs defaultValue="top-players" className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <TabsList className="grid grid-cols-3 w-full sm:w-auto">
                <TabsTrigger value="top-players">Top Players</TabsTrigger>
                <TabsTrigger value="by-quiz">By Quiz</TabsTrigger>
                <TabsTrigger value="recent">Recent</TabsTrigger>
              </TabsList>
              
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search players..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>

            {/* Top Players Tab */}
            <TabsContent value="top-players" className="space-y-6">
              {filteredTopPlayers.length === 0 ? (
                <Card className="p-12 text-center">
                  <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-xl font-semibold mb-2">No Players Yet</h3>
                  <p className="text-muted-foreground mb-6">
                    Be the first to take a quiz and appear on the leaderboard!
                  </p>
                  <Link href="/quiz">
                    <Button>
                      Take a Quiz
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </Card>
              ) : (
                <>
                  {/* Top 3 Podium */}
                  {filteredTopPlayers.length >= 3 && (
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {/* Second Place */}
                      <Card className="col-span-1 pt-8 relative overflow-hidden border-gray-300 dark:border-gray-600">
                        <div className="absolute top-2 left-2">
                          <Badge className={getRankBadgeColor(2)}>2nd</Badge>
                        </div>
                        <CardContent className="text-center pb-6">
                          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 flex items-center justify-center text-2xl font-bold text-gray-700">
                            {filteredTopPlayers[1]?.playerName.charAt(0).toUpperCase()}
                          </div>
                          <h3 className="font-semibold truncate">{filteredTopPlayers[1]?.playerName}</h3>
                          <p className="text-2xl font-bold text-gray-500">{filteredTopPlayers[1]?.totalScore}</p>
                          <p className="text-xs text-muted-foreground">Total Points</p>
                        </CardContent>
                      </Card>

                      {/* First Place */}
                      <Card className="col-span-1 relative overflow-hidden border-yellow-400 dark:border-yellow-600 shadow-lg -mt-4">
                        <div className="absolute top-2 left-2">
                          <Badge className={getRankBadgeColor(1)}>1st</Badge>
                        </div>
                        <div className="absolute top-2 right-2">
                          <Crown className="w-6 h-6 text-yellow-500" />
                        </div>
                        <CardContent className="text-center pt-8 pb-6">
                          <div className="w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br from-yellow-300 to-yellow-600 flex items-center justify-center text-3xl font-bold text-yellow-900 ring-4 ring-yellow-400/50">
                            {filteredTopPlayers[0]?.playerName.charAt(0).toUpperCase()}
                          </div>
                          <h3 className="font-semibold text-lg truncate">{filteredTopPlayers[0]?.playerName}</h3>
                          <p className="text-3xl font-bold text-yellow-600">{filteredTopPlayers[0]?.totalScore}</p>
                          <p className="text-xs text-muted-foreground">Total Points</p>
                          <div className="mt-2 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                            <span>{filteredTopPlayers[0]?.totalQuizzes} quizzes</span>
                            <span>|</span>
                            <span>{filteredTopPlayers[0]?.averagePercentage}% avg</span>
                          </div>
                        </CardContent>
                      </Card>

                      {/* Third Place */}
                      <Card className="col-span-1 pt-8 relative overflow-hidden border-amber-400 dark:border-amber-600">
                        <div className="absolute top-2 left-2">
                          <Badge className={getRankBadgeColor(3)}>3rd</Badge>
                        </div>
                        <CardContent className="text-center pb-6">
                          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-amber-300 to-amber-600 flex items-center justify-center text-2xl font-bold text-amber-900">
                            {filteredTopPlayers[2]?.playerName.charAt(0).toUpperCase()}
                          </div>
                          <h3 className="font-semibold truncate">{filteredTopPlayers[2]?.playerName}</h3>
                          <p className="text-2xl font-bold text-amber-600">{filteredTopPlayers[2]?.totalScore}</p>
                          <p className="text-xs text-muted-foreground">Total Points</p>
                        </CardContent>
                      </Card>
                    </div>
                  )}

                  {/* Full Leaderboard Table */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-primary" />
                        All-Time Rankings
                      </CardTitle>
                      <CardDescription>Players ranked by total points earned</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {filteredTopPlayers.map((player, index) => (
                          <div
                            key={player.playerName}
                            className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                              index < 3 ? 'bg-muted/50' : 'hover:bg-muted/30'
                            }`}
                          >
                            <div className="w-8 flex justify-center">
                              {getRankIcon(player.rank || index + 1)}
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                              {player.playerName.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{player.playerName}</p>
                              <p className="text-sm text-muted-foreground">
                                {player.totalQuizzes} quizzes completed
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg">{player.totalScore}</p>
                              <p className="text-xs text-muted-foreground">points</p>
                            </div>
                            <div className="text-right hidden sm:block">
                              <p className="font-medium">{player.averagePercentage}%</p>
                              <p className="text-xs text-muted-foreground">avg score</p>
                            </div>
                            <div className="text-right hidden md:block">
                              <Badge variant="outline">{player.bestScore}% best</Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </TabsContent>

            {/* By Quiz Tab */}
            <TabsContent value="by-quiz" className="space-y-6">
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={selectedQuiz === "all" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedQuiz("all")}
                >
                  Select a Quiz
                </Button>
                {quizzes.map((quiz) => (
                  <Button
                    key={quiz.id}
                    variant={selectedQuiz === quiz.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedQuiz(quiz.id)}
                  >
                    {quiz.icon} {quiz.title}
                  </Button>
                ))}
              </div>

              {selectedQuiz === "all" ? (
                <Card className="p-12 text-center">
                  <Target className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-xl font-semibold mb-2">Select a Quiz</h3>
                  <p className="text-muted-foreground">
                    Choose a quiz above to see its specific leaderboard
                  </p>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      {quizzes.find(q => q.id === selectedQuiz)?.title} Leaderboard
                    </CardTitle>
                    <CardDescription>Top performers for this specific quiz</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {quizLeaderboard.length === 0 ? (
                      <div className="text-center py-8">
                        <p className="text-muted-foreground mb-4">No one has completed this quiz yet</p>
                        <Link href={`/quiz/${selectedQuiz}`}>
                          <Button>Be the First!</Button>
                        </Link>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {quizLeaderboard.map((entry, index) => (
                          <div
                            key={entry.id}
                            className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/30 transition-colors"
                          >
                            <div className="w-8 flex justify-center">
                              {getRankIcon(index + 1)}
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                              {entry.playerName.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{entry.playerName}</p>
                              <p className="text-sm text-muted-foreground flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatTime(entry.timeSpent)}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-lg">{entry.percentage}%</p>
                              <p className="text-xs text-muted-foreground">
                                {entry.score}/{entry.totalQuestions}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            {/* Recent Tab */}
            <TabsContent value="recent" className="space-y-6">
              {recentEntries.length === 0 ? (
                <Card className="p-12 text-center">
                  <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50" />
                  <h3 className="text-xl font-semibold mb-2">No Recent Activity</h3>
                  <p className="text-muted-foreground mb-6">
                    Start taking quizzes to see your activity here
                  </p>
                  <Link href="/quiz">
                    <Button>
                      Browse Quizzes
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-primary" />
                      Recent Activity
                    </CardTitle>
                    <CardDescription>Latest quiz completions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {recentEntries.map((entry) => (
                        <div
                          key={entry.id}
                          className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/30 transition-colors"
                        >
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-semibold text-primary">
                            {entry.playerName.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium truncate">{entry.playerName}</p>
                            <p className="text-sm text-muted-foreground truncate">
                              {entry.quizTitle}
                            </p>
                          </div>
                          <div className="text-right hidden sm:block">
                            <p className="text-sm text-muted-foreground">
                              {formatDate(entry.completedAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <Badge 
                              variant={entry.percentage >= 70 ? "default" : entry.percentage >= 50 ? "secondary" : "outline"}
                            >
                              {entry.percentage}%
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">
            Ready to Climb the Ranks?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Test your knowledge of Indian mythology, scriptures, and philosophy. 
            Every quiz helps you learn and earn your place among the seekers of wisdom.
          </p>
          <Link href="/quiz">
            <Button size="lg" className="gap-2">
              <Target className="w-5 h-5" />
              Take a Quiz Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

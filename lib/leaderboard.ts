export interface LeaderboardEntry {
  id: string;
  playerName: string;
  quizId: string;
  quizTitle: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  timeSpent: number; // in seconds
  completedAt: string;
}

export interface PlayerStats {
  playerName: string;
  totalQuizzes: number;
  totalScore: number;
  totalQuestions: number;
  averagePercentage: number;
  bestScore: number;
  rank?: number;
}

const LEADERBOARD_KEY = 'sanatan_vidya_leaderboard';
const MAX_ENTRIES = 100;

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(LEADERBOARD_KEY);
  return data ? JSON.parse(data) : [];
}

export function addLeaderboardEntry(entry: Omit<LeaderboardEntry, 'id' | 'completedAt'>): LeaderboardEntry {
  const newEntry: LeaderboardEntry = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    completedAt: new Date().toISOString(),
  };

  const leaderboard = getLeaderboard();
  leaderboard.unshift(newEntry);
  
  // Keep only top entries
  const trimmed = leaderboard.slice(0, MAX_ENTRIES);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(trimmed));
  
  return newEntry;
}

export function getTopPlayers(limit: number = 10): PlayerStats[] {
  const leaderboard = getLeaderboard();
  const playerMap = new Map<string, LeaderboardEntry[]>();

  // Group entries by player
  leaderboard.forEach(entry => {
    const entries = playerMap.get(entry.playerName) || [];
    entries.push(entry);
    playerMap.set(entry.playerName, entries);
  });

  // Calculate stats for each player
  const playerStats: PlayerStats[] = Array.from(playerMap.entries()).map(([playerName, entries]) => {
    const totalScore = entries.reduce((sum, e) => sum + e.score, 0);
    const totalQuestions = entries.reduce((sum, e) => sum + e.totalQuestions, 0);
    const averagePercentage = Math.round(entries.reduce((sum, e) => sum + e.percentage, 0) / entries.length);
    const bestScore = Math.max(...entries.map(e => e.percentage));

    return {
      playerName,
      totalQuizzes: entries.length,
      totalScore,
      totalQuestions,
      averagePercentage,
      bestScore,
    };
  });

  // Sort by total score, then average percentage
  playerStats.sort((a, b) => {
    if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
    return b.averagePercentage - a.averagePercentage;
  });

  // Add ranks
  return playerStats.slice(0, limit).map((player, index) => ({
    ...player,
    rank: index + 1,
  }));
}

export function getQuizLeaderboard(quizId: string, limit: number = 10): LeaderboardEntry[] {
  const leaderboard = getLeaderboard();
  return leaderboard
    .filter(entry => entry.quizId === quizId)
    .sort((a, b) => {
      if (b.percentage !== a.percentage) return b.percentage - a.percentage;
      return a.timeSpent - b.timeSpent; // Faster time wins on tie
    })
    .slice(0, limit);
}

export function getRecentEntries(limit: number = 10): LeaderboardEntry[] {
  return getLeaderboard().slice(0, limit);
}

export function getPlayerHistory(playerName: string): LeaderboardEntry[] {
  return getLeaderboard().filter(entry => 
    entry.playerName.toLowerCase() === playerName.toLowerCase()
  );
}

export function clearLeaderboard(): void {
  localStorage.removeItem(LEADERBOARD_KEY);
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function getPlayerRank(playerName: string): number | null {
  const topPlayers = getTopPlayers(100);
  const player = topPlayers.find(p => 
    p.playerName.toLowerCase() === playerName.toLowerCase()
  );
  return player?.rank || null;
}

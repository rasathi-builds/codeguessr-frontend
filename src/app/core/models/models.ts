export interface AuthResponse {
  token: string;
  username: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface Question {
  id: number;
  codeSnippet: string;
  options: string[];
  difficulty: string;
  hint?: string;
}

export interface SubmissionRequest {
  questionId: number;
  selectedAnswer: string;
  timeTakenSeconds: number;
}

export interface UserSummary {
  username: string;
  totalScore: number;
  totalQuestionsAnswered: number;
  totalTimeSpentSeconds: number;
}

export interface GameStateResponse {
  completed: boolean;
  question: Question | null;
  userSummary: UserSummary | null;
}

export interface SubmissionResponse {
  correct: boolean;
  correctAnswer: string;
  explanation: string;
  pointsEarned: number;
  currentStreak: number;
  totalScore: number;
}

export interface LeaderboardEntry {
  username: string;
  totalScore: number;
  highestStreak: number;
  currentStreak: number;
}
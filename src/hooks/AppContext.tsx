import React, { createContext, useContext, useState, useEffect } from 'react';
import { Question, QUESTIONS } from '@/constants/mockData';

export type TabName = 'home' | 'quiz' | 'study' | 'progress' | 'profile';
export type SubViewName = 'question' | 'review' | 'daily-challenge' | 'mock-test';

interface AppContextType {
  // Navigation State
  currentTab: TabName;
  setCurrentTab: (tab: TabName) => void;
  currentSubView: SubViewName | null;
  setCurrentSubView: (view: SubViewName | null) => void;

  // Onboarding / Config
  onboardingCompleted: boolean;
  completeOnboarding: (exam: string, goal: number) => void;
  selectedExam: string;
  setSelectedExam: (exam: string) => void;
  dailyGoal: number;
  setDailyGoal: (goal: number) => void;
  language: 'ta' | 'en';
  toggleLanguage: () => void;

  // Stats & Progress
  streak: number;
  incrementStreak: () => void;
  todaySolvedCount: number;
  totalSolvedCount: number;
  accuracy: number;
  bookmarkedQuestionIds: string[];
  toggleBookmark: (questionId: string) => void;
  isBookmarked: (questionId: string) => boolean;

  // Active Quiz State
  activeQuizQuestions: Question[];
  activeQuizAnswers: number[]; // -1 represents unanswered
  activeQuizCurrentIndex: number;
  activeQuizTimeRemaining: number;
  activeQuizScore: number;
  isChallengeMode: boolean;
  activeMockTestId: string | null;

  startQuiz: (category: string | 'all', limit?: number, isChallenge?: boolean, mockTestId?: string) => void;
  selectQuizOption: (optionIndex: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitQuiz: () => void;
  quitQuiz: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Navigation
  const [currentTab, setCurrentTab] = useState<TabName>('home');
  const [currentSubView, setCurrentSubView] = useState<SubViewName | null>(null);

  // Onboarding
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(false);
  const [selectedExam, setSelectedExamState] = useState<string>('TNPSC Group 4');
  const [dailyGoal, setDailyGoalState] = useState<number>(10);
  const [language, setLanguage] = useState<'ta' | 'en'>('ta'); // Default to Tamil

  // Stats
  const [streak, setStreak] = useState<number>(5); // Default start with 5 for high-fidelity engagement UI
  const [todaySolvedCount, setTodaySolvedCount] = useState<number>(4);
  const [totalSolvedCount, setTotalSolvedCount] = useState<number>(142);
  const [correctCount, setCorrectCount] = useState<number>(121);
  const [bookmarkedQuestionIds, setBookmarkedQuestionIds] = useState<string[]>(['q1', 'q3']);

  // Active Quiz
  const [activeQuizQuestions, setActiveQuizQuestions] = useState<Question[]>([]);
  const [activeQuizAnswers, setActiveQuizAnswers] = useState<number[]>([]);
  const [activeQuizCurrentIndex, setActiveQuizCurrentIndex] = useState<number>(0);
  const [activeQuizTimeRemaining, setActiveQuizTimeRemaining] = useState<number>(600);
  const [activeQuizScore, setActiveQuizScore] = useState<number>(0);
  const [isChallengeMode, setIsChallengeMode] = useState<boolean>(false);
  const [activeMockTestId, setActiveMockTestId] = useState<string | null>(null);

  // Timer effect for active quiz
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (currentSubView === 'question' && activeQuizTimeRemaining > 0) {
      timer = setInterval(() => {
        setActiveQuizTimeRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // Auto submit when timer runs out
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [currentSubView, activeQuizTimeRemaining]);

  const completeOnboarding = (exam: string, goal: number) => {
    setSelectedExamState(exam);
    setDailyGoalState(goal);
    setOnboardingCompleted(true);
    setCurrentTab('home');
    setCurrentSubView(null);
  };

  const setSelectedExam = (exam: string) => {
    setSelectedExamState(exam);
  };

  const setDailyGoal = (goal: number) => {
    setDailyGoalState(goal);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ta' ? 'en' : 'ta'));
  };

  const incrementStreak = () => {
    setStreak((prev) => prev + 1);
  };

  const toggleBookmark = (questionId: string) => {
    setBookmarkedQuestionIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );
  };

  const isBookmarked = (questionId: string) => {
    return bookmarkedQuestionIds.includes(questionId);
  };

  // Active Quiz Actions
  const startQuiz = (category: string | 'all', limit = 10, isChallenge = false, mockTestId: string | null = null) => {
    // Filter questions
    let filtered = QUESTIONS;
    if (category !== 'all') {
      filtered = QUESTIONS.filter((q) => q.category === category);
    }
    
    // Fallback to all if no questions for category
    if (filtered.length === 0) {
      filtered = QUESTIONS;
    }

    // Shuffle and slice
    const shuffled = [...filtered].sort(() => 0.5 - Math.random());
    const finalQuestions = shuffled.slice(0, Math.min(limit, shuffled.length));

    setActiveQuizQuestions(finalQuestions);
    setActiveQuizAnswers(new Array(finalQuestions.length).fill(-1));
    setActiveQuizCurrentIndex(0);
    setIsChallengeMode(isChallenge);
    setActiveMockTestId(mockTestId);
    
    // Set timer based on number of questions (e.g. 60 seconds per question)
    setActiveQuizTimeRemaining(finalQuestions.length * 60);
    setCurrentSubView('question');
  };

  const selectQuizOption = (optionIndex: number) => {
    setActiveQuizAnswers((prev) => {
      const copy = [...prev];
      copy[activeQuizCurrentIndex] = optionIndex;
      return copy;
    });
  };

  const nextQuestion = () => {
    if (activeQuizCurrentIndex < activeQuizQuestions.length - 1) {
      setActiveQuizCurrentIndex((prev) => prev + 1);
    } else {
      // Last question - auto submit
      submitQuiz();
    }
  };

  const prevQuestion = () => {
    if (activeQuizCurrentIndex > 0) {
      setActiveQuizCurrentIndex((prev) => prev - 1);
    }
  };

  const submitQuiz = () => {
    // Calculate score
    let score = 0;
    activeQuizQuestions.forEach((q, idx) => {
      if (activeQuizAnswers[idx] === q.correctOptionIndex) {
        score += 1;
      }
    });

    setActiveQuizScore(score);
    
    // Update stats
    const questionsAnswered = activeQuizQuestions.length;
    setTodaySolvedCount((prev) => prev + questionsAnswered);
    setTotalSolvedCount((prev) => prev + questionsAnswered);
    setCorrectCount((prev) => prev + score);

    // If challenge mode or full daily goal reached, reward streak
    if (isChallengeMode || (todaySolvedCount + questionsAnswered >= dailyGoal)) {
      // Just simulate streak maintenance
      if (streak === 5) {
        setStreak(6);
      }
    }

    setCurrentSubView('review');
  };

  const quitQuiz = () => {
    setCurrentSubView(null);
    setActiveQuizQuestions([]);
    setActiveQuizAnswers([]);
  };

  const accuracy = totalSolvedCount > 0 ? Math.round((correctCount / totalSolvedCount) * 100) : 0;

  return (
    <AppContext.Provider
      value={{
        currentTab,
        setCurrentTab,
        currentSubView,
        setCurrentSubView,
        onboardingCompleted,
        completeOnboarding,
        selectedExam,
        setSelectedExam,
        dailyGoal,
        setDailyGoal,
        language,
        toggleLanguage,
        streak,
        incrementStreak,
        todaySolvedCount,
        totalSolvedCount,
        accuracy,
        bookmarkedQuestionIds,
        toggleBookmark,
        isBookmarked,
        activeQuizQuestions,
        activeQuizAnswers,
        activeQuizCurrentIndex,
        activeQuizTimeRemaining,
        activeQuizScore,
        isChallengeMode,
        activeMockTestId,
        startQuiz,
        selectQuizOption,
        nextQuestion,
        prevQuestion,
        submitQuiz,
        quitQuiz,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

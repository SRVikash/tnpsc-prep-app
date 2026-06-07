import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Question, QUESTIONS, StudyNote } from '@/constants/mockData';
import { auth, db } from '@/firebaseConfig';
import { User, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp, collection, getDocs, deleteDoc } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import mobileAds from 'react-native-google-mobile-ads';

export type TabName = 'home' | 'quiz' | 'study' | 'progress' | 'profile';
export type SubViewName = 'question' | 'review' | 'daily-challenge' | 'mock-test' | 'current-affairs';

interface AppContextType {
  // Navigation State
  currentTab: TabName;
  setCurrentTab: (tab: TabName) => void;
  currentSubView: SubViewName | null;
  setCurrentSubView: (view: SubViewName | null) => void;

  // Onboarding / Config
  onboardingCompleted: boolean;
  completeOnboarding: (exam: string, goal: number, name?: string, phone?: string) => Promise<void>;
  selectedExam: string;
  setSelectedExam: (exam: string) => void;
  dailyGoal: number;
  setDailyGoal: (goal: number) => void;
  language: 'ta' | 'en' | 'bilingual';
  setLanguage: (lang: 'ta' | 'en' | 'bilingual') => void;
  toggleLanguage: () => void;
  themeMode: 'light' | 'dark';
  setThemeMode: (mode: 'light' | 'dark') => void;

  // Toast State
  toast: { message: string; type: 'success' | 'error' | 'info' } | null;
  setToast: (toast: { message: string; type: 'success' | 'error' | 'info' } | null) => void;
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;

  // Auth Modal State
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;

  // Study Center State
  customNotes: StudyNote[];
  addCustomNote: (note: Omit<StudyNote, 'id'>) => void;
  bookmarkedNoteIds: string[];
  toggleBookmarkNote: (noteId: string) => void;

  // Firebase Auth
  user: User | null;
  authLoading: boolean;
  signInWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string) => Promise<void>;
  signOutUser: () => Promise<void>;

  // Stats & Progress
  streak: number;
  incrementStreak: () => void;
  todaySolvedCount: number;
  totalSolvedCount: number;
  accuracy: number;
  bookmarkedQuestionIds: string[];
  toggleBookmark: (questionId: string) => void;
  isBookmarked: (questionId: string) => boolean;
  subjectStats: Record<string, { solved: number; correct: number }>;

  // Active Quiz State
  activeQuizQuestions: Question[];
  activeQuizAnswers: number[]; // -1 represents unanswered
  activeQuizCurrentIndex: number;
  activeQuizTimeRemaining: number;
  activeQuizScore: number;
  isChallengeMode: boolean;
  activeMockTestId: string | null;

  startQuiz: (category: string | 'all', limit?: number, isChallenge?: boolean, mockTestId?: string) => void;
  startFirestoreQuiz: (limit?: number) => Promise<void>;
  selectQuizOption: (optionIndex: number) => void;
  nextQuestion: () => void;
  prevQuestion: () => void;
  submitQuiz: () => void;
  quitQuiz: () => void;
  featureFlags: {
    leaderboardEnabled: boolean;
    dailyQuizEnabled: boolean;
    aiTutorEnabled: boolean;
    premiumEnabled: boolean;
  };
  adsInitialized: boolean;
  deleteCustomNote: (noteId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Navigation
  const [currentTab, setCurrentTab] = useState<TabName>('home');
  const [currentSubView, setCurrentSubView] = useState<SubViewName | null>(null);
  
  // AdMob initialization state
  const [adsInitialized, setAdsInitialized] = useState<boolean>(false);

  // Firebase Auth State
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState<boolean>(true);

  // Onboarding
  const [onboardingCompleted, setOnboardingCompleted] = useState<boolean>(false);
  const [selectedExam, setSelectedExam] = useState<string>('TNPSC Group 4');
  const [dailyGoal, setDailyGoal] = useState<number>(10);
  const [language, setLanguage] = useState<'ta' | 'en' | 'bilingual'>('en'); // Default to English
  const [themeMode, setThemeMode] = useState<'light' | 'dark'>('light');

  // Stats
  const [streak, setStreak] = useState<number>(0);
  const [todaySolvedCount, setTodaySolvedCount] = useState<number>(0);
  const [totalSolvedCount, setTotalSolvedCount] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [bookmarkedQuestionIds, setBookmarkedQuestionIds] = useState<string[]>([]);
  const [subjectStats, setSubjectStats] = useState<Record<string, { solved: number; correct: number }>>({});

  // Study Center
  const [customNotes, setCustomNotes] = useState<StudyNote[]>([]);
  const [bookmarkedNoteIds, setBookmarkedNoteIds] = useState<string[]>([]);

  // Toast
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Auth Modal
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Profile Loaded Status
  const [isProfileLoaded, setIsProfileLoaded] = useState<boolean>(false);

  // Feature Flags
  const [featureFlags, setFeatureFlags] = useState({
    leaderboardEnabled: true,
    dailyQuizEnabled: true,
    aiTutorEnabled: false,
    premiumEnabled: false,
  });


  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setToast({ message, type });
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Initialize Ads on mount
  useEffect(() => {
    mobileAds()
      .initialize()
      .then((status) => {
        console.log('Mobile Ads SDK Initialized from AppContext:', status);
        setAdsInitialized(true);
      })
      .catch((err) => {
        console.error('Mobile Ads SDK Initialization failed:', err);
      });
  }, []);

  useEffect(() => {
    const fetchFeatureFlags = async () => {
      try {
        const docRef = doc(db, 'appConfig', 'features');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setFeatureFlags({
            leaderboardEnabled: data.leaderboardEnabled ?? true,
            dailyQuizEnabled: data.dailyQuizEnabled ?? true,
            aiTutorEnabled: data.aiTutorEnabled ?? false,
            premiumEnabled: data.premiumEnabled ?? false,
          });
        }
      } catch (error) {
        console.error("Error loading remote feature flags:", error);
      }
    };
    fetchFeatureFlags();
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      setIsProfileLoaded(false); // Reset profile loaded state on auth change
      if (firebaseUser) {
        // Fetch profile from Firestore
        try {
          const userDocRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            const data = userDoc.data();
            if (data.selectedExam) setSelectedExam(data.selectedExam);
            if (data.dailyGoal) setDailyGoal(data.dailyGoal);
            if (data.language) setLanguage(data.language);
            if (data.themeMode) setThemeMode(data.themeMode);

            // Load stats summary doc
            const statsDocRef = doc(db, 'users', firebaseUser.uid, 'stats', 'summary');
            const statsDoc = await getDoc(statsDocRef);
            if (statsDoc.exists()) {
              const statsData = statsDoc.data();
              if (statsData.currentStreak !== undefined) setStreak(statsData.currentStreak);
              if (statsData.questionsSolved !== undefined) setTotalSolvedCount(statsData.questionsSolved);
              if (statsData.correctCount !== undefined) setCorrectCount(statsData.correctCount);
            }

            // Load today's dailyStats doc
            const todayDateStr = new Date().toISOString().split('T')[0];
            const dailyDocRef = doc(db, 'users', firebaseUser.uid, 'dailyStats', todayDateStr);
            const dailyDoc = await getDoc(dailyDocRef);
            if (dailyDoc.exists()) {
              const dailyData = dailyDoc.data();
              if (dailyData.solvedCount !== undefined) setTodaySolvedCount(dailyData.solvedCount);
            } else {
              setTodaySolvedCount(0);
            }

            // Load bookmarks subcollection
            try {
              const bookmarksSnap = await getDocs(collection(db, 'users', firebaseUser.uid, 'bookmarks'));
              const qBookmarks: string[] = [];
              const nBookmarks: string[] = [];
              bookmarksSnap.forEach((bDoc) => {
                const bData = bDoc.data();
                if (bData.type === 'question') {
                  qBookmarks.push(bData.refId);
                } else if (bData.type === 'note') {
                  nBookmarks.push(bData.refId);
                }
              });
              setBookmarkedQuestionIds(qBookmarks);
              setBookmarkedNoteIds(nBookmarks);
            } catch (err) {
              console.log("Could not load bookmarks: ", err);
            }

            // Load custom notes subcollection
            try {
              const notesSnap = await getDocs(collection(db, 'users', firebaseUser.uid, 'notes'));
              const loadedNotes: StudyNote[] = [];
              notesSnap.forEach((nDoc) => {
                const nData = nDoc.data();
                loadedNotes.push({
                  id: nDoc.id,
                  category: nData.category || 'tamil',
                  titleTa: nData.titleTa || '',
                  titleEn: nData.titleEn || '',
                  contentTa: nData.contentTa || '',
                  contentEn: nData.contentEn || '',
                  importantFactsTa: nData.importantFactsTa || [],
                  importantFactsEn: nData.importantFactsEn || [],
                });
              });
              setCustomNotes(loadedNotes);
            } catch (err) {
              console.log("Could not load notes: ", err);
            }

            // Load subject progress
            try {
              const progressSnap = await getDocs(collection(db, 'users', firebaseUser.uid, 'progress'));
              const loadedStats: Record<string, { solved: number; correct: number }> = {};
              progressSnap.forEach((pDoc) => {
                if (pDoc.id.startsWith('subject_')) {
                  const subId = pDoc.id.replace('subject_', '');
                  const pData = pDoc.data();
                  loadedStats[subId] = {
                    solved: pData.solved || 0,
                    correct: pData.correct || 0,
                  };
                }
              });
              setSubjectStats(loadedStats);
            } catch (err) {
              console.log("Could not load subject progress: ", err);
            }

            setOnboardingCompleted(true);
          } else {
            setOnboardingCompleted(false);
          }
        } catch (error) {
          console.error("Error loading user profile from Firestore:", error);
        }
      } else {
        // No Firebase user - check if guest profile exists in AsyncStorage
        try {
          const guestProfile = await AsyncStorage.getItem('guest_profile');
          if (guestProfile) {
            const data = JSON.parse(guestProfile);
            if (data.selectedExam) setSelectedExam(data.selectedExam);
            if (data.dailyGoal) setDailyGoal(data.dailyGoal);
            if (data.language) setLanguage(data.language);
            if (data.themeMode) setThemeMode(data.themeMode);

            // Load stats
            if (data.streak !== undefined) setStreak(data.streak);
            if (data.todaySolvedCount !== undefined) setTodaySolvedCount(data.todaySolvedCount);
            if (data.totalSolvedCount !== undefined) setTotalSolvedCount(data.totalSolvedCount);
            if (data.correctCount !== undefined) setCorrectCount(data.correctCount);
            if (data.bookmarkedQuestionIds !== undefined) setBookmarkedQuestionIds(data.bookmarkedQuestionIds);
            if (data.customNotes !== undefined) setCustomNotes(data.customNotes);
            if (data.bookmarkedNoteIds !== undefined) setBookmarkedNoteIds(data.bookmarkedNoteIds);
            if (data.subjectStats !== undefined) setSubjectStats(data.subjectStats);

            setOnboardingCompleted(true);
          } else {
            setOnboardingCompleted(false);
          }
        } catch (error) {
          console.error("Error loading guest profile from AsyncStorage:", error);
          setOnboardingCompleted(false);
        }
      }
      setIsProfileLoaded(true);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  // Autosave state changes to Firestore/AsyncStorage
  useEffect(() => {
    if (authLoading || !isProfileLoaded) return;

    const saveStats = async () => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        try {
          // 1. Root user doc - settings only
          const userDocRef = doc(db, 'users', currentUser.uid);
          await setDoc(userDocRef, {
            selectedExam,
            dailyGoal,
            language,
            themeMode,
          }, { merge: true });

          // 2. Stats summary doc
          const statsDocRef = doc(db, 'users', currentUser.uid, 'stats', 'summary');
          await setDoc(statsDocRef, {
            currentStreak: streak,
            questionsSolved: totalSolvedCount,
            correctCount: correctCount,
          }, { merge: true });

          // 3. Today's dailyStats doc
          const todayDateStr = new Date().toISOString().split('T')[0];
          const dailyDocRef = doc(db, 'users', currentUser.uid, 'dailyStats', todayDateStr);
          await setDoc(dailyDocRef, {
            solvedCount: todaySolvedCount,
          }, { merge: true });

        } catch (error) {
          console.error("Error autosaving stats to Firestore:", error);
        }
      } else {
        try {
          const guestProfile = await AsyncStorage.getItem('guest_profile');
          if (guestProfile) {
            const data = JSON.parse(guestProfile);
            await AsyncStorage.setItem('guest_profile', JSON.stringify({
              ...data,
              selectedExam,
              dailyGoal,
              language,
              themeMode,
              streak,
              todaySolvedCount,
              totalSolvedCount,
              correctCount,
              bookmarkedQuestionIds,
              customNotes,
              bookmarkedNoteIds,
            }));
          }
        } catch (error) {
          console.error("Error autosaving stats to AsyncStorage:", error);
        }
      }
    };

    saveStats();
  }, [
    selectedExam,
    dailyGoal,
    language,
    themeMode,
    streak,
    todaySolvedCount,
    totalSolvedCount,
    correctCount,
    isProfileLoaded,
    customNotes,
    bookmarkedNoteIds,
    bookmarkedQuestionIds
  ]);

  const signInWithEmail = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email, pass);
  };

  const signUpWithEmail = async (email: string, pass: string) => {
    await createUserWithEmailAndPassword(auth, email, pass);
  };

  const signOutUser = async () => {
    await signOut(auth);
    try {
      await AsyncStorage.removeItem('guest_profile');
    } catch (error) {
      console.error("Error clearing guest profile:", error);
    }
    setStreak(0);
    setTodaySolvedCount(0);
    setTotalSolvedCount(0);
    setCorrectCount(0);
    setBookmarkedQuestionIds([]);
    setCustomNotes([]);
    setBookmarkedNoteIds([]);
    setOnboardingCompleted(false);
  };

  const addCustomNote = (note: Omit<StudyNote, 'id'>) => {
    const noteId = `custom_${Date.now()}`;
    const newNote: StudyNote = {
      ...note,
      id: noteId,
    };
    setCustomNotes((prev) => [...prev, newNote]);

    const currentUser = auth.currentUser;
    if (currentUser) {
      const noteDocRef = doc(db, 'users', currentUser.uid, 'notes', noteId);
      setDoc(noteDocRef, {
        category: note.category,
        titleTa: note.titleTa,
        titleEn: note.titleEn,
        contentTa: note.contentTa,
        contentEn: note.contentEn,
        importantFactsTa: note.importantFactsTa || [],
        importantFactsEn: note.importantFactsEn || [],
      }).catch((err) => console.error("Error saving note to Firestore:", err));
    }
  };

  const deleteCustomNote = (noteId: string) => {
    setCustomNotes((prev) => prev.filter((note) => note.id !== noteId));
    setBookmarkedNoteIds((prev) => prev.filter((id) => id !== noteId));

    const currentUser = auth.currentUser;
    if (currentUser) {
      const noteDocRef = doc(db, 'users', currentUser.uid, 'notes', noteId);
      deleteDoc(noteDocRef).catch((err) => console.error("Error deleting note from Firestore:", err));
      
      const bookmarkDocRef = doc(db, 'users', currentUser.uid, 'bookmarks', `note_${noteId}`);
      deleteDoc(bookmarkDocRef).catch((err) => console.error("Error deleting bookmarked note relation:", err));
    }
  };

  const toggleBookmarkNote = (noteId: string) => {
    const isCurrentlyBookmarked = bookmarkedNoteIds.includes(noteId);
    setBookmarkedNoteIds((prev) =>
      prev.includes(noteId)
        ? prev.filter((id) => id !== noteId)
        : [...prev, noteId]
    );

    const currentUser = auth.currentUser;
    if (currentUser) {
      const docId = `note_${noteId}`;
      const bookmarkDocRef = doc(db, 'users', currentUser.uid, 'bookmarks', docId);
      if (isCurrentlyBookmarked) {
        deleteDoc(bookmarkDocRef).catch((err) => console.error("Error deleting bookmark note:", err));
      } else {
        setDoc(bookmarkDocRef, {
          type: 'note',
          refId: noteId,
          createdAt: serverTimestamp(),
        }).catch((err) => console.error("Error saving bookmark note:", err));
      }
    }
  };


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
    let timer: any;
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

  const completeOnboarding = async (exam: string, goal: number, name?: string, phone?: string) => {
    setSelectedExam(exam);
    setDailyGoal(goal);
    setOnboardingCompleted(true);
    setCurrentTab('home');
    setCurrentSubView(null);

    // Save profile to Firestore
    const currentUser = auth.currentUser;
    if (currentUser) {
      try {
        const userDocRef = doc(db, 'users', currentUser.uid);
        await setDoc(userDocRef, {
          uid: currentUser.uid,
          name: name || currentUser.displayName || '',
          email: currentUser.email || '',
          phone: phone || '',
          selectedExam: exam,
          dailyGoal: goal,
          language,
          themeMode,
          updatedAt: serverTimestamp(),
        }, { merge: true });
        
        // Clear guest profile since they are now a logged-in user
        await AsyncStorage.removeItem('guest_profile');
      } catch (error) {
        console.error("Error saving user profile to Firestore:", error);
      }
    } else {
      // Save as guest profile in AsyncStorage
      try {
        await AsyncStorage.setItem('guest_profile', JSON.stringify({
          isGuest: true,
          selectedExam: exam,
          dailyGoal: goal,
          language,
          themeMode,
        }));
      } catch (error) {
        console.error("Error saving guest profile to AsyncStorage:", error);
      }
    }
  };


  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ta' ? 'en' : 'ta'));
  };

  const incrementStreak = () => {
    setStreak((prev) => prev + 1);
  };

  const toggleBookmark = (questionId: string) => {
    const isCurrentlyBookmarked = bookmarkedQuestionIds.includes(questionId);
    setBookmarkedQuestionIds((prev) =>
      prev.includes(questionId)
        ? prev.filter((id) => id !== questionId)
        : [...prev, questionId]
    );

    const currentUser = auth.currentUser;
    if (currentUser) {
      const docId = `question_${questionId}`;
      const bookmarkDocRef = doc(db, 'users', currentUser.uid, 'bookmarks', docId);
      if (isCurrentlyBookmarked) {
        deleteDoc(bookmarkDocRef).catch((err) => console.error("Error deleting bookmark:", err));
      } else {
        setDoc(bookmarkDocRef, {
          type: 'question',
          refId: questionId,
          createdAt: serverTimestamp(),
        }).catch((err) => console.error("Error saving bookmark:", err));
      }
    }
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

  const startFirestoreQuiz = async (limitNum = 10) => {
    try {
      const qRef = collection(db, 'dailyQuestions');
      const qSnap = await getDocs(qRef);
      const loaded: Question[] = [];
      qSnap.forEach((doc) => {
        const data = doc.data();
        const cleanOptions = (data.options || []).map((opt: string) => opt.replace(/^[A-D]\)\s*/, ''));
        const correctLetter = data.correctAnswer || 'A';
        const correctIndex = correctLetter === 'A' ? 0 : correctLetter === 'B' ? 1 : correctLetter === 'C' ? 2 : 3;

        loaded.push({
          id: doc.id,
          category: data.topic || 'general',
          questionEn: data.questionEn || '',
          questionTa: data.questionTa || '',
          optionsEn: cleanOptions,
          optionsTa: cleanOptions,
          correctOptionIndex: correctIndex,
          explanationEn: data.explanationEn || '',
          explanationTa: data.explanationTa || '',
          subjectId: data.topic || 'general',
          topicId: 'current_affairs',
          examIds: ['TNPSC Group 4'],
          difficulty: data.difficulty || 'Medium'
        });
      });

      if (loaded.length === 0) {
        showToast('No daily questions found in database.', 'error');
        return;
      }

      // Slice the generated questions
      const finalQuestions = loaded.slice(0, Math.min(limitNum, loaded.length));

      setActiveQuizQuestions(finalQuestions);
      setActiveQuizAnswers(new Array(finalQuestions.length).fill(-1));
      setActiveQuizCurrentIndex(0);
      setIsChallengeMode(false);
      setActiveMockTestId(null);
      setActiveQuizTimeRemaining(finalQuestions.length * 60);
      setCurrentSubView('question');
    } catch (err: any) {
      console.error("Error starting Firestore quiz:", err);
      showToast('Error loading quiz from database.', 'error');
    }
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

    // Calculate subject-wise solved and correct counts
    const newSubjectStats = { ...subjectStats };
    activeQuizQuestions.forEach((q, idx) => {
      const subject = q.subjectId || q.category || 'general';
      const isCorrect = activeQuizAnswers[idx] === q.correctOptionIndex;
      if (!newSubjectStats[subject]) {
        newSubjectStats[subject] = { solved: 0, correct: 0 };
      }
      newSubjectStats[subject].solved += 1;
      if (isCorrect) {
        newSubjectStats[subject].correct += 1;
      }

      // Save directly to Firestore under progress subcollection
      const currentUser = auth.currentUser;
      if (currentUser) {
        const pDocRef = doc(db, 'users', currentUser.uid, 'progress', `subject_${subject}`);
        setDoc(pDocRef, {
          solved: newSubjectStats[subject].solved,
          correct: newSubjectStats[subject].correct,
        }, { merge: true }).catch((err) => console.error("Error saving subject progress:", err));
      }
    });
    setSubjectStats(newSubjectStats);

    // If challenge mode or full daily goal reached, reward streak
    if (isChallengeMode || (todaySolvedCount + questionsAnswered >= dailyGoal)) {
      // Just simulate streak maintenance
      if (streak === 0 || streak === 5) {
        setStreak((prev) => prev + 1);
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

  const contextValue = useMemo(() => ({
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
    setLanguage,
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
    startFirestoreQuiz,
    selectQuizOption,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    quitQuiz,
    themeMode,
    setThemeMode,
    user,
    authLoading,
    signInWithEmail,
    signUpWithEmail,
    signOutUser,
    toast,
    setToast,
    showToast,
    isAuthModalOpen,
    setIsAuthModalOpen,
    customNotes,
    addCustomNote,
    deleteCustomNote,
    bookmarkedNoteIds,
    toggleBookmarkNote,
    featureFlags,
    subjectStats,
    adsInitialized,
  }), [
    currentTab,
    currentSubView,
    onboardingCompleted,
    selectedExam,
    dailyGoal,
    language,
    setLanguage,
    streak,
    todaySolvedCount,
    totalSolvedCount,
    accuracy,
    bookmarkedQuestionIds,
    activeQuizQuestions,
    activeQuizAnswers,
    activeQuizCurrentIndex,
    activeQuizTimeRemaining,
    activeQuizScore,
    isChallengeMode,
    activeMockTestId,
    startQuiz,
    startFirestoreQuiz,
    themeMode,
    setThemeMode,
    user,
    authLoading,
    toast,
    isAuthModalOpen,
    customNotes,
    bookmarkedNoteIds,
    deleteCustomNote,
    featureFlags,
    subjectStats,
    adsInitialized,
  ]);

  return (
    <AppContext.Provider value={contextValue}>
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

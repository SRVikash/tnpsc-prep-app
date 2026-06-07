import React from 'react';
import { StyleSheet, View, Pressable, Platform } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProvider, useApp } from '@/hooks/AppContext';
import { Toast } from '@/components/ui/Toast';
import { AuthModal } from '@/components/ui/AuthModal';
import { useTheme } from '@/hooks/use-theme';
import { Colors, Spacing } from '@/constants/theme';
import { ThemedText } from '@/components/themed-text';
import { CustomIcon, IconName } from '@/components/ui/CustomIcon';

// Import Screen Views
import OnboardingView from '@/components/screens/OnboardingView';
import HomeView from '@/components/screens/HomeView';
import QuizView from '@/components/screens/QuizView';
import StudyView from '@/components/screens/StudyView';
import ProgressView from '@/components/screens/ProgressView';
import ProfileView from '@/components/screens/ProfileView';

// Detail Screen Views
import QuestionView from '@/components/screens/QuestionView';
import ReviewView from '@/components/screens/ReviewView';
import DailyChallengeView from '@/components/screens/DailyChallengeView';
import MockTestView from '@/components/screens/MockTestView';
import CurrentAffairsView from '@/components/screens/CurrentAffairsView';

function AppContent() {
  const {
    onboardingCompleted,
    currentTab,
    setCurrentTab,
    currentSubView,
    setCurrentSubView,
    user,
    language,
    setIsAuthModalOpen,
  } = useApp();

  const theme = useTheme();

  // 1. If onboarding is not completed, show Onboarding Screen
  if (!onboardingCompleted) {
    return (
      <SafeAreaView style={[styles.mainContainer, { backgroundColor: theme.background }]} edges={['top', 'left', 'right']}>
        <Toast />
        <OnboardingView />
      </SafeAreaView>
    );
  }

  // 2. Determine which Main View to display
  let content = <HomeView />;
  if (currentSubView) {
    switch (currentSubView) {
      case 'question':
        content = <QuestionView />;
        break;
      case 'review':
        content = <ReviewView />;
        break;
      case 'daily-challenge':
        content = <DailyChallengeView />;
        break;
      case 'mock-test':
        content = <MockTestView />;
        break;
      case 'current-affairs':
        content = <CurrentAffairsView />;
        break;
      default:
        content = <HomeView />;
    }
  } else {
    switch (currentTab) {
      case 'home':
        content = <HomeView />;
        break;
      case 'quiz':
        content = <QuizView />;
        break;
      case 'study':
        content = <StudyView />;
        break;
      case 'progress':
        content = <ProgressView />;
        break;
      case 'profile':
        content = <ProfileView />;
        break;
    }
  }

  // Define tab bar details
  const tabsList: { name: 'home' | 'quiz' | 'study' | 'progress' | 'profile'; labelTa: string; labelEn: string; icon: IconName }[] = [
    { name: 'home', labelTa: 'முகப்பு', labelEn: 'Home', icon: 'home' },
    { name: 'quiz', labelTa: 'தேர்வு', labelEn: 'Quiz', icon: 'book' },
    { name: 'study', labelTa: 'பயிற்சி', labelEn: 'Study', icon: 'study' },
    { name: 'progress', labelTa: 'முன்னேற்றம்', labelEn: 'Progress', icon: 'progress' },
    { name: 'profile', labelTa: 'சுயவிவரம்', labelEn: 'Profile', icon: 'profile' },
  ];

  // We only show the Bottom Navigation Bar if we are NOT in the question or review screens, to minimize distraction
  const showBottomNav = currentSubView !== 'question' && currentSubView !== 'review';

  return (
    <SafeAreaView style={[styles.mainContainer, { backgroundColor: theme.background }]} edges={['top', 'left', 'right', 'bottom']}>
      <Toast />
      <AuthModal />

      {/* Guest Warning Banner */}
      {!user && (
        <Pressable 
          onPress={() => setIsAuthModalOpen(true)}
          style={styles.guestBanner}
        >
          <ThemedText style={styles.guestBannerText}>
            {language === 'ta' 
              ? '⚠️ விருந்தினர் கணக்கு: விவரங்களைச் சேமிக்க இங்கே உள்நுழையவும்!' 
              : '⚠️ Guest Account: Tap here to Sign In and save progress!'}
          </ThemedText>
        </Pressable>
      )}

      {/* Active Screen Area */}
      <View style={styles.contentArea}>
        {content}
      </View>

      {/* Bottom Navigation Bar */}
      {showBottomNav && (
        <View style={[styles.bottomNavBar, { backgroundColor: theme.backgroundElement, borderTopColor: theme.backgroundSelected }]}>
          {tabsList.map((tab) => {
            const isSelected = currentTab === tab.name;
            return (
              <Pressable
                key={tab.name}
                onPress={() => {
                  setCurrentTab(tab.name);
                  setCurrentSubView(null); // Reset sub-views when clicking bottom tabs
                }}
                style={styles.navItem}
                android_ripple={{ color: theme.backgroundSelected, borderless: true }}>
                <View style={[styles.iconIndicator, isSelected && { backgroundColor: `${theme.primary}15` }]}>
                  <CustomIcon
                    name={tab.icon}
                    size={20}
                    color={isSelected ? theme.primary : theme.textSecondary}
                  />
                </View>
                <ThemedText
                  style={[
                    styles.navLabel,
                    {
                      color: isSelected ? theme.primary : theme.textSecondary,
                      fontWeight: isSelected ? '700' : '500',
                    },
                  ]}>
                  {language === 'ta' ? tab.labelTa : tab.labelEn}
                </ThemedText>
              </Pressable>
            );
          })}
        </View>
      )}
    </SafeAreaView>
  );
}

export default function HomeScreen() {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 600, // Make it look mobile-first even on wide screens / browsers
    borderLeftWidth: Platform.OS === 'web' ? 1 : 0,
    borderRightWidth: Platform.OS === 'web' ? 1 : 0,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  contentArea: {
    flex: 1,
  },
  bottomNavBar: {
    flexDirection: 'row',
    height: 72,
    borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 12 : 8,
    paddingTop: 8,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconIndicator: {
    paddingHorizontal: Spacing.three,
    paddingVertical: 4,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 11,
    textAlign: 'center',
  },
  guestBanner: {
    backgroundColor: '#EF4444',
    paddingVertical: 10,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guestBannerText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
  },
});

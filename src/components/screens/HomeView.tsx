import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';
import { BannerAd, BannerAdSize, TestIds } from 'react-native-google-mobile-ads';
const BANNER_AD_UNIT_ID = (__DEV__ || process.env.EXPO_PUBLIC_USE_TEST_ADS === 'true') ? TestIds.BANNER : 'ca-app-pub-2856962584070142/5987915737';

export default function HomeView() {
  const {
    selectedExam,
    dailyGoal,
    streak,
    todaySolvedCount,
    language,
    toggleLanguage,
    startQuiz,
    setCurrentTab,
    setCurrentSubView,
    adsInitialized,
    user,
    themeMode,
    setThemeMode,
  } = useApp();

  const theme = useTheme();

  const progressPercent = Math.min(Math.round((todaySolvedCount / dailyGoal) * 100), 100);

  const startDailyQuiz = () => {
    // Choose random category and start quiz of 10 questions
    startQuiz('all', 10);
  };

  const handleQuickAccess = (type: string) => {
    if (type === 'mock') {
      setCurrentTab('quiz');
      setCurrentSubView('mock-test');
    } else if (type === 'current') {
      setCurrentSubView('current-affairs');
    } else if (type === 'bookmark') {
      setCurrentTab('study');
    } else if (type === 'pyq') {
      setCurrentTab('quiz');
      setCurrentSubView('mock-test');
    }
  };

  const displayName = user
    ? (user.displayName || user.email?.split('@')[0] || (language === 'ta' ? 'பயனர்' : 'Aspirant'))
    : (language === 'ta' ? 'விருந்தினர்' : 'Guest');

  const greeting = language === 'ta'
    ? `வணக்கம், ${displayName}! 👋`
    : `Hello, ${displayName}! 👋`;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={styles.header}>
          <View style={styles.welcomeContainer}>
            <ThemedText style={styles.welcomeText} numberOfLines={1} ellipsizeMode="tail">
              {greeting}
            </ThemedText>
            <ThemedText style={styles.examText} themeColor="textSecondary" numberOfLines={1} ellipsizeMode="tail">
              {selectedExam} Aspirant
            </ThemedText>
          </View>

          <View style={styles.headerActionRow}>
            <Pressable
              onPress={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
              style={[styles.themeBtn, { borderColor: theme.primary, backgroundColor: `${theme.primary}10` }]}>
              <CustomIcon
                name={themeMode === 'light' ? 'moon' : 'sunny'}
                size={18}
                color={theme.primary}
              />
            </Pressable>

            <Pressable
              onPress={toggleLanguage}
              style={[styles.langBtn, { borderColor: theme.primary, backgroundColor: `${theme.primary}10` }]}>
              <ThemedText style={[styles.langBtnText, { color: theme.primary }]}>
                {language === 'ta' ? 'தமிழ்' : 'English'}
              </ThemedText>
            </Pressable>
          </View>
        </View>

        {/* Motivational Banner */}
        <ThemedView type="primary" style={[styles.motivationalCard, { backgroundColor: theme.primary }]}>
          <View style={styles.motivationalContent}>
            <ThemedText style={styles.motivationalTitle}>
              {language === 'ta' ? 'முயற்சி திருவினையாக்கும்!' : 'Effort yields success!'}
            </ThemedText>
            <ThemedText style={styles.motivationalSubtitle}>
              {language === 'ta'
                ? 'உங்கள் அரசு அதிகாரி கனவை நனவாக்க தினமும் பயிற்சி செய்யுங்கள்.'
                : 'Practice daily to achieve your dream of becoming a government officer.'}
            </ThemedText>
          </View>
          <CustomIcon name="trophy" size={48} color="#FFF" style={styles.motivationalIcon} />
        </ThemedView>

        {/* Streak & Today's Progress Cards */}
        <View style={styles.statsContainer}>
          <ThemedView type="backgroundElement" style={styles.statCard}>
            <View style={styles.statHeader}>
              <CustomIcon name="flame" size={24} color={theme.warning} />
              <ThemedText style={styles.statTitle}>
                {language === 'ta' ? 'தொடர் நாள்' : 'Streak'}
              </ThemedText>
            </View>
            <ThemedText style={styles.statValue}>
              {streak} {language === 'ta' ? 'நாட்கள்' : 'Days'}
            </ThemedText>
            <ThemedText style={styles.statSubText} themeColor="textSecondary">
              {language === 'ta' ? 'தினமும் படித்து கோப்பையை வெல்!' : 'Keep it up! Keep learning.'}
            </ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.statCard}>
            <View style={styles.statHeader}>
              <CustomIcon name="progress" size={24} color={theme.secondary} />
              <ThemedText style={styles.statTitle}>
                {language === 'ta' ? 'இன்றைய இலக்கு' : "Today's Goal"}
              </ThemedText>
            </View>
            <ThemedText style={styles.statValue}>
              {todaySolvedCount}/{dailyGoal}
            </ThemedText>
            <View style={styles.progressContainer}>
              <View style={[styles.progressBarBg, { backgroundColor: theme.backgroundSelected }]}>
                <View style={[styles.progressBar, { width: `${progressPercent}%`, backgroundColor: theme.secondary }]} />
              </View>
              <ThemedText style={styles.progressPercent}>{progressPercent}%</ThemedText>
            </View>
          </ThemedView>
        </View>

        {/* CTAs */}
        <View style={styles.ctaContainer}>
          <Pressable
            onPress={startDailyQuiz}
            style={[styles.primaryCTA, { backgroundColor: theme.secondary }]}>
            <CustomIcon name="star" size={24} color="#FFF" />
            <View style={styles.ctaTextContainer}>
              <ThemedText style={styles.ctaMainText}>
                {language === 'ta' ? 'தினசரி தேர்வு' : 'Start Daily Quiz'}
              </ThemedText>
              <ThemedText style={styles.ctaSubText}>
                {language === 'ta' ? 'இன்றைய 10 முக்கிய வினாக்கள்' : "Today's 10 important questions"}
              </ThemedText>
            </View>
            <CustomIcon name="arrow" size={20} color="#FFF" />
          </Pressable>

          <Pressable
            onPress={() => setCurrentTab('quiz')}
            style={[styles.secondaryCTA, { borderColor: theme.primary, backgroundColor: `${theme.primary}10` }]}>
            <CustomIcon name="book" size={24} color={theme.primary} />
            <View style={styles.ctaTextContainer}>
              <ThemedText style={[styles.ctaMainTextNative, { color: theme.primary }]}>
                {language === 'ta' ? 'பயிற்சியைத் தொடர்' : 'Continue Learning'}
              </ThemedText>
              <ThemedText style={[styles.ctaSubTextNative, { color: theme.textSecondary }]}>
                {language === 'ta' ? 'பாடவாரியாக வினாக்கள்' : 'Subject-wise quiz prep'}
              </ThemedText>
            </View>
            <CustomIcon name="chevron.right" size={16} color={theme.primary} />
          </Pressable>
        </View>

        {/* Quick Access Section */}
        <View style={styles.quickAccessSection}>
          <ThemedText style={styles.sectionTitle}>
            {language === 'ta' ? 'விரைவு அணுகல்' : 'Quick Access'}
          </ThemedText>

          <View style={styles.grid}>
            <Pressable
              onPress={() => handleQuickAccess('mock')}
              style={({ pressed }) => [styles.gridCard, { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.8 : 1 }]}>
              <CustomIcon name="badge" size={32} color={theme.primary} />
              <ThemedText style={styles.gridCardText}>
                {language === 'ta' ? 'மாதிரித் தேர்வு' : 'Mock Test'}
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => handleQuickAccess('current')}
              style={({ pressed }) => [styles.gridCard, { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.8 : 1 }]}>
              <CustomIcon name="newspaper" size={32} color={theme.primary} />
              <ThemedText style={styles.gridCardText}>
                {language === 'ta' ? 'நடப்பு நிகழ்வுகள்' : 'Current Affairs'}
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => handleQuickAccess('bookmark')}
              style={({ pressed }) => [styles.gridCard, { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.8 : 1 }]}>
              <CustomIcon name="bookmark.fill" size={32} color={theme.primary} />
              <ThemedText style={styles.gridCardText}>
                {language === 'ta' ? 'சேமித்தவை' : 'Bookmarks'}
              </ThemedText>
            </Pressable>

            <Pressable
              onPress={() => handleQuickAccess('pyq')}
              style={({ pressed }) => [styles.gridCard, { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.8 : 1 }]}>
              <CustomIcon name="building.columns" size={32} color={theme.primary} />
              <ThemedText style={styles.gridCardText}>
                {language === 'ta' ? 'முந்தைய தாள்கள்' : 'PYQ papers'}
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {adsInitialized && (
        <View style={styles.adContainer}>
          <BannerAd
            unitId={BANNER_AD_UNIT_ID}
            size={BannerAdSize.BANNER}
            requestOptions={{
              requestNonPersonalizedAdsOnly: true,
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.three,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.three,
    marginTop: Spacing.two,
  },
  welcomeContainer: {
    flex: 1,
    marginRight: Spacing.two,
  },
  headerActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  themeBtn: {
    padding: Spacing.one + 2,
    borderRadius: Spacing.two,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: '800',
  },
  examText: {
    fontSize: 14,
  },
  langBtn: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    borderRadius: Spacing.two,
    borderWidth: 1.5,
  },
  langBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
  motivationalCard: {
    flexDirection: 'row',
    borderRadius: Spacing.four,
    padding: Spacing.three,
    alignItems: 'center',
    marginBottom: Spacing.three,
    justifyContent: 'space-between',
  },
  motivationalContent: {
    flex: 1,
    paddingRight: Spacing.two,
  },
  motivationalTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: Spacing.half,
  },
  motivationalSubtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    lineHeight: 18,
  },
  motivationalIcon: {
    opacity: 0.9,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  statCard: {
    flex: 1,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    marginBottom: Spacing.one,
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: Spacing.half,
  },
  statSubText: {
    fontSize: 11,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  progressPercent: {
    fontSize: 10,
    fontWeight: '700',
  },
  ctaContainer: {
    gap: Spacing.two,
    marginBottom: Spacing.three,
  },
  primaryCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
  ctaTextContainer: {
    flex: 1,
  },
  ctaMainText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '800',
  },
  ctaSubText: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 11,
  },
  secondaryCTA: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1.5,
    gap: Spacing.two,
  },
  ctaMainTextNative: {
    fontSize: 15,
    fontWeight: '800',
  },
  ctaSubTextNative: {
    fontSize: 11,
  },
  quickAccessSection: {
    marginBottom: Spacing.six,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.two,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  gridCard: {
    width: '47.5%',
    aspectRatio: 1.3,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: Spacing.three,
    padding: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  gridCardText: {
    marginTop: Spacing.one,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  adContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.one,
    backgroundColor: 'transparent',
  },
});

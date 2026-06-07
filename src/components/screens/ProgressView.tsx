import React, { useState, useEffect } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';
import { db } from '@/firebaseConfig';
import { collection, getDocs } from 'firebase/firestore';

export default function ProgressView() {
  const { language, accuracy, totalSolvedCount, streak, user, todaySolvedCount, subjectStats } = useApp();
  const theme = useTheme();

  const [weeklyChartData, setWeeklyChartData] = useState<{ day: string; count: number; dateStr: string }[]>([]);

  useEffect(() => {
    const loadWeeklyStats = async () => {
      const daysOfWeekEn = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const daysOfWeekTa = ['ஞா', 'தி', 'செ', 'பு', 'வி', 'வெ', 'ச'];
      
      const last7DaysData = Array.from({ length: 7 }, (_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - (6 - i));
        const dateStr = d.toISOString().split('T')[0];
        const dayLabel = language === 'ta' ? daysOfWeekTa[d.getDay()] : daysOfWeekEn[d.getDay()];
        return { dateStr, day: dayLabel, count: 0 };
      });

      if (user) {
        try {
          const querySnapshot = await getDocs(collection(db, 'users', user.uid, 'dailyStats'));
          const countsMap: Record<string, number> = {};
          querySnapshot.forEach((doc) => {
            countsMap[doc.id] = doc.data().solvedCount || 0;
          });
          
          last7DaysData.forEach((dayData) => {
            if (countsMap[dayData.dateStr] !== undefined) {
              dayData.count = countsMap[dayData.dateStr];
            }
          });
        } catch (error) {
          console.error("Error loading weekly stats:", error);
        }
      } else {
        // Guest mode
        const todayStr = new Date().toISOString().split('T')[0];
        last7DaysData.forEach((dayData) => {
          if (dayData.dateStr === todayStr) {
            dayData.count = todaySolvedCount;
          }
        });
      }
      setWeeklyChartData(last7DaysData);
    };
    
    loadWeeklyStats();
  }, [user, language, todaySolvedCount]);

  const maxCount = Math.max(...weeklyChartData.map((d) => d.count), 1);

  const subjectPerformance = Object.entries(subjectStats).map(([subjId, stats]) => {
    const acc = stats.solved > 0 ? Math.round((stats.correct / stats.solved) * 100) : 0;
    const names: Record<string, { en: string; ta: string }> = {
      tamil: { en: 'General Tamil', ta: 'பொதுத் தமிழ்' },
      history: { en: 'History of India', ta: 'இந்திய வரலாறு' },
      polity: { en: 'Indian Polity', ta: 'இந்திய ஆட்சியியல்' },
      geography: { en: 'Geography', ta: 'புவியியல்' },
      science: { en: 'General Science', ta: 'பொது அறிவியல்' },
      economy: { en: 'Indian Economy', ta: 'இந்தியப் பொருளாதாரம்' },
      current_affairs: { en: 'Current Affairs', ta: 'நடப்பு நிகழ்வுகள்' },
    };
    const nameObj = names[subjId] || { en: subjId, ta: subjId };
    return {
      id: subjId,
      name: language === 'ta' ? nameObj.ta : nameObj.en,
      accuracy: acc,
      solved: stats.solved,
    };
  });

  const strongSubjects = subjectPerformance.filter(s => s.accuracy >= 70 && s.solved > 0);
  const weakSubjects = subjectPerformance.filter(s => s.accuracy < 70 && s.solved > 0);

  const dynamicAchievements = [
    {
      id: "streak_3",
      titleTa: "தொடர் நாயகன் (3 நாட்கள்)",
      titleEn: "Streak Master (3 Days)",
      descriptionTa: "தொடர்ந்து 3 நாட்கள் படித்துப் பயிற்சி செய்தமைக்காக.",
      descriptionEn: "For studying and practicing 3 days in a row.",
      icon: "flame.fill" as const,
      unlocked: streak >= 3,
    },
    {
      id: "first_100",
      titleTa: "சதமடித்தவர்",
      titleEn: "Centurion",
      descriptionTa: "100 கேள்விகளுக்குப் பதிலளித்தமைக்காக.",
      descriptionEn: "For solving 100 questions.",
      icon: "trophy.fill" as const,
      unlocked: totalSolvedCount >= 100,
    },
    {
      id: "perfect_score",
      titleTa: "துல்லிய திலகம்",
      titleEn: "Perfect Scorer",
      descriptionTa: "100% துல்லியமாக விடையளித்தமைக்காக.",
      descriptionEn: "For achieving 100% accuracy with at least 10 solved questions.",
      icon: "star.circle.fill" as const,
      unlocked: accuracy === 100 && totalSolvedCount >= 10,
    },
    {
      id: "mock_champ",
      titleTa: "முழுத்தேர்வு வீரன்",
      titleEn: "Mock Champion",
      descriptionTa: "ஏதேனும் ஒரு வினாடி வினாவை முடித்தமைக்காக.",
      descriptionEn: "For successfully completing a practice session.",
      icon: "checkmark.seal.fill" as const,
      unlocked: totalSolvedCount > 0,
    },
  ];


  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          {language === 'ta' ? 'எனது முன்னேற்றம்' : 'My Progress'}
        </ThemedText>
        <ThemedText style={styles.subtitle} themeColor="textSecondary">
          {language === 'ta' ? 'உங்களது கற்றல் புள்ளிவிவரங்கள்' : 'Track your preparation analytics'}
        </ThemedText>
      </View>

      <View style={styles.content}>
        {/* Core Stats Overview */}
        <View style={styles.statsOverviewRow}>
          <ThemedView type="backgroundElement" style={styles.statBox}>
            <ThemedText style={styles.statLabel}>{language === 'ta' ? 'மொத்த கேள்விகள்' : 'Solved'}</ThemedText>
            <ThemedText style={styles.statVal}>{totalSolvedCount}</ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.statBox}>
            <ThemedText style={styles.statLabel}>{language === 'ta' ? 'துல்லியம்' : 'Accuracy'}</ThemedText>
            <ThemedText style={[styles.statVal, { color: theme.secondary }]}>{accuracy}%</ThemedText>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.statBox}>
            <ThemedText style={styles.statLabel}>{language === 'ta' ? 'தொடர் நாள்' : 'Streak'}</ThemedText>
            <ThemedText style={[styles.statVal, { color: theme.warning }]}>{streak}</ThemedText>
          </ThemedView>
        </View>

        {/* Weekly Chart */}
        <ThemedView type="backgroundElement" style={styles.chartCard}>
          <ThemedText style={styles.cardTitle}>
            {language === 'ta' ? 'வாராந்திர செயல்பாடு' : 'Weekly Solved Questions'}
          </ThemedText>
          <View style={styles.chartContainer}>
            {weeklyChartData.map((data, idx) => {
              const heightPercent = maxCount > 0 ? (data.count / maxCount) * 80 : 0;
              return (
                <View key={idx} style={styles.chartColumn}>
                  <View style={styles.barWrapper}>
                    <View
                      style={[
                        styles.bar,
                        {
                          height: `${heightPercent}%`,
                          backgroundColor: idx === 5 ? theme.primary : theme.secondary,
                        },
                      ]}
                    />
                    <ThemedText style={styles.barLabel}>{data.count}</ThemedText>
                  </View>
                  <ThemedText style={styles.dayLabel}>{data.day}</ThemedText>
                </View>
              );
            })}
          </View>
        </ThemedView>

        {/* Strong / Weak Subjects */}
        <View style={styles.subjectStatsRow}>
          <ThemedView type="backgroundElement" style={styles.subjectCard}>
            <View style={styles.subjectHeader}>
              <ThemedText style={[styles.subjectTitle, { color: '#059669' }]}>
                {language === 'ta' ? '💪 வலிமையானவை' : '💪 Strong Subjects'}
              </ThemedText>
            </View>
            {strongSubjects.length === 0 ? (
              <ThemedText style={styles.emptySubjText} themeColor="textSecondary">
                {language === 'ta' ? 'விவரங்கள் இல்லை (துல்லியம் >= 70%)' : 'No data yet (Accuracy >= 70%)'}
              </ThemedText>
            ) : (
              strongSubjects.map((s) => (
                <View key={s.id} style={styles.subjectItem}>
                  <ThemedText style={styles.subjName}>{s.name}</ThemedText>
                  <ThemedText style={styles.subjScore}>{s.accuracy}%</ThemedText>
                </View>
              ))
            )}
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.subjectCard}>
            <View style={styles.subjectHeader}>
              <ThemedText style={[styles.subjectTitle, { color: '#DC2626' }]}>
                {language === 'ta' ? '⚠️ கூடுதல் கவனம் தேவை' : '⚠️ Focus Needed'}
              </ThemedText>
            </View>
            {weakSubjects.length === 0 ? (
              <ThemedText style={styles.emptySubjText} themeColor="textSecondary">
                {language === 'ta' ? 'விவரங்கள் இல்லை (துல்லியம் < 70%)' : 'No data yet (Accuracy < 70%)'}
              </ThemedText>
            ) : (
              weakSubjects.map((s) => (
                <View key={s.id} style={styles.subjectItem}>
                  <ThemedText style={styles.subjName}>{s.name}</ThemedText>
                  <ThemedText style={styles.subjScore}>{s.accuracy}%</ThemedText>
                </View>
              ))
            )}
          </ThemedView>
        </View>

        {/* Achievements Badge Section */}
        <View style={styles.badgeSection}>
          <ThemedText style={styles.sectionTitle}>
            {language === 'ta' ? 'சாதனைப் பதக்கங்கள்' : 'Achievement Badges'}
          </ThemedText>
          <View style={styles.badgeGrid}>
            {dynamicAchievements.map((badge) => (
              <ThemedView
                key={badge.id}
                type="backgroundElement"
                style={[styles.badgeCard, !badge.unlocked && { opacity: 0.5 }]}>
                <CustomIcon
                  name={badge.icon as any}
                  size={36}
                  color={badge.unlocked ? theme.warning : theme.textSecondary}
                />
                <ThemedText style={styles.badgeTitle}>
                  {language === 'ta' ? badge.titleTa : badge.titleEn}
                </ThemedText>
                <ThemedText style={styles.badgeDesc} themeColor="textSecondary">
                  {language === 'ta' ? badge.descriptionTa : badge.descriptionEn}
                </ThemedText>
              </ThemedView>
            ))}
          </View>
        </View>
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginTop: Spacing.two,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: Spacing.half,
  },
  subtitle: {
    fontSize: 14,
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  statsOverviewRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  statBox: {
    flex: 1,
    padding: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  statLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 4,
  },
  statVal: {
    fontSize: 22,
    fontWeight: '900',
  },
  chartCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: Spacing.three,
  },
  chartContainer: {
    flexDirection: 'row',
    height: 140,
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.one,
  },
  chartColumn: {
    alignItems: 'center',
    width: '12%',
  },
  barWrapper: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    width: '100%',
    gap: 4,
  },
  bar: {
    width: '70%',
    borderRadius: 4,
    minHeight: 4,
  },
  barLabel: {
    fontSize: 9,
    fontWeight: '700',
  },
  dayLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 6,
  },
  subjectStatsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  subjectCard: {
    flex: 1,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  subjectHeader: {
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.03)',
    paddingBottom: 6,
    marginBottom: 8,
  },
  subjectTitle: {
    fontSize: 12,
    fontWeight: '800',
  },
  subjectItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  subjName: {
    fontSize: 12,
    fontWeight: '500',
  },
  subjScore: {
    fontSize: 12,
    fontWeight: '700',
  },
  emptySubjText: {
    fontSize: 11,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 8,
  },
  badgeSection: {
    marginTop: Spacing.one,
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  badgeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  badgeCard: {
    width: '47.5%',
    borderRadius: Spacing.three,
    padding: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    minHeight: 120,
  },
  badgeTitle: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 6,
    textAlign: 'center',
  },
  badgeDesc: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 2,
  },
});

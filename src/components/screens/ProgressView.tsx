import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { ACHIEVEMENTS } from '@/constants/mockData';
import { CustomIcon } from '../ui/CustomIcon';

export default function ProgressView() {
  const { language, accuracy, totalSolvedCount, streak } = useApp();
  const theme = useTheme();

  const weeklyChartData = [
    { day: language === 'ta' ? 'தி' : 'M', count: 12 },
    { day: language === 'ta' ? 'செ' : 'T', count: 25 },
    { day: language === 'ta' ? 'பு' : 'W', count: 10 },
    { day: language === 'ta' ? 'வி' : 'T', count: 32 },
    { day: language === 'ta' ? 'வெ' : 'F', count: 18 },
    { day: language === 'ta' ? 'ச' : 'S', count: 40 },
    { day: language === 'ta' ? 'ஞா' : 'S', count: 5 },
  ];

  const maxCount = Math.max(...weeklyChartData.map((d) => d.count));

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
            <View style={styles.subjectItem}>
              <ThemedText style={styles.subjName}>{language === 'ta' ? 'பொதுத் தமிழ்' : 'General Tamil'}</ThemedText>
              <ThemedText style={styles.subjScore}>92%</ThemedText>
            </View>
            <View style={styles.subjectItem}>
              <ThemedText style={styles.subjName}>{language === 'ta' ? 'இந்திய ஆட்சியியல்' : 'Indian Polity'}</ThemedText>
              <ThemedText style={styles.subjScore}>85%</ThemedText>
            </View>
          </ThemedView>

          <ThemedView type="backgroundElement" style={styles.subjectCard}>
            <View style={styles.subjectHeader}>
              <ThemedText style={[styles.subjectTitle, { color: '#DC2626' }]}>
                {language === 'ta' ? '⚠️ கூடுதல் கவனம் தேவை' : '⚠️ Focus Needed'}
              </ThemedText>
            </View>
            <View style={styles.subjectItem}>
              <ThemedText style={styles.subjName}>{language === 'ta' ? 'பொது அறிவியல்' : 'General Science'}</ThemedText>
              <ThemedText style={styles.subjScore}>61%</ThemedText>
            </View>
            <View style={styles.subjectItem}>
              <ThemedText style={styles.subjName}>{language === 'ta' ? 'பொருளாதாரம்' : 'Indian Economy'}</ThemedText>
              <ThemedText style={styles.subjScore}>54%</ThemedText>
            </View>
          </ThemedView>
        </View>

        {/* Achievements Badge Section */}
        <View style={styles.badgeSection}>
          <ThemedText style={styles.sectionTitle}>
            {language === 'ta' ? 'சாதனைப் பதக்கங்கள்' : 'Achievement Badges'}
          </ThemedText>
          <View style={styles.badgeGrid}>
            {ACHIEVEMENTS.map((badge) => (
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

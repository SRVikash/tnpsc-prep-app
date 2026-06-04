import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { SUBJECT_CATEGORIES } from '@/constants/mockData';
import { CustomIcon } from '../ui/CustomIcon';

export default function QuizView() {
  const { language, startQuiz, setCurrentSubView } = useApp();
  const theme = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          {language === 'ta' ? 'பயிற்சித் தேர்வுகள்' : 'Practice Quizzes'}
        </ThemedText>
        <ThemedText style={styles.subtitle} themeColor="textSecondary">
          {language === 'ta'
            ? 'அரசுத் தேர்வில் வெற்றி பெற பாடவாரியாகப் பயிற்சி செய்க'
            : 'Practice subject-wise to succeed in the exam'}
        </ThemedText>
      </View>

      {/* Gamification Banner Link */}
      <Pressable
        onPress={() => setCurrentSubView('daily-challenge')}
        style={[styles.challengeBanner, { backgroundColor: `${theme.warning}15`, borderColor: theme.warning }]}>
        <CustomIcon name="flame" size={32} color={theme.warning} />
        <View style={styles.bannerText}>
          <ThemedText style={[styles.bannerTitle, { color: theme.warning === '#F59E0B' ? '#B45309' : theme.warning }]}>
            {language === 'ta' ? 'தினசரி சவால் (10 வினாக்கள்)' : 'Daily Challenge (10 Questions)'}
          </ThemedText>
          <ThemedText style={styles.bannerSubtitle} themeColor="textSecondary">
            {language === 'ta' ? 'சவாலை முடித்து புள்ளிகள் பெற்று தரவரிசையை உயர்த்து!' : 'Complete the challenge, earn points & level up!'}
          </ThemedText>
        </View>
        <CustomIcon name="chevron.right" size={16} color={theme.warning} />
      </Pressable>

      {/* Categories Grid */}
      <View style={styles.section}>
        <ThemedText style={styles.sectionTitle}>
          {language === 'ta' ? 'பாடப்பிரிவுகள்' : 'Subjects'}
        </ThemedText>
        <View style={styles.grid}>
          {SUBJECT_CATEGORIES.map((cat) => (
            <Pressable
              key={cat.id}
              onPress={() => startQuiz(cat.id, 10)}
              style={({ pressed }) => [
                styles.card,
                {
                  backgroundColor: theme.backgroundElement,
                  borderColor: pressed ? theme.primary : 'rgba(0,0,0,0.03)',
                },
              ]}>
              <View style={[styles.iconBg, { backgroundColor: `${cat.color}15` }]}>
                <CustomIcon name={cat.iconName as any} size={24} color={cat.color} />
              </View>

              <ThemedText style={styles.cardName}>
                {language === 'ta' ? cat.nameTa : cat.nameEn}
              </ThemedText>

              <View style={styles.metaRow}>
                <ThemedText style={styles.metaText} themeColor="textSecondary">
                  {cat.questionCount} {language === 'ta' ? 'வினாக்கள்' : 'Questions'}
                </ThemedText>
                <View
                  style={[
                    styles.diffBadge,
                    {
                      backgroundColor:
                        cat.difficultyEn === 'Easy'
                          ? '#10B98115'
                          : cat.difficultyEn === 'Medium'
                          ? '#F59E0B15'
                          : '#EF444415',
                    },
                  ]}>
                  <ThemedText
                    style={[
                      styles.diffBadgeText,
                      {
                        color:
                          cat.difficultyEn === 'Easy'
                            ? '#059669'
                            : cat.difficultyEn === 'Medium'
                            ? '#D97706'
                            : '#DC2626',
                      },
                    ]}>
                    {language === 'ta' ? cat.difficultyTa : cat.difficultyEn}
                  </ThemedText>
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Mock Test Card Banner */}
      <Pressable
        onPress={() => setCurrentSubView('mock-test')}
        style={[styles.mockBanner, { backgroundColor: theme.primary }]}>
        <View style={styles.mockText}>
          <ThemedText style={styles.mockTitle}>
            {language === 'ta' ? 'முழு நீள மாதிரித் தேர்வு' : 'Full Length Mock Tests'}
          </ThemedText>
          <ThemedText style={styles.mockSubtitle}>
            {language === 'ta'
              ? '200 வினாக்கள் • 3 மணிநேரம் • அசல் தேர்வு போன்ற சூழல்'
              : '200 Questions • 3 Hours • Real Exam Experience'}
          </ThemedText>
        </View>
        <View style={styles.mockButton}>
          <ThemedText style={styles.mockButtonText}>{language === 'ta' ? 'தொடங்கு' : 'Start'}</ThemedText>
        </View>
      </Pressable>

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.three,
  },
  header: {
    marginBottom: Spacing.three,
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
  challengeBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1.5,
    marginBottom: Spacing.three,
    gap: Spacing.two,
  },
  bannerText: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  bannerSubtitle: {
    fontSize: 11,
    marginTop: 2,
  },
  section: {
    marginBottom: Spacing.three,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.two,
  },
  grid: {
    gap: Spacing.two,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1.5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  iconBg: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardName: {
    fontSize: 15,
    fontWeight: '700',
    flex: 1,
  },
  metaRow: {
    alignItems: 'flex-end',
    gap: 4,
  },
  metaText: {
    fontSize: 11,
  },
  diffBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  diffBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  mockBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    marginTop: Spacing.one,
    justifyContent: 'space-between',
  },
  mockText: {
    flex: 1,
    paddingRight: Spacing.two,
  },
  mockTitle: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  mockSubtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
    marginTop: 2,
  },
  mockButton: {
    backgroundColor: '#FFF',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.two,
  },
  mockButtonText: {
    color: '#1E3A8A',
    fontWeight: '700',
    fontSize: 13,
  },
});

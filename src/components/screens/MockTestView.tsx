import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { MOCK_TESTS } from '@/constants/mockData';
import { CustomIcon } from '../ui/CustomIcon';

export default function MockTestView() {
  const { language, startQuiz, setCurrentSubView } = useApp();
  const theme = useTheme();

  const handleStartMock = (mockId: string) => {
    // Standard mock test with 10 questions for instant practicing
    startQuiz('all', 10, false, mockId);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header bar */}
      <View style={styles.topRow}>
        <Pressable onPress={() => setCurrentSubView(null)} style={styles.backBtn}>
          <ThemedText style={{ fontSize: 24 }}>❮</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>
          {language === 'ta' ? 'மாதிரித் தேர்வுகள்' : 'Mock Tests'}
        </ThemedText>
      </View>

      <View style={styles.content}>
        <ThemedText style={styles.subtitle} themeColor="textSecondary">
          {language === 'ta'
            ? 'முந்தைய ஆண்டு தாள்கள் மற்றும் மாதிரித் தேர்வுகளை அசல் தேர்வு போன்ற சூழலில் எழுதிப் பழகுங்கள்.'
            : 'Practice previous year papers and simulated exams in a timed, exam-like environment.'}
        </ThemedText>

        {MOCK_TESTS.map((test) => (
          <ThemedView key={test.id} type="backgroundElement" style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.badge, { backgroundColor: test.isPYQ ? `${theme.primary}10` : `${theme.secondary}10` }]}>
                <ThemedText style={[styles.badgeText, { color: test.isPYQ ? theme.primary : theme.secondary }]}>
                  {test.isPYQ
                    ? (language === 'ta' ? `முந்தைய வினாத்தாள் (${test.year})` : `PYQ (${test.year})`)
                    : (language === 'ta' ? 'மாதிரித் தேர்வு' : 'Model Test')}
                </ThemedText>
              </View>
            </View>

            <ThemedText style={styles.cardTitle}>
              {language === 'ta' ? test.titleTa : test.titleEn}
            </ThemedText>

            <ThemedText style={styles.cardDesc} themeColor="textSecondary">
              {language === 'ta' ? test.descriptionTa : test.descriptionEn}
            </ThemedText>

            {/* Test Details */}
            <View style={styles.metaRow}>
              <View style={styles.metaCol}>
                <ThemedText style={styles.metaLabel}>{language === 'ta' ? 'வினாக்கள்' : 'Questions'}</ThemedText>
                <ThemedText style={styles.metaVal}>{test.questionsCount}</ThemedText>
              </View>
              <View style={styles.metaCol}>
                <ThemedText style={styles.metaLabel}>{language === 'ta' ? 'கால அளவு' : 'Duration'}</ThemedText>
                <ThemedText style={styles.metaVal}>{test.durationMins} {language === 'ta' ? 'நிமிடங்கள்' : 'Mins'}</ThemedText>
              </View>
            </View>

            <Pressable onPress={() => handleStartMock(test.id)} style={[styles.startBtn, { backgroundColor: theme.primary }]}>
              <ThemedText style={styles.startBtnText}>
                {language === 'ta' ? 'தேர்வை எழுதுக' : 'Start Test'}
              </ThemedText>
            </Pressable>
          </ThemedView>
        ))}
      </View>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginTop: Spacing.two,
    gap: Spacing.three,
  },
  backBtn: {
    padding: Spacing.one,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginBottom: Spacing.one,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    gap: Spacing.two,
  },
  cardHeader: {
    flexDirection: 'row',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '800',
  },
  cardDesc: {
    fontSize: 12,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    gap: Spacing.four,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.02)',
    paddingTop: Spacing.two,
  },
  metaCol: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaLabel: {
    fontSize: 12,
    color: '#64748B',
  },
  metaVal: {
    fontSize: 12,
    fontWeight: '700',
  },
  startBtn: {
    height: 48,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  startBtnText: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

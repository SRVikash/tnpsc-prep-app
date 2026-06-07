import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';

export default function ReviewView() {
  const { activeQuizQuestions, activeQuizAnswers, activeQuizScore, quitQuiz, language } = useApp();
  const theme = useTheme();

  const total = activeQuizQuestions.length;
  const percentage = Math.round((activeQuizScore / total) * 100);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          {language === 'ta' ? 'தேர்வு முடிவுகள்' : 'Quiz Results'}
        </ThemedText>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {/* Score Card */}
        <ThemedView type="backgroundElement" style={styles.scoreCard}>
          <ThemedText style={styles.scoreTitle}>
            {percentage >= 70 ? (language === 'ta' ? 'அருமை! 🎉' : 'Great Job! 🎉') : (language === 'ta' ? 'முயற்சி செய்! 👍' : 'Keep Practicing! 👍')}
          </ThemedText>
          <View style={styles.circleScore}>
            <ThemedText style={styles.scoreNum}>{activeQuizScore}</ThemedText>
            <ThemedText style={styles.scoreDenom}>/ {total}</ThemedText>
          </View>
          <ThemedText style={styles.scorePercent} themeColor="textSecondary">
            {percentage}% {language === 'ta' ? 'சரியான விடைகள்' : 'Accuracy'}
          </ThemedText>
        </ThemedView>

        {/* Detailed Questions Review List */}
        <ThemedText style={styles.sectionTitle}>
          {language === 'ta' ? 'விளக்கமான விடைகள்' : 'Detailed Explanations'}
        </ThemedText>

        {activeQuizQuestions.map((q, idx) => {
          const selectedIdx = activeQuizAnswers[idx];
          const isCorrect = selectedIdx === q.correctOptionIndex;

          return (
            <ThemedView key={q.id} type="backgroundElement" style={styles.reviewCard}>
              <View style={styles.cardHeader}>
                <View style={[styles.numBadge, { backgroundColor: theme.backgroundSelected }]}>
                  <ThemedText style={styles.numText}>{idx + 1}</ThemedText>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    { backgroundColor: isCorrect ? `${theme.success}15` : `${theme.danger}15` },
                  ]}>
                  <ThemedText style={[styles.statusText, { color: isCorrect ? theme.success : theme.danger }]}>
                    {isCorrect ? (language === 'ta' ? 'சரி' : 'Correct') : (language === 'ta' ? 'தவறு' : 'Incorrect')}
                  </ThemedText>
                </View>
              </View>

              {/* Question Text */}
              {language === 'bilingual' ? (
                <View style={{ gap: Spacing.one }}>
                  <ThemedText style={styles.questionText}>{q.questionTa}</ThemedText>
                  <ThemedText style={[styles.questionText, { fontWeight: '500', opacity: 0.9, marginTop: 2 }]}>{q.questionEn}</ThemedText>
                </View>
              ) : (
                <ThemedText style={styles.questionText}>
                  {language === 'ta' ? q.questionTa : q.questionEn}
                </ThemedText>
              )}

              {/* Options Status */}
              <View style={styles.optionsStatusList}>
                {q.optionsTa.map((optTa, optIdx) => {
                  const optEn = q.optionsEn[optIdx];
                  const isUserSelected = selectedIdx === optIdx;
                  const isCorrectOpt = q.correctOptionIndex === optIdx;

                  let cardBg = 'transparent';
                  let borderCol = 'transparent';

                  if (isCorrectOpt) {
                    cardBg = `${theme.success}10`;
                    borderCol = theme.success;
                  } else if (isUserSelected && !isCorrectOpt) {
                    cardBg = `${theme.danger}10`;
                    borderCol = theme.danger;
                  }

                  return (
                    <View
                      key={optIdx}
                      style={[
                        styles.reviewOption,
                        {
                          backgroundColor: cardBg,
                          borderColor: borderCol || 'rgba(0,0,0,0.03)',
                          borderWidth: borderCol ? 1.5 : 1,
                        },
                      ]}>
                      <ThemedText style={styles.optionChar}>{String.fromCharCode(65 + optIdx)}. </ThemedText>
                      {language === 'bilingual' ? (
                        <View style={{ flex: 1, gap: 2 }}>
                          <ThemedText style={styles.optionVal}>{optTa}</ThemedText>
                          <ThemedText style={[styles.optionVal, { fontSize: 13, opacity: 0.8 }]}>{optEn}</ThemedText>
                        </View>
                      ) : (
                        <ThemedText style={styles.optionVal}>
                          {language === 'ta' ? optTa : optEn}
                        </ThemedText>
                      )}
                      {isCorrectOpt && <ThemedText style={{ marginLeft: 'auto', color: theme.success }}>✓</ThemedText>}
                      {isUserSelected && !isCorrectOpt && <ThemedText style={{ marginLeft: 'auto', color: theme.danger }}>✗</ThemedText>}
                    </View>
                  );
                })}
              </View>

              {/* Explanation section */}
              <View style={[styles.explanationBox, { backgroundColor: theme.background }]}>
                <ThemedText style={styles.explanationTitle}>
                  {language === 'ta' ? 'விளக்கம் (Explanation):' : 'Explanation:'}
                </ThemedText>
                {language === 'bilingual' ? (
                  <View style={{ gap: 4 }}>
                    <ThemedText style={styles.explanationText}>{q.explanationTa}</ThemedText>
                    <ThemedText style={[styles.explanationText, { opacity: 0.8, marginTop: 2 }]}>{q.explanationEn}</ThemedText>
                  </View>
                ) : (
                  <ThemedText style={styles.explanationText}>
                    {language === 'ta' ? q.explanationTa : q.explanationEn}
                  </ThemedText>
                )}
              </View>
            </ThemedView>
          );
        })}
      </ScrollView>

      {/* Continue CTA */}
      <View style={[styles.footer, { borderTopColor: theme.backgroundSelected, backgroundColor: theme.backgroundElement }]}>
        <Pressable onPress={quitQuiz} style={[styles.btn, { backgroundColor: theme.primary }]}>
          <ThemedText style={styles.btnText}>{language === 'ta' ? 'தொடர்க' : 'Continue'}</ThemedText>
        </Pressable>
      </View>
    </View>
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
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  scoreCard: {
    alignItems: 'center',
    borderRadius: Spacing.three,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  scoreTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: Spacing.two,
  },
  circleScore: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: Spacing.one,
  },
  scoreNum: {
    fontSize: 48,
    fontWeight: '900',
    color: '#1E3A8A',
  },
  scoreDenom: {
    fontSize: 20,
    fontWeight: '700',
    color: '#64748B',
    marginLeft: 4,
  },
  scorePercent: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: Spacing.one,
  },
  reviewCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  numBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numText: {
    fontSize: 12,
    fontWeight: '700',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  questionText: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 22,
  },
  optionsStatusList: {
    gap: Spacing.one,
  },
  reviewOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.two,
    minHeight: 48,
  },
  optionChar: {
    fontSize: 14,
    fontWeight: '700',
  },
  optionVal: {
    fontSize: 14,
    flex: 1,
  },
  explanationBox: {
    padding: Spacing.three,
    borderRadius: Spacing.two,
    marginTop: Spacing.one,
  },
  explanationTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 4,
  },
  explanationText: {
    fontSize: 13,
    lineHeight: 20,
  },
  footer: {
    padding: Spacing.three,
    borderTopWidth: 1,
  },
  btn: {
    height: 52,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

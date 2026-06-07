import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';

export default function QuestionView() {
  const {
    activeQuizQuestions,
    activeQuizAnswers,
    activeQuizCurrentIndex,
    activeQuizTimeRemaining,
    selectQuizOption,
    nextQuestion,
    prevQuestion,
    submitQuiz,
    quitQuiz,
    toggleBookmark,
    isBookmarked,
    language,
  } = useApp();

  const theme = useTheme();

  if (activeQuizQuestions.length === 0) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: theme.background }]}>
        <ThemedText>{language === 'ta' ? 'வினாக்கள் ஏற்றப்படுகின்றன...' : 'Loading questions...'}</ThemedText>
      </View>
    );
  }

  const currentQuestion = activeQuizQuestions[activeQuizCurrentIndex];
  const selectedOption = activeQuizAnswers[activeQuizCurrentIndex];
  const isFirst = activeQuizCurrentIndex === 0;
  const isLast = activeQuizCurrentIndex === activeQuizQuestions.length - 1;

  // Format timer
  const minutes = Math.floor(activeQuizTimeRemaining / 60);
  const seconds = activeQuizTimeRemaining % 60;
  const timerStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const isQuestionBookmarked = isBookmarked(currentQuestion.id);

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Quiz Top bar */}
      <View style={styles.topBar}>
        <Pressable onPress={quitQuiz} style={styles.iconButton}>
          <ThemedText style={{ fontSize: 20 }}>✕</ThemedText>
        </Pressable>

        <View style={styles.timerCard}>
          <CustomIcon name="timer" size={16} color={activeQuizTimeRemaining < 60 ? theme.danger : theme.text} />
          <ThemedText
            style={[
              styles.timerText,
              { color: activeQuizTimeRemaining < 60 ? theme.danger : theme.text, fontWeight: '700' },
            ]}>
            {timerStr}
          </ThemedText>
        </View>

        <Pressable onPress={() => toggleBookmark(currentQuestion.id)} style={styles.iconButton}>
          <CustomIcon
            name={isQuestionBookmarked ? 'bookmark.fill' : 'bookmark'}
            size={20}
            color={isQuestionBookmarked ? theme.warning : theme.text}
          />
        </Pressable>
      </View>

      {/* Progress Indicator */}
      <View style={styles.progressContainer}>
        <View style={styles.progressTextRow}>
          <ThemedText style={styles.progressText}>
            {language === 'ta' ? 'வினா' : 'Question'} {activeQuizCurrentIndex + 1} / {activeQuizQuestions.length}
          </ThemedText>
          <ThemedText style={styles.progressText} themeColor="textSecondary">
            {Math.round(((activeQuizCurrentIndex + 1) / activeQuizQuestions.length) * 100)}%
          </ThemedText>
        </View>
        <View style={[styles.progressBarBg, { backgroundColor: theme.backgroundSelected }]}>
          <View
            style={[
              styles.progressBar,
              {
                width: `${((activeQuizCurrentIndex + 1) / activeQuizQuestions.length) * 100}%`,
                backgroundColor: theme.primary,
              },
            ]}
          />
        </View>
      </View>

      <ScrollView style={styles.contentScroll} contentContainerStyle={styles.scrollContent}>
        {/* The Question */}
        <ThemedView type="backgroundElement" style={styles.questionCard}>
          {language === 'bilingual' ? (
            <View style={{ gap: Spacing.two }}>
              <ThemedText style={styles.questionText}>{currentQuestion.questionTa}</ThemedText>
              <ThemedText style={[styles.questionText, { fontWeight: '500', opacity: 0.9, marginTop: Spacing.one }]}>
                {currentQuestion.questionEn}
              </ThemedText>
            </View>
          ) : (
            <ThemedText style={styles.questionText}>
              {language === 'ta' ? currentQuestion.questionTa : currentQuestion.questionEn}
            </ThemedText>
          )}
        </ThemedView>

        {/* The Options */}
        <View style={styles.optionsList}>
          {currentQuestion.optionsTa.map((optTa, index) => {
            const optEn = currentQuestion.optionsEn[index];
            const isSelected = selectedOption === index;

            return (
              <Pressable
                key={index}
                onPress={() => selectQuizOption(index)}
                style={[
                  styles.optionCard,
                  {
                    backgroundColor: isSelected ? `${theme.primary}10` : theme.backgroundElement,
                    borderColor: isSelected ? theme.primary : 'rgba(0,0,0,0.03)',
                    borderWidth: isSelected ? 2 : 1.5,
                  },
                ]}>
                <View
                  style={[
                    styles.optionBadge,
                    {
                      backgroundColor: isSelected ? theme.primary : theme.backgroundSelected,
                    },
                  ]}>
                  <ThemedText style={[styles.optionBadgeText, { color: isSelected ? '#FFF' : theme.text }]}>
                    {String.fromCharCode(65 + index)}
                  </ThemedText>
                </View>
                <View style={styles.optionTextContainer}>
                  {language === 'bilingual' ? (
                    <View style={{ gap: 2 }}>
                      <ThemedText style={[styles.optionText, { fontWeight: isSelected ? '700' : '500' }]}>
                        {optTa}
                      </ThemedText>
                      <ThemedText style={[styles.optionText, { fontSize: 13, opacity: 0.8 }]}>
                        {optEn}
                      </ThemedText>
                    </View>
                  ) : (
                    <ThemedText style={[styles.optionText, { fontWeight: isSelected ? '700' : '500' }]}>
                      {language === 'ta' ? optTa : optEn}
                    </ThemedText>
                  )}
                </View>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>

      {/* Navigation Footer */}
      <View style={[styles.footer, { borderTopColor: theme.backgroundSelected, backgroundColor: theme.backgroundElement }]}>
        <Pressable
          onPress={prevQuestion}
          disabled={isFirst}
          style={[
            styles.footerBtn,
            {
              backgroundColor: theme.background,
              opacity: isFirst ? 0.4 : 1,
              borderColor: theme.backgroundSelected,
              borderWidth: 1.5,
            },
          ]}>
          <ThemedText style={[styles.footerBtnText, { color: theme.text }]}>
            {language === 'ta' ? 'முந்தைய' : 'Prev'}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={isLast ? submitQuiz : nextQuestion}
          style={[styles.footerBtn, { backgroundColor: isLast ? theme.success : theme.primary }]}>
          <ThemedText style={[styles.footerBtnText, { color: '#FFF', fontWeight: '700' }]}>
            {isLast
              ? language === 'ta'
                ? 'சமர்ப்பி'
                : 'Submit'
              : language === 'ta'
              ? 'அடுத்து'
              : 'Next'}
          </ThemedText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginTop: Spacing.two,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.one,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.08)',
  },
  timerText: {
    fontSize: 14,
  },
  progressContainer: {
    paddingHorizontal: Spacing.three,
    paddingBottom: Spacing.two,
  },
  progressTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.one,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
  },
  progressBarBg: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: 3,
  },
  contentScroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  questionCard: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  questionText: {
    fontSize: 17,
    lineHeight: 26,
    fontWeight: '700',
  },
  optionsList: {
    gap: Spacing.two,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
    gap: Spacing.three,
    minHeight: 64,
  },
  optionBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  optionBadgeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionText: {
    fontSize: 15,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    padding: Spacing.three,
    borderTopWidth: 1,
    gap: Spacing.two,
  },
  footerBtn: {
    flex: 1,
    height: 52,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerBtnText: {
    fontSize: 15,
  },
});

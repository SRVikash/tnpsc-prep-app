import React, { useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { STUDY_NOTES, QUESTIONS } from '@/constants/mockData';
import { CustomIcon } from '../ui/CustomIcon';

export default function StudyView() {
  const { language, bookmarkedQuestionIds, toggleBookmark } = useApp();
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState<'notes' | 'facts' | 'bookmarks'>('notes');

  const filteredBookmarks = QUESTIONS.filter((q) => bookmarkedQuestionIds.includes(q.id));

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header bar */}
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          {language === 'ta' ? 'பாடக் குறிப்புகள்' : 'Study Center'}
        </ThemedText>
        <ThemedText style={styles.subtitle} themeColor="textSecondary">
          {language === 'ta'
            ? 'முக்கியக் குறிப்புகள் மற்றும் சேமித்த வினாக்கள்'
            : 'Important revision materials and bookmarks'}
        </ThemedText>
      </View>

      {/* Internal Tabs */}
      <View style={[styles.tabBar, { borderBottomColor: theme.backgroundSelected }]}>
        <Pressable
          onPress={() => setActiveTab('notes')}
          style={[styles.tabItem, activeTab === 'notes' && { borderBottomColor: theme.primary, borderBottomWidth: 3 }]}>
          <ThemedText style={[styles.tabText, activeTab === 'notes' && { color: theme.primary, fontWeight: '700' }]}>
            {language === 'ta' ? 'குறிப்புகள்' : 'Notes'}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('facts')}
          style={[styles.tabItem, activeTab === 'facts' && { borderBottomColor: theme.primary, borderBottomWidth: 3 }]}>
          <ThemedText style={[styles.tabText, activeTab === 'facts' && { color: theme.primary, fontWeight: '700' }]}>
            {language === 'ta' ? 'முக்கிய உண்மைகள்' : 'Facts'}
          </ThemedText>
        </Pressable>

        <Pressable
          onPress={() => setActiveTab('bookmarks')}
          style={[styles.tabItem, activeTab === 'bookmarks' && { borderBottomColor: theme.primary, borderBottomWidth: 3 }]}>
          <ThemedText style={[styles.tabText, activeTab === 'bookmarks' && { color: theme.primary, fontWeight: '700' }]}>
            {language === 'ta' ? 'சேமித்தவை' : 'Saved'}
          </ThemedText>
        </Pressable>
      </View>

      <ScrollView style={styles.contentScroll} contentContainerStyle={styles.scrollContent}>
        {/* Render Notes */}
        {activeTab === 'notes' && (
          <View style={styles.list}>
            {STUDY_NOTES.map((note) => (
              <ThemedView key={note.id} type="backgroundElement" style={styles.noteCard}>
                <ThemedText style={styles.noteCategory}>
                  {note.category.toUpperCase()}
                </ThemedText>
                <ThemedText style={styles.noteTitle}>
                  {language === 'ta' ? note.titleTa : note.titleEn}
                </ThemedText>
                <ThemedText style={styles.noteBody} themeColor="textSecondary">
                  {language === 'ta' ? note.contentTa : note.contentEn}
                </ThemedText>
              </ThemedView>
            ))}
          </View>
        )}

        {/* Render Facts */}
        {activeTab === 'facts' && (
          <View style={styles.list}>
            {STUDY_NOTES.map((note) => (
              <View key={note.id} style={styles.factCategoryGroup}>
                <ThemedText style={styles.factCategoryTitle}>
                  {language === 'ta' ? note.titleTa : note.titleEn}
                </ThemedText>
                {(language === 'ta' ? note.importantFactsTa : note.importantFactsEn).map((fact, idx) => (
                  <ThemedView key={idx} type="backgroundElement" style={styles.factCard}>
                    <CustomIcon name="star" size={16} color={theme.warning} />
                    <ThemedText style={styles.factText}>{fact}</ThemedText>
                  </ThemedView>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Render Saved Bookmarks */}
        {activeTab === 'bookmarks' && (
          <View style={styles.list}>
            {filteredBookmarks.length === 0 ? (
              <View style={styles.emptyContainer}>
                <CustomIcon name="bookmark" size={48} color={theme.textSecondary} />
                <ThemedText style={styles.emptyText} themeColor="textSecondary">
                  {language === 'ta'
                    ? 'சேமிக்கப்பட்ட வினாக்கள் எதுவும் இல்லை.'
                    : 'No bookmarked questions yet.'}
                </ThemedText>
              </View>
            ) : (
              filteredBookmarks.map((q) => (
                <ThemedView key={q.id} type="backgroundElement" style={styles.bookmarkCard}>
                  <View style={styles.bookmarkHeader}>
                    <ThemedText style={styles.bookmarkCategory}>
                      {q.category.toUpperCase()}
                    </ThemedText>
                    <Pressable onPress={() => toggleBookmark(q.id)} style={styles.bookmarkIcon}>
                      <CustomIcon name="bookmark.fill" size={16} color={theme.warning} />
                    </Pressable>
                  </View>
                  <ThemedText style={styles.bookmarkQText}>
                    {language === 'ta' ? q.questionTa : q.questionEn}
                  </ThemedText>
                  <View style={styles.answerBadge}>
                    <ThemedText style={styles.answerText} themeColor="primary">
                      {language === 'ta' ? 'சரியான விடை:' : 'Correct Answer:'} {language === 'ta' ? q.optionsTa[q.correctOptionIndex] : q.optionsEn[q.correctOptionIndex]}
                    </ThemedText>
                  </View>
                </ThemedView>
              ))
            )}
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>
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
    marginBottom: Spacing.half,
  },
  subtitle: {
    fontSize: 14,
  },
  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    paddingHorizontal: Spacing.two,
  },
  tabItem: {
    flex: 1,
    paddingVertical: Spacing.two,
    alignItems: 'center',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
  },
  contentScroll: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.three,
  },
  list: {
    gap: Spacing.three,
  },
  noteCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  noteCategory: {
    fontSize: 10,
    fontWeight: '700',
    color: '#3B82F6',
    marginBottom: 4,
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: Spacing.one,
  },
  noteBody: {
    fontSize: 13,
    lineHeight: 20,
  },
  factCategoryGroup: {
    gap: Spacing.one,
    marginTop: Spacing.one,
  },
  factCategoryTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: Spacing.one,
  },
  factCard: {
    flexDirection: 'row',
    borderRadius: Spacing.two,
    padding: Spacing.three,
    alignItems: 'center',
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.02)',
  },
  factText: {
    fontSize: 13,
    lineHeight: 18,
    flex: 1,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
    gap: Spacing.two,
  },
  emptyText: {
    fontSize: 14,
    textAlign: 'center',
  },
  bookmarkCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    gap: Spacing.one,
  },
  bookmarkHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookmarkCategory: {
    fontSize: 10,
    fontWeight: '800',
    color: '#F59E0B',
  },
  bookmarkIcon: {
    padding: 2,
  },
  bookmarkQText: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  answerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(30, 58, 138, 0.05)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginTop: Spacing.one,
  },
  answerText: {
    fontSize: 12,
    fontWeight: '700',
  },
});

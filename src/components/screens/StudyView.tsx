import React, { useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Modal, KeyboardAvoidingView, Platform, Alert, TextInput } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { QUESTIONS } from '@/constants/mockData';
import { CustomIcon } from '../ui/CustomIcon';

export default function StudyView() {
  const { 
    language, 
    bookmarkedQuestionIds, 
    toggleBookmark,
    customNotes,
    addCustomNote,
    deleteCustomNote,
    bookmarkedNoteIds,
    toggleBookmarkNote
  } = useApp();
  
  const theme = useTheme();

  const [activeTab, setActiveTab] = useState<'notes' | 'bookmarks'>('notes');
  const [bookmarkType, setBookmarkType] = useState<'questions' | 'notes'>('questions');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Note Form Fields
  const [noteCategory, setNoteCategory] = useState('');
  const [noteTitleEn, setNoteTitleEn] = useState('');
  const [noteTitleTa, setNoteTitleTa] = useState('');
  const [noteContentEn, setNoteContentEn] = useState('');
  const [noteContentTa, setNoteContentTa] = useState('');

  const filteredBookmarks = QUESTIONS.filter((q) => bookmarkedQuestionIds.includes(q.id));

  const handleDeleteNote = (noteId: string) => {
    Alert.alert(
      language === 'ta' ? 'குறிப்பை நீக்கவா?' : 'Delete Note?',
      language === 'ta' ? 'இந்த குறிப்பை நிரந்தரமாக நீக்க வேண்டுமா?' : 'Are you sure you want to permanently delete this note?',
      [
        { text: language === 'ta' ? 'இல்லை' : 'Cancel', style: 'cancel' },
        { 
          text: language === 'ta' ? 'ஆம், நீக்கு' : 'Delete', 
          style: 'destructive',
          onPress: () => deleteCustomNote(noteId)
        }
      ]
    );
  };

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
            <Pressable 
              onPress={() => setIsAddModalOpen(true)}
              style={[styles.addNoteBtn, { backgroundColor: theme.primary }]}
            >
              <View style={styles.addNoteBtnContent}>
                <ThemedText style={styles.addNoteBtnPlus}>+</ThemedText>
                <ThemedText style={styles.addNoteBtnText}>
                  {language === 'ta' ? 'புதிய குறிப்பு சேர்க்க' : 'Add Custom Note'}
                </ThemedText>
              </View>
            </Pressable>

            {customNotes.length === 0 ? (
              <View style={styles.emptyContainer}>
                <CustomIcon name="study" size={48} color={theme.textSecondary} />
                <ThemedText style={styles.emptyText} themeColor="textSecondary">
                  {language === 'ta'
                    ? 'குறிப்புகள் எதுவும் இல்லை. ஒரு புதிய குறிப்பைச் சேர்க்கவும்!'
                    : 'No custom notes yet. Create your first note!'}
                </ThemedText>
              </View>
            ) : (
              customNotes.map((note) => {
                const isBookmarked = bookmarkedNoteIds.includes(note.id);
                return (
                  <ThemedView key={note.id} type="backgroundElement" style={styles.noteCard}>
                    <View style={styles.noteHeader}>
                      <ThemedText style={styles.noteCategory}>
                        {note.category.toUpperCase()}
                      </ThemedText>
                      <View style={styles.noteActions}>
                        <Pressable onPress={() => toggleBookmarkNote(note.id)} style={styles.actionIcon}>
                          <CustomIcon 
                            name={isBookmarked ? "bookmark.fill" : "bookmark"} 
                            size={16} 
                            color={isBookmarked ? theme.warning : theme.textSecondary} 
                          />
                        </Pressable>
                        <Pressable onPress={() => handleDeleteNote(note.id)} style={styles.actionIcon}>
                          <CustomIcon 
                            name="trash" 
                            size={16} 
                            color={theme.danger} 
                          />
                        </Pressable>
                      </View>
                    </View>
                    <ThemedText style={styles.noteTitle}>
                      {language === 'ta' ? note.titleTa : note.titleEn}
                    </ThemedText>
                    <ThemedText style={styles.noteBody} themeColor="textSecondary">
                      {language === 'ta' ? note.contentTa : note.contentEn}
                    </ThemedText>
                  </ThemedView>
                );
              })
            )}
          </View>
        )}

        {/* Render Saved Bookmarks */}
        {activeTab === 'bookmarks' && (
          <View style={styles.list}>
            <View style={styles.bookmarkToggleRow}>
              <Pressable
                onPress={() => setBookmarkType('questions')}
                style={[
                  styles.toggleBtnItem,
                  { borderColor: theme.backgroundSelected },
                  bookmarkType === 'questions' && { backgroundColor: theme.primary, borderColor: theme.primary }
                ]}
              >
                <ThemedText style={[styles.toggleBtnText, { color: theme.text }, bookmarkType === 'questions' && { color: '#FFF' }]}>
                  {language === 'ta' ? 'வினாக்கள்' : 'Questions'}
                </ThemedText>
              </Pressable>
              
              <Pressable
                onPress={() => setBookmarkType('notes')}
                style={[
                  styles.toggleBtnItem,
                  { borderColor: theme.backgroundSelected },
                  bookmarkType === 'notes' && { backgroundColor: theme.primary, borderColor: theme.primary }
                ]}
              >
                <ThemedText style={[styles.toggleBtnText, { color: theme.text }, bookmarkType === 'notes' && { color: '#FFF' }]}>
                  {language === 'ta' ? 'குறிப்புகள்' : 'Notes'}
                </ThemedText>
              </Pressable>
            </View>

            {bookmarkType === 'questions' ? (
              filteredBookmarks.length === 0 ? (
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
              )
            ) : (
              /* Bookmarked Notes */
              customNotes.filter(n => bookmarkedNoteIds.includes(n.id)).length === 0 ? (
                <View style={styles.emptyContainer}>
                  <CustomIcon name="bookmark" size={48} color={theme.textSecondary} />
                  <ThemedText style={styles.emptyText} themeColor="textSecondary">
                    {language === 'ta'
                      ? 'சேமிக்கப்பட்ட குறிப்புகள் எதுவும் இல்லை.'
                      : 'No bookmarked notes yet.'}
                  </ThemedText>
                </View>
              ) : (
                customNotes.filter(n => bookmarkedNoteIds.includes(n.id)).map((note) => (
                  <ThemedView key={note.id} type="backgroundElement" style={styles.bookmarkCard}>
                     <View style={styles.bookmarkHeader}>
                       <ThemedText style={styles.bookmarkCategory}>
                         {note.category.toUpperCase()}
                       </ThemedText>
                       <View style={styles.noteActions}>
                         <Pressable onPress={() => toggleBookmarkNote(note.id)} style={styles.actionIcon}>
                           <CustomIcon name="bookmark.fill" size={16} color={theme.warning} />
                         </Pressable>
                         <Pressable onPress={() => handleDeleteNote(note.id)} style={styles.actionIcon}>
                           <CustomIcon name="trash" size={16} color={theme.danger} />
                         </Pressable>
                       </View>
                     </View>
                    <ThemedText style={styles.noteTitle}>
                      {language === 'ta' ? note.titleTa : note.titleEn}
                    </ThemedText>
                    <ThemedText style={styles.noteBody} themeColor="textSecondary">
                      {language === 'ta' ? note.contentTa : note.contentEn}
                    </ThemedText>
                  </ThemedView>
                ))
              )
            )}
          </View>
        )}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Add Custom Note Modal */}
      <Modal
        visible={isAddModalOpen}
        animationType="slide"
        onRequestClose={() => setIsAddModalOpen(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1, backgroundColor: theme.background, padding: Spacing.four }}
        >
          <ScrollView>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>
                {language === 'ta' ? 'புதிய குறிப்பு உருவாக்க' : 'Create Custom Note'}
              </ThemedText>
              <Pressable onPress={() => setIsAddModalOpen(false)} style={styles.closeBtn}>
                <ThemedText style={{ fontSize: 16 }}>❌</ThemedText>
              </Pressable>
            </View>

            <TextInput
              placeholder={language === 'ta' ? 'வகை (எ.கா. தமிழ், வரலாறு)' : 'Category (e.g. Tamil, History)'}
              value={noteCategory}
              onChangeText={setNoteCategory}
              style={[styles.modalInput, { color: theme.text, borderColor: theme.backgroundSelected }]}
              placeholderTextColor={theme.textSecondary}
            />

            <TextInput
              placeholder="Title (English)"
              value={noteTitleEn}
              onChangeText={setNoteTitleEn}
              style={[styles.modalInput, { color: theme.text, borderColor: theme.backgroundSelected }]}
              placeholderTextColor={theme.textSecondary}
            />

            <TextInput
              placeholder="தலைப்பு (தமிழ்)"
              value={noteTitleTa}
              onChangeText={setNoteTitleTa}
              style={[styles.modalInput, { color: theme.text, borderColor: theme.backgroundSelected }]}
              placeholderTextColor={theme.textSecondary}
            />

            <TextInput
              placeholder="Content (English)"
              value={noteContentEn}
              onChangeText={setNoteContentEn}
              style={[styles.modalInput, { height: 100, color: theme.text, borderColor: theme.backgroundSelected }]}
              placeholderTextColor={theme.textSecondary}
              multiline
            />

            <TextInput
              placeholder="குறிப்பு விளக்கம் (தமிழ்)"
              value={noteContentTa}
              onChangeText={setNoteContentTa}
              style={[styles.modalInput, { height: 100, color: theme.text, borderColor: theme.backgroundSelected }]}
              placeholderTextColor={theme.textSecondary}
              multiline
            />

            <Pressable
              onPress={() => {
                if (!noteCategory || !noteTitleEn || !noteTitleTa || !noteContentEn || !noteContentTa) {
                  Alert.alert(language === 'ta' ? 'பிழை' : 'Error', language === 'ta' ? 'அனைத்து புலங்களையும் நிரப்பவும்.' : 'Please fill all fields.');
                  return;
                }
                addCustomNote({
                  category: noteCategory,
                  titleEn: noteTitleEn,
                  titleTa: noteTitleTa,
                  contentEn: noteContentEn,
                  contentTa: noteContentTa,
                  importantFactsEn: [],
                  importantFactsTa: [],
                });
                setIsAddModalOpen(false);
                setNoteCategory('');
                setNoteTitleEn('');
                setNoteTitleTa('');
                setNoteContentEn('');
                setNoteContentTa('');
              }}
              style={[styles.saveBtn, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.saveBtnText}>
                {language === 'ta' ? 'சேமிக்க' : 'Save Note'}
              </ThemedText>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </Modal>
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
  addNoteBtn: {
    height: 52,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.one,
  },
  addNoteBtnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  addNoteBtnPlus: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: '600',
    lineHeight: 22,
  },
  addNoteBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  noteCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  noteHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  noteCategory: {
    fontSize: 10,
    fontWeight: '700',
    color: '#3B82F6',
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
  noteActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  actionIcon: {
    padding: 4,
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
  bookmarkToggleRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.one,
  },
  toggleBtnItem: {
    flex: 1,
    height: 40,
    borderRadius: Spacing.two,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toggleBtnText: {
    fontSize: 13,
    fontWeight: '700',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.four,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  closeBtn: {
    padding: 4,
  },
  modalInput: {
    borderWidth: 1.5,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    fontSize: 15,
    marginBottom: Spacing.two,
    minHeight: 52,
    textAlignVertical: 'top',
  },
  saveBtn: {
    height: 54,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.two,
  },
  saveBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

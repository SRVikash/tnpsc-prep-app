import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';
import { db } from '@/firebaseConfig';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';

interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  source: string;
  score: number;
}

export default function CurrentAffairsView() {
  const { language, setCurrentSubView, startFirestoreQuiz } = useApp();
  const theme = useTheme();

  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const q = query(
          collection(db, 'currentAffairsSelected'),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        const querySnapshot = await getDocs(q);
        const loaded: Article[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          loaded.push({
            id: doc.id,
            title: data.title || '',
            category: data.category || 'National Affairs',
            summary: data.summary || '',
            content: data.content || '',
            source: data.source || '',
            score: data.score || 0,
          });
        });
        setArticles(loaded);
      } catch (error) {
        console.error('Error fetching current affairs articles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header bar */}
      <View style={styles.topRow}>
        <Pressable onPress={() => setCurrentSubView(null)} style={styles.backBtn}>
          <ThemedText style={{ fontSize: 24 }}>❮</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>
          {language === 'ta' ? 'நடப்பு நிகழ்வுகள்' : 'Current Affairs'}
        </ThemedText>
      </View>

      <View style={styles.content}>
        {/* Banner Card */}
        <ThemedView type="primary" style={[styles.bannerCard, { backgroundColor: theme.primary }]}>
          <View style={styles.bannerTextCol}>
            <ThemedText style={styles.bannerTitle}>
              {language === 'ta' ? 'தினசரி நடப்பு நிகழ்வுகள்' : 'Daily Current Affairs'}
            </ThemedText>
            <ThemedText style={styles.bannerSubtitle}>
              {language === 'ta'
                ? 'TNPSC தேர்வுக்குத் தேவையான முக்கிய செய்திகளின் தொகுப்பு.'
                : 'Syllabus-focused news curation for TNPSC Exam preparation.'}
            </ThemedText>
          </View>
          <CustomIcon name="newspaper" size={48} color="#FFF" style={styles.bannerIcon} />
        </ThemedView>

        {/* Start Quiz Action */}
        <Pressable 
          onPress={() => startFirestoreQuiz(10)}
          style={[styles.quizActionBtn, { backgroundColor: theme.secondary }]}
        >
          <CustomIcon name="star" size={20} color="#FFF" />
          <ThemedText style={styles.quizActionText}>
            {language === 'ta' ? 'இன்றைய நடப்பு நிகழ்வுகள் தேர்வு' : 'Take Current Affairs Quiz'}
          </ThemedText>
          <CustomIcon name="chevron.right" size={16} color="#FFF" />
        </Pressable>

        {loading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
            <ThemedText style={styles.loadingText} themeColor="textSecondary">
              {language === 'ta' ? 'செய்திகள் பதிவிறக்கம் செய்யப்படுகின்றன...' : 'Loading curated articles...'}
            </ThemedText>
          </View>
        ) : articles.length === 0 ? (
          <View style={styles.emptyContainer}>
            <CustomIcon name="newspaper" size={48} color={theme.textSecondary} />
            <ThemedText style={styles.emptyText} themeColor="textSecondary">
              {language === 'ta' ? 'இன்றைய செய்திகள் இன்னும் புதுப்பிக்கப்படவில்லை.' : 'No articles available for today yet.'}
            </ThemedText>
          </View>
        ) : (
          <View style={styles.articlesList}>
            {articles.map((article) => {
              const isExpanded = expandedId === article.id;
              return (
                <ThemedView key={article.id} type="backgroundElement" style={styles.articleCard}>
                  <Pressable onPress={() => toggleExpand(article.id)}>
                    <View style={styles.cardHeader}>
                      <View style={[styles.badge, { backgroundColor: `${theme.primary}12` }]}>
                        <ThemedText style={[styles.badgeText, { color: theme.primary }]}>
                          {article.category.toUpperCase()}
                        </ThemedText>
                      </View>
                      <ThemedText style={styles.sourceText} themeColor="textSecondary">
                        {article.source}
                      </ThemedText>
                    </View>

                    <ThemedText style={styles.articleTitle}>
                      {article.title}
                    </ThemedText>

                    <ThemedText style={styles.articleSummary} themeColor="textSecondary">
                      {article.summary}
                    </ThemedText>

                    {isExpanded && (
                      <View style={[styles.expandedContent, { borderTopColor: theme.backgroundSelected }]}>
                        <ThemedText style={styles.contentText}>
                          {article.content}
                        </ThemedText>
                      </View>
                    )}

                    <View style={styles.expandRow}>
                      <ThemedText style={[styles.expandBtnText, { color: theme.primary }]}>
                        {isExpanded 
                          ? (language === 'ta' ? '▲ சுருக்குக' : '▲ Read Less') 
                          : (language === 'ta' ? '▼ மேலும் படிக்க' : '▼ Read More')}
                      </ThemedText>
                    </View>
                  </Pressable>
                </ThemedView>
              );
            })}
          </View>
        )}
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
  bannerCard: {
    flexDirection: 'row',
    borderRadius: Spacing.four,
    padding: Spacing.three,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerTextCol: {
    flex: 1,
    paddingRight: Spacing.two,
  },
  bannerTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
    marginBottom: Spacing.half,
  },
  bannerSubtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    lineHeight: 18,
  },
  bannerIcon: {
    opacity: 0.9,
  },
  quizActionBtn: {
    height: 52,
    borderRadius: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.three,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quizActionText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
    flex: 1,
    marginLeft: Spacing.two,
  },
  loaderContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.six,
    gap: Spacing.two,
  },
  loadingText: {
    fontSize: 14,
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
  articlesList: {
    gap: Spacing.three,
  },
  articleCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.one,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
  },
  sourceText: {
    fontSize: 11,
    fontWeight: '500',
  },
  articleTitle: {
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: Spacing.one,
  },
  articleSummary: {
    fontSize: 13,
    lineHeight: 19,
  },
  expandedContent: {
    marginTop: Spacing.two,
    paddingTop: Spacing.two,
    borderTopWidth: 1,
  },
  contentText: {
    fontSize: 13,
    lineHeight: 20,
  },
  expandRow: {
    alignItems: 'flex-start',
    marginTop: Spacing.two,
  },
  expandBtnText: {
    fontSize: 12,
    fontWeight: '700',
  },
});

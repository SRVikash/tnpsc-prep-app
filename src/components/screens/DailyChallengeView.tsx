import React from 'react';
import { StyleSheet, View, Pressable, ScrollView } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';

export default function DailyChallengeView() {
  const { language, startQuiz, setCurrentSubView } = useApp();
  const theme = useTheme();

  const handleStartChallenge = () => {
    // Start a 10 question challenge
    startQuiz('all', 10, true);
  };

  const leaderboardMock = [
    { rank: 1, name: 'கார்த்திக் S.', points: 1420, avatar: '👤' },
    { rank: 2, name: 'பிரியா M.', points: 1390, avatar: '👤' },
    { rank: 3, name: 'அருண் குமார்', points: 1350, avatar: '👤' },
    { rank: 4, name: 'சரண்யா K. (You)', points: 1210, avatar: '👤', isUser: true },
    { rank: 5, name: 'செந்தில் V.', points: 1180, avatar: '👤' },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Header bar */}
      <View style={styles.topRow}>
        <Pressable onPress={() => setCurrentSubView(null)} style={styles.backBtn}>
          <ThemedText style={{ fontSize: 24 }}>❮</ThemedText>
        </Pressable>
        <ThemedText style={styles.headerTitle}>
          {language === 'ta' ? 'தினசரி சவால்' : 'Daily Challenge'}
        </ThemedText>
      </View>

      <View style={styles.content}>
        {/* Main Challenge Card */}
        <ThemedView type="backgroundElement" style={styles.mainCard}>
          <CustomIcon name="flame" size={64} color={theme.warning} style={styles.mainIcon} />
          <ThemedText style={styles.mainTitle}>
            {language === 'ta' ? '10 வினாக்கள் சவால்' : '10 Questions Challenge'}
          </ThemedText>
          <ThemedText style={styles.mainSubtitle} themeColor="textSecondary">
            {language === 'ta'
              ? 'இன்றைய சவாலான வினாக்களுக்கு விடையளித்து உங்களது தொடர் நாளைத் (Streak) தக்க வைத்துக் கொள்ளுங்கள்!'
              : 'Answer today\'s selection of tough questions to secure your streak bonus.'}
          </ThemedText>

          {/* Reward Specs */}
          <View style={styles.rewardsRow}>
            <View style={[styles.rewardBadge, { backgroundColor: `${theme.warning}10` }]}>
              <ThemedText style={styles.rewardVal}>+50 XP</ThemedText>
            </View>
            <View style={[styles.rewardBadge, { backgroundColor: `${theme.primary}10` }]}>
              <ThemedText style={styles.rewardVal}>+1 Streak Day</ThemedText>
            </View>
          </View>

          <Pressable onPress={handleStartChallenge} style={[styles.startBtn, { backgroundColor: theme.primary }]}>
            <ThemedText style={styles.startBtnText}>
              {language === 'ta' ? 'சவாலைத் தொடங்கு' : 'Start Challenge'}
            </ThemedText>
          </Pressable>
        </ThemedView>

        {/* Leaderboard Section */}
        <View style={styles.leaderboardSection}>
          <ThemedText style={styles.sectionTitle}>
            {language === 'ta' ? 'இன்றைய சிறந்த மாணவர்கள்' : 'Today\'s Leaderboard'}
          </ThemedText>

          <ThemedView type="backgroundElement" style={styles.leaderboardContainer}>
            {leaderboardMock.map((user) => (
              <View
                key={user.rank}
                style={[
                  styles.userRow,
                  user.isUser && { backgroundColor: `${theme.primary}08` },
                ]}>
                <ThemedText style={[styles.rankText, { color: user.rank <= 3 ? theme.warning : theme.textSecondary }]}>
                  #{user.rank}
                </ThemedText>
                <ThemedText style={styles.avatar}>{user.avatar}</ThemedText>
                <ThemedText style={[styles.nameText, user.isUser && { fontWeight: '700' }]}>
                  {user.name}
                </ThemedText>
                <ThemedText style={styles.pointsText}>{user.points} XP</ThemedText>
              </View>
            ))}
          </ThemedView>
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
    gap: Spacing.four,
  },
  mainCard: {
    alignItems: 'center',
    borderRadius: Spacing.four,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  mainIcon: {
    marginBottom: Spacing.two,
  },
  mainTitle: {
    fontSize: 20,
    fontWeight: '900',
    marginBottom: Spacing.one,
  },
  mainSubtitle: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: Spacing.three,
  },
  rewardsRow: {
    flexDirection: 'row',
    gap: Spacing.two,
    marginBottom: Spacing.four,
  },
  rewardBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  rewardVal: {
    fontSize: 12,
    fontWeight: '700',
  },
  startBtn: {
    alignSelf: 'stretch',
    height: 52,
    borderRadius: Spacing.three,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  leaderboardSection: {
    gap: Spacing.two,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  leaderboardContainer: {
    borderRadius: Spacing.three,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.02)',
    gap: Spacing.two,
  },
  rankText: {
    fontSize: 14,
    fontWeight: '800',
    width: 32,
  },
  avatar: {
    fontSize: 18,
  },
  nameText: {
    fontSize: 14,
    flex: 1,
  },
  pointsText: {
    fontSize: 13,
    fontWeight: '700',
  },
});

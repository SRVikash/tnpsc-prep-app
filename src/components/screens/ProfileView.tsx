import React, { useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Alert, TextInput, ActivityIndicator } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from '../ui/CustomIcon';

export default function ProfileView() {
  const {
    language,
    selectedExam,
    dailyGoal,
    setSelectedExam,
    setDailyGoal,
    user,
    authLoading,
    signInWithEmail,
    signUpWithEmail,
    signOutUser,
    setIsAuthModalOpen,
  } = useApp();
  const theme = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAction = (actionName: string) => {
    // Simple prompt notification
    console.log(`Action trigger: ${actionName}`);
  };

  const changeExam = () => {
    const nextExam = selectedExam === 'TNPSC Group 4' ? 'TNPSC Group 2' : 'TNPSC Group 4';
    setSelectedExam(nextExam);
  };

  const changeGoal = () => {
    const nextGoal = dailyGoal === 10 ? 25 : dailyGoal === 25 ? 50 : 10;
    setDailyGoal(nextGoal);
  };

  const handleAuth = async () => {
    if (!email || !password) {
      Alert.alert(
        language === 'ta' ? 'பிழை' : 'Error',
        language === 'ta' ? 'மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்.' : 'Please enter email and password.'
      );
      return;
    }
    setLoading(true);
    try {
      if (isLoginMode) {
        await signInWithEmail(email, password);
      } else {
        await signUpWithEmail(email, password);
      }
      setEmail('');
      setPassword('');
    } catch (e: any) {
      Alert.alert(
        language === 'ta' ? 'பிழை' : 'Error',
        e.message || (language === 'ta' ? 'அங்கீகாரப் பிழை.' : 'Authentication error.')
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
    } catch (e: any) {
      Alert.alert(language === 'ta' ? 'பிழை' : 'Error', e.message);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.header}>
        <ThemedText style={styles.title}>
          {language === 'ta' ? 'எனது சுயவிவரம்' : 'My Profile'}
        </ThemedText>
      </View>

      <View style={styles.content}>
        {authLoading ? (
          <View style={{ padding: Spacing.four, alignItems: 'center' }}>
            <ActivityIndicator color={theme.primary} />
          </View>
        ) : !user ? (
          <ThemedView type="backgroundElement" style={styles.authCard}>
            <View style={{ alignItems: 'center', marginVertical: Spacing.two }}>
              <View style={[styles.avatarCircle, { backgroundColor: `${theme.primary}15`, width: 80, height: 80, borderRadius: 40 }]}>
                <ThemedText style={{ fontSize: 40 }}>👤</ThemedText>
              </View>
              <ThemedText style={[styles.authTitle, { marginTop: Spacing.two, fontWeight: '800' }]}>
                {language === 'ta' ? 'விருந்தினர் கணக்கு' : 'Guest Account'}
              </ThemedText>
              <ThemedText style={[styles.authSubtitle, { textAlign: 'center', marginTop: Spacing.one, paddingHorizontal: Spacing.two }]} themeColor="textSecondary">
                {language === 'ta'
                  ? 'விவரங்கள் மற்றும் தயாரிப்பு நிலையைச் சேமிக்க உங்கள் கணக்கை இணைக்கவும்'
                  : 'Connect your account to sync your preparation data and progress across devices'}
              </ThemedText>
            </View>

            <Pressable
              onPress={() => setIsAuthModalOpen(true)}
              style={[styles.authBtn, { backgroundColor: theme.primary }]}
            >
              <ThemedText style={styles.authBtnText}>
                {language === 'ta' ? 'உள்நுழைய / கணக்கை உருவாக்க' : 'Sign In / Sign Up'}
              </ThemedText>
            </Pressable>
          </ThemedView>
        ) : (
          /* User Card */
          <ThemedView type="backgroundElement" style={styles.userCard}>
            <View style={styles.avatarCircle}>
              <ThemedText style={{ fontSize: 32 }}>👤</ThemedText>
            </View>
            <View style={styles.userInfo}>
              <ThemedText style={styles.userName}>
                {user.displayName || user.email?.split('@')[0] || (language === 'ta' ? 'பயனர்' : 'User')}
              </ThemedText>
              <ThemedText style={styles.userEmail} themeColor="textSecondary">
                {user.email}
              </ThemedText>
              {user.phoneNumber && (
                <ThemedText style={{ fontSize: 13, marginTop: 2 }} themeColor="textSecondary">
                  {user.phoneNumber}
                </ThemedText>
              )}
            </View>
            <Pressable onPress={handleSignOut} style={styles.logoutBtn}>
              <CustomIcon name="quit" size={20} color={theme.danger} />
            </Pressable>
          </ThemedView>
        )}

        {/* Premium Banner */}
        <Pressable
          onPress={() => handleAction('premium')}
          style={[styles.premiumCard, { backgroundColor: `${theme.primary}12`, borderColor: theme.primary }]}>
          <View style={styles.premiumTextSide}>
            <ThemedText style={[styles.premiumTitle, { color: theme.primary }]}>
              {language === 'ta' ? 'வெற்றிப் படி Premium 👑' : 'Vetrippadi Premium 👑'}
            </ThemedText>
            <ThemedText style={styles.premiumDesc} themeColor="textSecondary">
              {language === 'ta'
                ? 'முழுத் தேர்வுகள், விளக்கமான குறிப்புகள் மற்றும் விளம்பரமில்லா கற்றல்!'
                : 'Unlock full mock papers, offline mode and ad-free experience!'}
            </ThemedText>
          </View>
          <CustomIcon name="lock" size={24} color={theme.primary} />
        </Pressable>

        {/* Study Goals Section */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            {language === 'ta' ? 'கற்றல் இலக்குகள்' : 'Preparation Goals'}
          </ThemedText>

          <ThemedView type="backgroundElement" style={styles.goalList}>
            <Pressable onPress={changeExam} style={styles.goalRow}>
              <View>
                <ThemedText style={styles.goalLabel}>{language === 'ta' ? 'இலக்குத் தேர்வு' : 'Target Exam'}</ThemedText>
                <ThemedText style={styles.goalVal}>{selectedExam}</ThemedText>
              </View>
              <ThemedText style={[styles.changeText, { color: theme.primary }]}>
                {language === 'ta' ? 'மாற்று' : 'Change'}
              </ThemedText>
            </Pressable>

            <Pressable onPress={changeGoal} style={styles.goalRow}>
              <View>
                <ThemedText style={styles.goalLabel}>{language === 'ta' ? 'தினசரி இலக்கு' : 'Daily Goal'}</ThemedText>
                <ThemedText style={styles.goalVal}>
                  {dailyGoal} {language === 'ta' ? 'கேள்விகள்' : 'Questions'}
                </ThemedText>
              </View>
              <ThemedText style={[styles.changeText, { color: theme.primary }]}>
                {language === 'ta' ? 'மாற்று' : 'Change'}
              </ThemedText>
            </Pressable>
          </ThemedView>
        </View>

        {/* Actions / settings */}
        <View style={styles.section}>
          <ThemedText style={styles.sectionTitle}>
            {language === 'ta' ? 'அமைப்புகள் & பிற' : 'Settings & More'}
          </ThemedText>

          <ThemedView type="backgroundElement" style={styles.actionList}>
            <Pressable onPress={() => handleAction('settings')} style={styles.actionRow}>
              <CustomIcon name="settings" size={20} />
              <ThemedText style={styles.actionText}>{language === 'ta' ? 'ஆப் அமைப்புகள்' : 'App Settings'}</ThemedText>
              <CustomIcon name="chevron.right" size={12} color={theme.textSecondary} />
            </Pressable>

            <Pressable onPress={() => handleAction('feedback')} style={styles.actionRow}>
              <CustomIcon name="feedback" size={20} />
              <ThemedText style={styles.actionText}>{language === 'ta' ? 'கருத்துக்களைப் பகிர்க' : 'Send Feedback'}</ThemedText>
              <CustomIcon name="chevron.right" size={12} color={theme.textSecondary} />
            </Pressable>

            <Pressable onPress={() => handleAction('rate')} style={styles.actionRow}>
              <CustomIcon name="rate" size={20} />
              <ThemedText style={styles.actionText}>{language === 'ta' ? 'ஆப்பை மதிப்பிடுக' : 'Rate App'}</ThemedText>
              <CustomIcon name="chevron.right" size={12} color={theme.textSecondary} />
            </Pressable>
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
  header: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    marginTop: Spacing.two,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  content: {
    padding: Spacing.three,
    gap: Spacing.three,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    padding: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    gap: Spacing.three,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
  },
  userEmail: {
    fontSize: 13,
    marginTop: 2,
  },
  premiumCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    justifyContent: 'space-between',
  },
  premiumTextSide: {
    flex: 1,
    paddingRight: Spacing.two,
  },
  premiumTitle: {
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  premiumDesc: {
    fontSize: 11,
    lineHeight: 16,
  },
  section: {
    gap: Spacing.two,
    marginTop: Spacing.one,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  goalList: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    overflow: 'hidden',
  },
  goalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.02)',
  },
  goalLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  goalVal: {
    fontSize: 14,
    fontWeight: '700',
    marginTop: 2,
  },
  changeText: {
    fontSize: 13,
    fontWeight: '700',
  },
  actionList: {
    borderRadius: Spacing.three,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    overflow: 'hidden',
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.three,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.02)',
    gap: Spacing.three,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
  },
  authCard: {
    borderRadius: Spacing.three,
    padding: Spacing.four,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
    gap: Spacing.three,
  },
  authTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  authSubtitle: {
    fontSize: 13,
    marginBottom: Spacing.one,
  },
  input: {
    height: 52,
    borderWidth: 1.5,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    fontSize: 15,
  },
  authBtn: {
    height: 52,
    borderRadius: Spacing.two,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.one,
  },
  authBtnText: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  toggleBtn: {
    alignItems: 'center',
    paddingVertical: Spacing.one,
  },
  toggleBtnText: {
    fontSize: 13,
    fontWeight: '600',
  },
  logoutBtn: {
    padding: Spacing.one,
  },
});

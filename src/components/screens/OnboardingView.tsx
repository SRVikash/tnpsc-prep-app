import React, { useState } from 'react';
import { StyleSheet, View, Pressable, ScrollView, Dimensions } from 'react-native';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { Spacing } from '@/constants/theme';

export default function OnboardingView() {
  const { completeOnboarding } = useApp();
  const theme = useTheme();

  const [localExam, setLocalExam] = useState('TNPSC Group 4');
  const [localGoal, setLocalGoal] = useState(25);

  const exams = ['TNPSC Group 4', 'TNPSC Group 2', 'VAO (கிராம நிர்வாக அலுவலர்)'];
  const goals = [
    { label: '10 கேள்விகள் / நாள் (Easy)', val: 10 },
    { label: '25 கேள்விகள் / நாள் (Regular)', val: 25 },
    { label: '50 கேள்விகள் / நாள் (Challenger)', val: 50 },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container} style={{ backgroundColor: theme.background }}>
      <ThemedView style={styles.content}>
        <View style={styles.header}>
          <ThemedText style={styles.brandTitle}>வெற்றிப் படி</ThemedText>
          <ThemedText style={styles.subtitle} themeColor="textSecondary">
            TNPSC தேர்வுகளுக்கான சிறந்த பயிற்சி தளம்
          </ThemedText>
        </View>

        {/* Exam Selection Card */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText style={styles.cardHeader}>தேர்வைத் தேர்ந்தெடுங்கள் (Select Exam)</ThemedText>
          {exams.map((exam) => {
            const isSelected = localExam === exam;
            return (
              <Pressable
                key={exam}
                onPress={() => setLocalExam(exam)}
                style={[
                  styles.optionBtn,
                  {
                    borderColor: isSelected ? theme.primary : theme.backgroundSelected,
                    backgroundColor: isSelected ? `${theme.primary}10` : 'transparent',
                  },
                ]}>
                <ThemedText
                  style={[
                    styles.optionText,
                    { color: isSelected ? theme.primary : theme.text, fontWeight: isSelected ? '700' : '500' },
                  ]}>
                  {exam}
                </ThemedText>
                {isSelected && <View style={[styles.radioDot, { backgroundColor: theme.primary }]} />}
              </Pressable>
            );
          })}
        </ThemedView>

        {/* Daily Goal Selection Card */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText style={styles.cardHeader}>தினசரி இலக்கு (Daily Goal)</ThemedText>
          {goals.map((g) => {
            const isSelected = localGoal === g.val;
            return (
              <Pressable
                key={g.val}
                onPress={() => setLocalGoal(g.val)}
                style={[
                  styles.optionBtn,
                  {
                    borderColor: isSelected ? theme.primary : theme.backgroundSelected,
                    backgroundColor: isSelected ? `${theme.primary}10` : 'transparent',
                  },
                ]}>
                <ThemedText
                  style={[
                    styles.optionText,
                    { color: isSelected ? theme.primary : theme.text, fontWeight: isSelected ? '700' : '500' },
                  ]}>
                  {g.label}
                </ThemedText>
                {isSelected && <View style={[styles.radioDot, { backgroundColor: theme.primary }]} />}
              </Pressable>
            );
          })}
        </ThemedView>

        {/* CTA Button */}
        <Pressable
          onPress={() => completeOnboarding(localExam, localGoal)}
          style={[styles.primaryBtn, { backgroundColor: theme.primary }]}>
          <ThemedText style={styles.primaryBtnText}>பயிற்சியைத் தொடங்கு (Start Learning)</ThemedText>
        </Pressable>

        <ThemedText style={styles.footerText} themeColor="textSecondary">
          அனைத்து பாடங்கள் மற்றும் வினாக்கள் தமிழ் & ஆங்கில வழியில் உள்ளன
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: Spacing.four,
  },
  content: {
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
    gap: Spacing.four,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.two,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: '#1E3A8A',
    marginBottom: Spacing.one,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.three,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: Spacing.one,
  },
  optionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 2,
    minHeight: 52,
  },
  optionText: {
    fontSize: 15,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  primaryBtn: {
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 12,
    marginTop: Spacing.one,
  },
});

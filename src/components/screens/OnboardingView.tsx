import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  Dimensions,
  Image,
} from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import { useApp } from "@/hooks/AppContext";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";

export default function OnboardingView() {
  const { completeOnboarding, language, setLanguage, themeMode, setThemeMode } =
    useApp();
  const theme = useTheme();

  const [step, setStep] = useState<"welcome" | "setup">("welcome");
  const [localExam, setLocalExam] = useState("TNPSC Group 4");
  const [localGoal, setLocalGoal] = useState(25);

  const exams = [
    "TNPSC Group 4",
    "TNPSC Group 2",
    "VAO (கிராம நிர்வாக அலுவலர்)",
  ];
  const goals = [
    { label: "10 கேள்விகள் / நாள் (Easy)", val: 10 },
    { label: "25 கேள்விகள் / நாள் (Regular)", val: 25 },
    { label: "50 கேள்விகள் / நாள் (Challenger)", val: 50 },
  ];

  if (step === "welcome") {
    return (
      <ScrollView
        contentContainerStyle={styles.container}
        style={{ backgroundColor: theme.background }}
      >
        <ThemedView style={styles.content}>
          <View style={styles.welcomeHero}>
            <Image
              source={require("@/assets/images/LOGO.png")}
              style={styles.logoImage}
              resizeMode="contain"
            />
          </View>

          <ThemedView type="backgroundElement" style={styles.card}>
            <View style={styles.featureRow}>
              <ThemedText style={styles.featureIcon}>📚</ThemedText>
              <View style={styles.featureTextContainer}>
                <ThemedText style={styles.featureTitle}>
                  இருமொழி வழிக் கற்றல் / Bilingual Learning
                </ThemedText>
                <ThemedText
                  style={styles.featureDesc}
                  themeColor="textSecondary"
                >
                  அனைத்து வினாக்களும் தமிழ் மற்றும் ஆங்கில வழியில் உள்ளன. / All
                  questions are available in both Tamil and English.
                </ThemedText>
              </View>
            </View>

            <View style={styles.featureRow}>
              <ThemedText style={styles.featureIcon}>🎯</ThemedText>
              <View style={styles.featureTextContainer}>
                <ThemedText style={styles.featureTitle}>
                  தினசரி பயிற்சி / Daily Practice
                </ThemedText>
                <ThemedText
                  style={styles.featureDesc}
                  themeColor="textSecondary"
                >
                  தினசரி சவால்கள் மற்றும் முந்தைய ஆண்டு வினாக்கள். / Daily
                  challenges and previous year questions.
                </ThemedText>
              </View>
            </View>

            <View style={styles.featureRow}>
              <ThemedText style={styles.featureIcon}>📊</ThemedText>
              <View style={styles.featureTextContainer}>
                <ThemedText style={styles.featureTitle}>
                  முன்னேற்றக் கண்காணிப்பு / Progress Tracker
                </ThemedText>
                <ThemedText
                  style={styles.featureDesc}
                  themeColor="textSecondary"
                >
                  உங்களது தயாரிப்பு நிலையைத் துல்லியமாகக் கணக்கிடுங்கள். / Track
                  your preparation progress accurately.
                </ThemedText>
              </View>
            </View>
          </ThemedView>

          <Pressable
            onPress={() => setStep("setup")}
            style={[styles.primaryBtn, { backgroundColor: theme.primary }]}
          >
            <ThemedText style={styles.primaryBtnText}>
              தொடங்கு / Get Started
            </ThemedText>
          </Pressable>
        </ThemedView>
      </ScrollView>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      style={{ backgroundColor: theme.background }}
    >
      <ThemedView style={styles.content}>
        <View style={styles.header}>
          <Image
            source={require("@/assets/images/LOGO.png")}
            style={[styles.logoImage, { width: 160, height: 160 }]}
            resizeMode="contain"
          />
          <ThemedText style={styles.subtitle} themeColor="textSecondary">
            {language === "ta"
              ? "TNPSC தேர்வுகளுக்கான சிறந்த பயிற்சி தளம்"
              : language === "en"
                ? "The best preparation platform for TNPSC exams"
                : "TNPSC தேர்வுகளுக்கான சிறந்த பயிற்சி தளம் / The best preparation platform for TNPSC exams"}
          </ThemedText>
        </View>

        {/* Language Selection Card */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText style={styles.cardHeader}>
            {language === "ta"
              ? "மொழியைத் தேர்ந்தெடுக்கவும்"
              : language === "en"
                ? "Select Language"
                : "Select Language (மொழியைத் தேர்ந்தெடுக்கவும்)"}
          </ThemedText>

          <Pressable
            onPress={() => setLanguage("en")}
            style={[
              styles.optionBtn,
              {
                borderColor:
                  language === "en" ? theme.primary : theme.backgroundSelected,
                backgroundColor:
                  language === "en" ? `${theme.primary}10` : "transparent",
              },
            ]}
          >
            <ThemedText
              style={[
                styles.optionText,
                {
                  color: language === "en" ? theme.primary : theme.text,
                  fontWeight: language === "en" ? "700" : "500",
                },
              ]}
            >
              English
            </ThemedText>
            {language === "en" && (
              <View
                style={[styles.radioDot, { backgroundColor: theme.primary }]}
              />
            )}
          </Pressable>

          <Pressable
            onPress={() => setLanguage("ta")}
            style={[
              styles.optionBtn,
              {
                borderColor:
                  language === "ta" ? theme.primary : theme.backgroundSelected,
                backgroundColor:
                  language === "ta" ? `${theme.primary}10` : "transparent",
              },
            ]}
          >
            <ThemedText
              style={[
                styles.optionText,
                {
                  color: language === "ta" ? theme.primary : theme.text,
                  fontWeight: language === "ta" ? "700" : "500",
                },
              ]}
            >
              தமிழ் (Tamil)
            </ThemedText>
            {language === "ta" && (
              <View
                style={[styles.radioDot, { backgroundColor: theme.primary }]}
              />
            )}
          </Pressable>

          <Pressable
            onPress={() => setLanguage("bilingual")}
            style={[
              styles.optionBtn,
              {
                borderColor:
                  language === "bilingual"
                    ? theme.primary
                    : theme.backgroundSelected,
                backgroundColor:
                  language === "bilingual"
                    ? `${theme.primary}10`
                    : "transparent",
              },
            ]}
          >
            <ThemedText
              style={[
                styles.optionText,
                {
                  color: language === "bilingual" ? theme.primary : theme.text,
                  fontWeight: language === "bilingual" ? "700" : "500",
                },
              ]}
            >
              Bilingual / இருமொழி (English & தமிழ்)
            </ThemedText>
            {language === "bilingual" && (
              <View
                style={[styles.radioDot, { backgroundColor: theme.primary }]}
              />
            )}
          </Pressable>
        </ThemedView>

        {/* Theme Selection Card */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText style={styles.cardHeader}>
            {language === "ta"
              ? "தீம் தேர்ந்தெடுக்கவும்"
              : language === "en"
                ? "Select Theme"
                : "Select Theme (தீம் தேர்ந்தெடுக்கவும்)"}
          </ThemedText>

          <Pressable
            onPress={() => setThemeMode("light")}
            style={[
              styles.optionBtn,
              {
                borderColor:
                  themeMode === "light"
                    ? theme.primary
                    : theme.backgroundSelected,
                backgroundColor:
                  themeMode === "light" ? `${theme.primary}10` : "transparent",
              },
            ]}
          >
            <ThemedText
              style={[
                styles.optionText,
                {
                  color: themeMode === "light" ? theme.primary : theme.text,
                  fontWeight: themeMode === "light" ? "700" : "500",
                },
              ]}
            >
              ☀️{" "}
              {language === "ta"
                ? "பகல் தீம் (Light Mode)"
                : language === "en"
                  ? "Light Mode"
                  : "Light Mode / பகல்"}
            </ThemedText>
            {themeMode === "light" && (
              <View
                style={[styles.radioDot, { backgroundColor: theme.primary }]}
              />
            )}
          </Pressable>

          <Pressable
            onPress={() => setThemeMode("dark")}
            style={[
              styles.optionBtn,
              {
                borderColor:
                  themeMode === "dark"
                    ? theme.primary
                    : theme.backgroundSelected,
                backgroundColor:
                  themeMode === "dark" ? `${theme.primary}10` : "transparent",
              },
            ]}
          >
            <ThemedText
              style={[
                styles.optionText,
                {
                  color: themeMode === "dark" ? theme.primary : theme.text,
                  fontWeight: themeMode === "dark" ? "700" : "500",
                },
              ]}
            >
              🌙{" "}
              {language === "ta"
                ? "இரவு தீம் (Dark Mode)"
                : language === "en"
                  ? "Dark Mode"
                  : "Dark Mode / இரவு"}
            </ThemedText>
            {themeMode === "dark" && (
              <View
                style={[styles.radioDot, { backgroundColor: theme.primary }]}
              />
            )}
          </Pressable>
        </ThemedView>

        {/* CTA Button */}
        <Pressable
          onPress={() => completeOnboarding("TNPSC Group 4", 25)}
          style={[styles.primaryBtn, { backgroundColor: theme.primary }]}
        >
          <ThemedText style={styles.primaryBtnText}>
            {language === "ta"
              ? "பயிற்சியைத் தொடங்கு"
              : language === "en"
                ? "Start Learning"
                : "பயிற்சியைத் தொடங்கு / Start Learning"}
          </ThemedText>
        </Pressable>

        <ThemedText style={styles.footerText} themeColor="textSecondary">
          {language === "ta"
            ? "அனைத்து பாடங்கள் மற்றும் வினாக்கள் தமிழ் வழியில் உள்ளன"
            : language === "en"
              ? "All study materials and questions are available in English"
              : "All study materials and questions are available in both Tamil & English / அனைத்து பாடங்கள் மற்றும் வினாக்கள் தமிழ் & ஆங்கில வழியில் உள்ளன"}
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: Spacing.four,
  },
  content: {
    maxWidth: 480,
    width: "100%",
    alignSelf: "center",
    gap: Spacing.four,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.two,
  },
  brandTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#1E3A8A",
    marginBottom: Spacing.one,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
  },
  welcomeHero: {
    alignItems: "center",
    marginVertical: Spacing.three,
  },
  logoImage: {
    width: 250,
    height: 250,
    marginBottom: Spacing.two,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.three,
    paddingVertical: Spacing.two,
  },
  featureIcon: {
    fontSize: 28,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  featureDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.three,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.05)",
  },
  cardHeader: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: Spacing.one,
  },
  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
    alignItems: "center",
    justifyContent: "center",
    minHeight: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  footerText: {
    textAlign: "center",
    fontSize: 12,
    marginTop: Spacing.one,
  },
});

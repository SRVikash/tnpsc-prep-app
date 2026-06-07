import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Pressable,
  ScrollView,
  Dimensions,
  Image,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { ThemedText } from "../themed-text";
import { ThemedView } from "../themed-view";
import { useApp } from "@/hooks/AppContext";
import { CustomIcon } from "../ui/CustomIcon";
import { useTheme } from "@/hooks/use-theme";
import { Spacing } from "@/constants/theme";
import { auth, db } from "@/firebaseConfig";
import { doc, getDoc } from "firebase/firestore";

export default function OnboardingView() {
  const { 
    completeOnboarding, 
    language, 
    setLanguage, 
    themeMode, 
    setThemeMode,
    signUpWithEmail,
    signInWithEmail,
    showToast
  } = useApp();
  const theme = useTheme();

  const [step, setStep] = useState<"welcome" | "auth" | "setup" | "profile-setup">("welcome");
  const [authMode, setAuthMode] = useState<"login" | "signup">("signup");
  
  // Fields for auth step
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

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

  // Performs actual Google Auth with Firebase
  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      const { signInWithGoogle } = await import("@/firebaseConfig");
      const userCredential = await signInWithGoogle();
      const user = userCredential.user;
      
      setEmail(user.email || "");
      setName(user.displayName || "");
      setPhone(user.phoneNumber || "");
      
      // Check if profile exists in Firestore
      const userDocRef = doc(db, "users", user.uid);
      const userDoc = await getDoc(userDocRef);
      
      if (userDoc.exists()) {
        const data = userDoc.data();
        await completeOnboarding(
          data.selectedExam || "TNPSC Group 4",
          data.dailyGoal || 25,
          data.name || user.displayName || "",
          data.phone || user.phoneNumber || ""
        );
      } else {
        // Go to setup screen to get phone number, exam selection, etc.
        setStep("profile-setup");
      }
    } catch (err: any) {
      if (err.code !== 'SIGN_IN_CANCELLED') {
        showToast(
          err.message || (language === "ta" ? "கூகுள் மூலம் உள்நுழைய முடியவில்லை." : "Could not sign in with Google."),
          "error"
        );
      }
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleAuthAction = async () => {
    if (!email || !password) {
      showToast(
        language === "ta" ? "மின்னஞ்சல் மற்றும் கடவுச்சொல்லை உள்ளிடவும்." : "Please enter email and password.",
        "error"
      );
      return;
    }
    if (authMode === "signup" && (!name || !phone)) {
      showToast(
        language === "ta" ? "தயவுசெய்து உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்." : "Please enter your name and phone number.",
        "error"
      );
      return;
    }

    setIsLoading(true);
    try {
      if (authMode === "signup") {
        await signUpWithEmail(email, password);
        const currentUser = auth.currentUser;
        if (currentUser) {
          try {
            const { updateProfile } = await import("firebase/auth");
            await updateProfile(currentUser, { displayName: name });
          } catch (profileErr) {
            console.log("Could not update profile display name:", profileErr);
          }
        }
        await completeOnboarding(localExam, localGoal, name, phone);
      } else {
        await signInWithEmail(email, password);
        const currentUser = auth.currentUser;
        if (currentUser) {
          const userDocRef = doc(db, "users", currentUser.uid);
          const userDoc = await getDoc(userDocRef);
          if (userDoc.exists()) {
            const data = userDoc.data();
            await completeOnboarding(
              data.selectedExam || localExam,
              data.dailyGoal || localGoal,
              data.name || name || currentUser.displayName || "",
              data.phone || phone || ""
            );
          } else {
            setStep("profile-setup");
          }
        }
      }
    } catch (err: any) {
      showToast(
        err.message || (language === "ta" ? "அங்கீகாரப் பிழை." : "Authentication failed."),
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };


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

  if (step === "auth") {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          style={{ backgroundColor: theme.background }}
        >
          <ThemedView style={styles.content}>
          <View style={styles.header}>
            <Image
              source={require("@/assets/images/LOGO.png")}
              style={[styles.logoImage, { width: 140, height: 140, marginBottom: 8 }]}
              resizeMode="contain"
            />
            <ThemedText style={[styles.brandTitle, { fontSize: 24, fontWeight: "800", color: theme.primary }]}>
              {authMode === "signup" 
                ? (language === "ta" ? "புதிய கணக்கு" : "Create Account")
                : (language === "ta" ? "உள்நுழைக" : "Sign In")}
            </ThemedText>
            <ThemedText style={styles.subtitle} themeColor="textSecondary">
              {language === "ta" 
                ? "வழிகாட்டுதலுடன் தேர்வுக்குத் தயாராகுங்கள்" 
                : "Prepare for your exams with expert guidance"}
            </ThemedText>
          </View>

          {/* Social Sign In Button */}
          <Pressable
            onPress={handleGoogleSignIn}
            disabled={isGoogleLoading || isLoading}
            style={[
              styles.googleBtn,
              { 
                borderColor: theme.backgroundSelected,
                backgroundColor: theme.backgroundElement
              }
            ]}
          >
            {isGoogleLoading ? (
              <ActivityIndicator color={theme.primary} />
            ) : (
              <>
                <CustomIcon 
                  name="google" 
                  size={20} 
                  color="#EA4335"
                  style={styles.googleIcon}
                />
                <ThemedText style={styles.googleBtnText}>
                  {language === "ta" ? "Google மூலம் உள்நுழைக" : "Sign in with Google"}
                </ThemedText>
              </>
            )}
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={[styles.dividerLine, { backgroundColor: theme.backgroundSelected }]} />
            <ThemedText style={styles.dividerText} themeColor="textSecondary">
              {language === "ta" ? "அல்லது" : "OR"}
            </ThemedText>
            <View style={[styles.dividerLine, { backgroundColor: theme.backgroundSelected }]} />
          </View>

          <ThemedView type="backgroundElement" style={styles.card}>
            {authMode === "signup" && (
              <>
                <View style={[styles.inputWrapper, { borderColor: theme.backgroundSelected }]}>
                  <CustomIcon name="profile" size={18} color={theme.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    placeholder={language === "ta" ? "முழு பெயர்" : "Full Name"}
                    value={name}
                    onChangeText={setName}
                    style={[styles.styledInput, { color: theme.text }]}
                    placeholderTextColor={theme.textSecondary}
                  />
                </View>

                <View style={[styles.inputWrapper, { borderColor: theme.backgroundSelected }]}>
                  <CustomIcon name="phone" size={18} color={theme.textSecondary} style={styles.inputIcon} />
                  <TextInput
                    placeholder={language === "ta" ? "தொலைபேசி எண்" : "Phone Number"}
                    value={phone}
                    onChangeText={setPhone}
                    style={[styles.styledInput, { color: theme.text }]}
                    placeholderTextColor={theme.textSecondary}
                    keyboardType="phone-pad"
                  />
                </View>
              </>
            )}

            <View style={[styles.inputWrapper, { borderColor: theme.backgroundSelected }]}>
              <CustomIcon name="mail" size={18} color={theme.textSecondary} style={styles.inputIcon} />
              <TextInput
                placeholder={language === "ta" ? "மின்னஞ்சல் முகவரி" : "Email Address"}
                value={email}
                onChangeText={setEmail}
                style={[styles.styledInput, { color: theme.text }]}
                placeholderTextColor={theme.textSecondary}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>

            <View style={[styles.inputWrapper, { borderColor: theme.backgroundSelected }]}>
              <CustomIcon name="lock" size={18} color={theme.textSecondary} style={styles.inputIcon} />
              <TextInput
                placeholder={language === "ta" ? "கடவுச்சொல்" : "Password"}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                style={[styles.styledInput, { color: theme.text }]}
                placeholderTextColor={theme.textSecondary}
                autoCapitalize="none"
              />
            </View>

            <Pressable
              onPress={handleAuthAction}
              disabled={isLoading || isGoogleLoading}
              style={[styles.primaryBtn, { backgroundColor: theme.primary, marginTop: Spacing.two }]}
            >
              {isLoading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <ThemedText style={styles.primaryBtnText}>
                  {authMode === "signup"
                    ? (language === "ta" ? "கணக்கை உருவாக்கு & தொடர்" : "Sign Up & Continue")
                    : (language === "ta" ? "உள்நுழைக & தொடர்" : "Sign In & Continue")}
                </ThemedText>
              )}
            </Pressable>

            <Pressable 
              onPress={() => setAuthMode(authMode === "signup" ? "login" : "signup")}
              style={styles.toggleAuthBtn}
            >
              <ThemedText style={{ color: theme.primary, fontSize: 14, fontWeight: "600", textAlign: "center" }}>
                {authMode === "signup"
                  ? (language === "ta" ? "ஏற்கனவே கணக்கு உள்ளதா? உள்நுழைக" : "Already have an account? Sign In")
                  : (language === "ta" ? "புதிய கணக்கு தேவையா? பதிவு செய்க" : "Need a new account? Sign Up")}
              </ThemedText>
            </Pressable>
          </ThemedView>

          <Pressable 
            onPress={() => completeOnboarding(localExam, localGoal)} 
            style={styles.skipBtn}
          >
            <ThemedText style={[styles.skipBtnText, { color: theme.textSecondary }]}>
              {language === "ta" ? "இப்போதைக்குத் தவிர்க்கவும்" : "Skip for now"}
            </ThemedText>
          </Pressable>
        </ThemedView>
      </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  if (step === "profile-setup") {
    return (
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          style={{ backgroundColor: theme.background }}
        >
          <ThemedView style={styles.content}>
          <View style={styles.header}>
            <Image
              source={require("@/assets/images/LOGO.png")}
              style={[styles.logoImage, { width: 140, height: 140, marginBottom: 8 }]}
              resizeMode="contain"
            />
            <ThemedText style={[styles.brandTitle, { fontSize: 24, fontWeight: "800", color: theme.primary }]}>
              {language === "ta" ? "விவரங்களை நிறைவு செய்க" : "Complete Profile"}
            </ThemedText>
            <ThemedText style={styles.subtitle} themeColor="textSecondary">
              {language === "ta"
                ? "தயாரிப்பைத் தொடங்க ஒரு சில விவரங்கள்"
                : "Just a few more details to start your preparation"}
            </ThemedText>
          </View>

          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText style={styles.cardHeader}>
              {language === "ta" ? "தனிப்பட்ட விவரங்கள்" : "Personal Details"}
            </ThemedText>
            
            <View style={[styles.inputWrapper, { borderColor: theme.backgroundSelected }]}>
              <CustomIcon name="profile" size={18} color={theme.textSecondary} style={styles.inputIcon} />
              <TextInput
                placeholder={language === "ta" ? "முழு பெயர்" : "Full Name"}
                value={name}
                onChangeText={setName}
                style={[styles.styledInput, { color: theme.text }]}
                placeholderTextColor={theme.textSecondary}
              />
            </View>

            <View style={[styles.inputWrapper, { borderColor: theme.backgroundSelected }]}>
              <CustomIcon name="phone" size={18} color={theme.textSecondary} style={styles.inputIcon} />
              <TextInput
                placeholder={language === "ta" ? "தொலைபேசி எண்" : "Phone Number"}
                value={phone}
                onChangeText={setPhone}
                style={[styles.styledInput, { color: theme.text }]}
                placeholderTextColor={theme.textSecondary}
                keyboardType="phone-pad"
              />
            </View>
          </ThemedView>

          {/* Exam Selection Card */}
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText style={styles.cardHeader}>
              {language === "ta" ? "தேர்வைத் தேர்ந்தெடுக்கவும்" : "Select Target Exam"}
            </ThemedText>
            {exams.map((exam) => (
              <Pressable
                key={exam}
                onPress={() => setLocalExam(exam)}
                style={[
                  styles.optionBtn,
                  {
                    borderColor:
                      localExam === exam ? theme.primary : theme.backgroundSelected,
                    backgroundColor:
                      localExam === exam ? `${theme.primary}10` : "transparent",
                    marginBottom: 8,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.optionText,
                    {
                      color: localExam === exam ? theme.primary : theme.text,
                      fontWeight: localExam === exam ? "700" : "500",
                    },
                  ]}
                >
                  {exam}
                </ThemedText>
                {localExam === exam && (
                  <View
                    style={[styles.radioDot, { backgroundColor: theme.primary }]}
                  />
                )}
              </Pressable>
            ))}
          </ThemedView>

          {/* Daily Goal Card */}
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText style={styles.cardHeader}>
              {language === "ta" ? "தினசரி இலக்கு" : "Daily Goal"}
            </ThemedText>
            {goals.map((g) => (
              <Pressable
                key={g.val}
                onPress={() => setLocalGoal(g.val)}
                style={[
                  styles.optionBtn,
                  {
                    borderColor:
                      localGoal === g.val ? theme.primary : theme.backgroundSelected,
                    backgroundColor:
                      localGoal === g.val ? `${theme.primary}10` : "transparent",
                    marginBottom: 8,
                  },
                ]}
              >
                <ThemedText
                  style={[
                    styles.optionText,
                    {
                      color: localGoal === g.val ? theme.primary : theme.text,
                      fontWeight: localGoal === g.val ? "700" : "500",
                    },
                  ]}
                >
                  {g.label}
                </ThemedText>
                {localGoal === g.val && (
                  <View
                    style={[styles.radioDot, { backgroundColor: theme.primary }]}
                  />
                )}
              </Pressable>
            ))}
          </ThemedView>

          <Pressable
            disabled={isLoading}
            style={[styles.primaryBtn, { backgroundColor: theme.primary, marginTop: Spacing.two }]}
            onPress={() => {
              if (!name || !phone) {
                showToast(
                  language === "ta" ? "தயவுசெய்து உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்." : "Please enter your name and phone number.",
                  "error"
                );
                return;
              }
              setIsLoading(true);
              completeOnboarding(localExam, localGoal, name, phone)
                .catch((err) => {
                  showToast(
                    err.message || "Could not save profile.",
                    "error"
                  );
                })
                .finally(() => {
                  setIsLoading(false);
                });
            }}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <ThemedText style={styles.primaryBtnText}>
                {language === "ta" ? "அமைப்பை முடித்துத் தொடங்கு" : "Finish Setup & Start"}
              </ThemedText>
            )}
          </Pressable>
        </ThemedView>
      </ScrollView>
      </KeyboardAvoidingView>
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
              : "The best preparation platform for TNPSC exams"}
          </ThemedText>
        </View>

        {/* Language Selection Card */}
        <ThemedView type="backgroundElement" style={styles.card}>
          <ThemedText style={styles.cardHeader}>
            {language === "ta" ? "மொழியைத் தேர்ந்தெடுக்கவும்" : "Select Language"}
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
          onPress={() => setStep("auth")}
          style={[styles.primaryBtn, { backgroundColor: theme.primary }]}
        >
          <ThemedText style={styles.primaryBtnText}>
            {language === "ta"
              ? "தொடரவும்"
              : language === "en"
                ? "Continue"
                : "தொடரவும் / Continue"}
          </ThemedText>
        </Pressable>

        <ThemedText style={styles.footerText} themeColor="textSecondary">
          {language === "ta"
            ? "அனைத்து பாடங்கள் மற்றும் வினாக்கள் தமிழ் வழியில் உள்ளன"
            : "All study materials and questions are available in English"}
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
  googleBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 1.5,
    minHeight: 52,
    gap: Spacing.two,
  },
  googleIcon: {
    width: 20,
    height: 20,
  },
  googleBtnText: {
    fontSize: 15,
    fontWeight: "700",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: Spacing.one,
    gap: Spacing.two,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 12,
    fontWeight: "600",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    marginBottom: Spacing.two,
    height: 52,
  },
  inputIcon: {
    marginRight: Spacing.two,
  },
  styledInput: {
    flex: 1,
    height: "100%",
    fontSize: 15,
    paddingVertical: 0,
  },
  toggleAuthBtn: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.one,
  },
  skipBtn: {
    alignItems: "center",
    paddingVertical: Spacing.two,
    marginTop: Spacing.one,
  },
  skipBtnText: {
    fontSize: 14,
    fontWeight: "600",
    textDecorationLine: "underline",
  },
});

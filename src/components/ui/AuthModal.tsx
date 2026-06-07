import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Pressable, 
  Modal, 
  TextInput, 
  ActivityIndicator, 
  Image,
  ScrollView,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { useApp } from '@/hooks/AppContext';
import { useTheme } from '@/hooks/use-theme';
import { ThemedText } from '../themed-text';
import { ThemedView } from '../themed-view';
import { Spacing } from '@/constants/theme';
import { CustomIcon } from './CustomIcon';
import { auth, db } from '@/firebaseConfig';
import { doc, getDoc } from 'firebase/firestore';

export function AuthModal() {
  const { 
    isAuthModalOpen, 
    setIsAuthModalOpen,
    signUpWithEmail,
    signInWithEmail,
    completeOnboarding,
    showToast,
    language
  } = useApp();
  
  const theme = useTheme();
  
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  // Profile-setup step inside modal if Google user is brand new
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [localExam, setLocalExam] = useState("TNPSC Group 4");
  const [localGoal, setLocalGoal] = useState(25);

  const exams = [
    "TNPSC Group 4",
    "TNPSC Group 2",
    "VAO (கிராம நிர்வாக அலுவலர்)",
  ];
  const goals = [
    { label: "10 கேள்விகள் / நாள்", val: 10 },
    { label: "25 கேள்விகள் / நாள்", val: 25 },
    { label: "50 கேள்விகள் / நாள்", val: 50 },
  ];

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
        showToast(language === 'ta' ? "உள்நுழைவு வெற்றிகரமாக முடிந்தது!" : "Successfully logged in!", "success");
        setIsAuthModalOpen(false);
      } else {
        setShowProfileSetup(true);
      }
    } catch (err: any) {
      if (err.code !== 'SIGN_IN_CANCELLED') {
        showToast(err.message || "Google Sign-In Error", "error");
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
            setShowProfileSetup(true);
            setIsLoading(false);
            return;
          }
        }
      }
      showToast(language === 'ta' ? "கணக்கு வெற்றிகரமாக இணைக்கப்பட்டது!" : "Account connected successfully!", "success");
      setIsAuthModalOpen(false);
    } catch (err: any) {
      showToast(err.message || "Authentication failed.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishProfileSetup = async () => {
    if (!name || !phone) {
      showToast(
        language === "ta" ? "தயவுசெய்து உங்கள் பெயர் மற்றும் தொலைபேசி எண்ணை உள்ளிடவும்." : "Please enter your name and phone number.",
        "error"
      );
      return;
    }
    setIsLoading(true);
    try {
      await completeOnboarding(localExam, localGoal, name, phone);
      showToast(language === 'ta' ? "அமைப்பு முடிந்தது!" : "Setup complete!", "success");
      setIsAuthModalOpen(false);
    } catch (err: any) {
      showToast(err.message || "Could not save profile.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal
      visible={isAuthModalOpen}
      animationType="slide"
      presentationStyle="overFullScreen"
      transparent={false}
      onRequestClose={() => setIsAuthModalOpen(false)}
    >
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1, backgroundColor: theme.background }}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Header row with Close button */}
          <View style={styles.headerRow}>
            <Pressable 
              onPress={() => setIsAuthModalOpen(false)}
              style={[styles.closeBtn, { backgroundColor: theme.backgroundSelected }]}
            >
              <ThemedText style={{ fontSize: 14 }}>❌</ThemedText>
            </Pressable>
          </View>

          {showProfileSetup ? (
            /* Profile Setup Screen inside Modal */
            <View style={styles.content}>
              <View style={styles.header}>
                <Image
                  source={require("@/assets/images/LOGO.png")}
                  style={[styles.logoImage, { width: 100, height: 100, marginBottom: 8 }]}
                  resizeMode="contain"
                />
                <ThemedText style={[styles.brandTitle, { color: theme.primary }]}>
                  {language === "ta" ? "விவரங்களை நிறைவு செய்க" : "Complete Profile"}
                </ThemedText>
                <ThemedText style={styles.subtitle} themeColor="textSecondary">
                  {language === "ta"
                    ? "தயாரப்பைத் தொடங்க ஒரு சில விவரங்கள்"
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

              {/* Target Exam Selection */}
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
                        borderColor: localExam === exam ? theme.primary : theme.backgroundSelected,
                        backgroundColor: localExam === exam ? `${theme.primary}10` : "transparent",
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
                      <View style={[styles.radioDot, { backgroundColor: theme.primary }]} />
                    )}
                  </Pressable>
                ))}
              </ThemedView>

              {/* Target Goal Selection */}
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
                        borderColor: localGoal === g.val ? theme.primary : theme.backgroundSelected,
                        backgroundColor: localGoal === g.val ? `${theme.primary}10` : "transparent",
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
                      <View style={[styles.radioDot, { backgroundColor: theme.primary }]} />
                    )}
                  </Pressable>
                ))}
              </ThemedView>

              <Pressable
                onPress={handleFinishProfileSetup}
                disabled={isLoading}
                style={[styles.primaryBtn, { backgroundColor: theme.primary, marginTop: Spacing.two }]}
              >
                {isLoading ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <ThemedText style={styles.primaryBtnText}>
                    {language === "ta" ? "அமைப்பை முடித்துத் தொடங்கவும்" : "Finish Setup & Start"}
                  </ThemedText>
                )}
              </Pressable>
            </View>
          ) : (
            /* Premium Sign Up / Sign In Screen */
            <View style={styles.content}>
              <View style={styles.header}>
                <Image
                  source={require("@/assets/images/LOGO.png")}
                  style={[styles.logoImage, { width: 120, height: 120, marginBottom: 8 }]}
                  resizeMode="contain"
                />
                <ThemedText style={[styles.brandTitle, { color: theme.primary }]}>
                  {authMode === 'signup' 
                    ? (language === "ta" ? "கணக்கை உருவாக்கவும்" : "Create Account")
                    : (language === "ta" ? "உள்நுழைக" : "Sign In")}
                </ThemedText>
                <ThemedText style={styles.subtitle} themeColor="textSecondary">
                  {language === "ta" 
                    ? "PROGRESS ஐச் சேமிக்கவும் மற்றும் பல சாதனங்களில் பயன்படுத்தவும்" 
                    : "Save your progress and access across multiple devices"}
                </ThemedText>
              </View>

              {/* Google Sign In */}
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
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: Spacing.six,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    paddingHorizontal: Spacing.four,
    gap: Spacing.three,
  },
  header: {
    alignItems: "center",
    marginBottom: Spacing.one,
  },
  logoImage: {
    width: 120,
    height: 120,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: Spacing.half,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    paddingHorizontal: Spacing.two,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.04)",
  },
  cardHeader: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: Spacing.one,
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
  primaryBtn: {
    paddingVertical: Spacing.three,
    borderRadius: Spacing.three,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 56,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  toggleAuthBtn: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.one,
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
  optionBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.three,
    borderWidth: 2,
    minHeight: 50,
  },
  optionText: {
    fontSize: 14,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});

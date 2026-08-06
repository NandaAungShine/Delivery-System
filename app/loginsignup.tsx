import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppTheme } from '@/context/ThemeContext';

export default function LoginSignUpScreen() {
  const router = useRouter();
  const { colors, isDarkMode } = useAppTheme();

  // Tab State: 'login' or 'signup'
  const [authTab, setAuthTab] = useState<'login' | 'signup'>('login');

  // Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPhone, setSignUpPhone] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');

  // UI Enhancements State
  const [showPassword, setShowPassword] = useState(false);

  // Login Handler
  const handleLogin = () => {
    if (!loginEmail || !loginPassword) {
      Alert.alert('Error', 'ကျေးဇူးပြု၍ Email နှင့် Password ဖြည့်သွင်းပေးပါ');
      return;
    }
    // Main Tabs ထဲသို့ သွားမည်
    router.replace('/(tabs)');
  };

  // Sign Up Handler
  const handleSignUp = () => {
    if (!signUpName || !signUpEmail || !signUpPassword) {
      Alert.alert('Error', 'ကျေးဇူးပြု၍ လိုအပ်သောအချက်အလက်များ ဖြည့်သွင်းပေးပါ');
      return;
    }
    // Main Tabs ထဲသို့ သွားမည်
    router.replace('/(tabs)');
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=1000&q=80',
      }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      {/* Background Overlay - ပုံကို ကောင်းစွာမြင်နိုင်သော Opacity */}
      <View
        style={[
          styles.overlay,
          {
            backgroundColor: isDarkMode
              ? 'rgba(0, 0, 0, 0.65)'
              : 'rgba(0, 0, 0, 0.35)',
          },
        ]}
      >
        <SafeAreaView style={styles.container}>
          <StatusBar style="light" />
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={{ flex: 1 }}
          >
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {/* --- 1. HEADER LOGO & TITLE --- */}
              <View style={styles.header}>
                <View style={styles.logoBox}>
                  <Ionicons name="cart-outline" size={30} color="#FF4D4D" />
                </View>
                <Text style={styles.mainTitle}>
                  {authTab === 'login' ? 'Welcome Back 👋' : 'Create Account 🚀'}
                </Text>
                <Text style={styles.mainSubtitle}>
                  {authTab === 'login'
                    ? 'Sign in to access your shop & orders'
                    : 'Fill in details to create your account'}
                </Text>
              </View>

              {/* --- MAIN CARD CONTAINER (Frosted Glass Effect) --- */}
              <View
                style={[
                  styles.cardContainer,
                  {
                    backgroundColor: isDarkMode
                      ? 'rgba(30, 30, 30, 0.90)'
                      : 'rgba(255, 255, 255, 0.92)',
                  },
                ]}
              >
                {/* --- 2. TAB SWITCHER (Log In / Sign Up) --- */}
                <View
                  style={[
                    styles.tabContainer,
                    { backgroundColor: isDarkMode ? '#2C2C2C' : '#F0F0F0' },
                  ]}
                >
                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[styles.tabBtn, authTab === 'login' && styles.activeTabBtn]}
                    onPress={() => setAuthTab('login')}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        { color: colors.subText },
                        authTab === 'login' && styles.activeTabText,
                      ]}
                    >
                      Log In
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    style={[styles.tabBtn, authTab === 'signup' && styles.activeTabBtn]}
                    onPress={() => setAuthTab('signup')}
                  >
                    <Text
                      style={[
                        styles.tabText,
                        { color: colors.subText },
                        authTab === 'signup' && styles.activeTabText,
                      ]}
                    >
                      Sign Up
                    </Text>
                  </TouchableOpacity>
                </View>

                {/* --- 3. FORM SECTION --- */}
                {authTab === 'login' ? (
                  /* --- LOG IN FORM --- */
                  <View style={styles.formContainer}>
                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: colors.subText }]}>
                        Email Address
                      </Text>
                      <View
                        style={[
                          styles.inputBox,
                          {
                            backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                            borderColor: isDarkMode ? '#333' : '#E0E0E0',
                          },
                        ]}
                      >
                        <Ionicons name="mail-outline" size={18} color="#888" />
                        <TextInput
                          style={[styles.textInput, { color: colors.text }]}
                          placeholder="example@email.com"
                          placeholderTextColor="#AAA"
                          value={loginEmail}
                          onChangeText={setLoginEmail}
                          keyboardType="email-address"
                          autoCapitalize="none"
                        />
                      </View>
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: colors.subText }]}>
                        Password
                      </Text>
                      <View
                        style={[
                          styles.inputBox,
                          {
                            backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                            borderColor: isDarkMode ? '#333' : '#E0E0E0',
                          },
                        ]}
                      >
                        <Ionicons name="lock-closed-outline" size={18} color="#888" />
                        <TextInput
                          style={[styles.textInput, { color: colors.text }]}
                          placeholder="••••••••"
                          placeholderTextColor="#AAA"
                          value={loginPassword}
                          onChangeText={setLoginPassword}
                          secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                          <Ionicons
                            name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                            size={18}
                            color="#888"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    <TouchableOpacity style={styles.forgotBtn}>
                      <Text style={styles.forgotText}>Forgot Password?</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={handleLogin}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.primaryBtnText}>Log In</Text>
                    </TouchableOpacity>
                  </View>
                ) : (
                  /* --- SIGN UP FORM --- */
                  <View style={styles.formContainer}>
                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: colors.subText }]}>
                        Full Name
                      </Text>
                      <View
                        style={[
                          styles.inputBox,
                          {
                            backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                            borderColor: isDarkMode ? '#333' : '#E0E0E0',
                          },
                        ]}
                      >
                        <Ionicons name="person-outline" size={18} color="#888" />
                        <TextInput
                          style={[styles.textInput, { color: colors.text }]}
                          placeholder="Aung Aung"
                          placeholderTextColor="#AAA"
                          value={signUpName}
                          onChangeText={setSignUpName}
                        />
                      </View>
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: colors.subText }]}>
                        Email Address
                      </Text>
                      <View
                        style={[
                          styles.inputBox,
                          {
                            backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                            borderColor: isDarkMode ? '#333' : '#E0E0E0',
                          },
                        ]}
                      >
                        <Ionicons name="mail-outline" size={18} color="#888" />
                        <TextInput
                          style={[styles.textInput, { color: colors.text }]}
                          placeholder="example@email.com"
                          placeholderTextColor="#AAA"
                          value={signUpEmail}
                          onChangeText={setSignUpEmail}
                          keyboardType="email-address"
                          autoCapitalize="none"
                        />
                      </View>
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: colors.subText }]}>
                        Phone Number
                      </Text>
                      <View
                        style={[
                          styles.inputBox,
                          {
                            backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                            borderColor: isDarkMode ? '#333' : '#E0E0E0',
                          },
                        ]}
                      >
                        <Ionicons name="call-outline" size={18} color="#888" />
                        <TextInput
                          style={[styles.textInput, { color: colors.text }]}
                          placeholder="+95 9 123 456 789"
                          placeholderTextColor="#AAA"
                          value={signUpPhone}
                          onChangeText={setSignUpPhone}
                          keyboardType="phone-pad"
                        />
                      </View>
                    </View>

                    <View style={styles.inputGroup}>
                      <Text style={[styles.inputLabel, { color: colors.subText }]}>
                        Password
                      </Text>
                      <View
                        style={[
                          styles.inputBox,
                          {
                            backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                            borderColor: isDarkMode ? '#333' : '#E0E0E0',
                          },
                        ]}
                      >
                        <Ionicons name="lock-closed-outline" size={18} color="#888" />
                        <TextInput
                          style={[styles.textInput, { color: colors.text }]}
                          placeholder="Create password"
                          placeholderTextColor="#AAA"
                          value={signUpPassword}
                          onChangeText={setSignUpPassword}
                          secureTextEntry={!showPassword}
                        />
                        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                          <Ionicons
                            name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                            size={18}
                            color="#888"
                          />
                        </TouchableOpacity>
                      </View>
                    </View>

                    <TouchableOpacity
                      style={styles.primaryBtn}
                      onPress={handleSignUp}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.primaryBtnText}>Create Account</Text>
                    </TouchableOpacity>
                  </View>
                )}

                {/* --- 4. SOCIAL LOGINS SECTION --- */}
                <View style={styles.dividerRow}>
                  <View
                    style={[
                      styles.dividerLine,
                      { backgroundColor: isDarkMode ? '#333' : '#E0E0E0' },
                    ]}
                  />
                  <Text style={[styles.dividerText, { color: colors.subText }]}>
                    OR CONTINUE WITH
                  </Text>
                  <View
                    style={[
                      styles.dividerLine,
                      { backgroundColor: isDarkMode ? '#333' : '#E0E0E0' },
                    ]}
                  />
                </View>

                <View style={styles.socialButtonsRow}>
                  <TouchableOpacity
                    style={[
                      styles.socialBtn,
                      {
                        backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                        borderColor: isDarkMode ? '#333' : '#E0E0E0',
                      },
                    ]}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="logo-google" size={18} color="#EA4335" />
                    <Text style={[styles.socialBtnText, { color: colors.text }]}>
                      Google
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={[
                      styles.socialBtn,
                      {
                        backgroundColor: isDarkMode ? '#121212' : '#F9F9F9',
                        borderColor: isDarkMode ? '#333' : '#E0E0E0',
                      },
                    ]}
                    activeOpacity={0.8}
                  >
                    <Ionicons name="logo-apple" size={18} color={colors.text} />
                    <Text style={[styles.socialBtnText, { color: colors.text }]}>
                      Apple
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 25,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoBox: {
    width: 56,
    height: 56,
    backgroundColor: '#FFF',
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#FFFFFF',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  mainSubtitle: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
    color: '#E0E0E0',
    fontWeight: '500',
  },
  cardContainer: {
    borderRadius: 24,
    padding: 20,
    elevation: 8,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  tabContainer: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
    marginBottom: 18,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  activeTabBtn: {
    backgroundColor: '#FF4D4D',
    elevation: 2,
    shadowColor: '#FF4D4D',
    shadowOpacity: 0.3,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  tabText: {
    fontSize: 13,
    fontWeight: '600',
  },
  activeTabText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  formContainer: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 12,
  },
  inputLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 48,
    borderWidth: 1,
  },
  textInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 13,
    fontWeight: '500',
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: 2,
    marginBottom: 16,
  },
  forgotText: {
    color: '#FF4D4D',
    fontSize: 12,
    fontWeight: '700',
  },
  primaryBtn: {
    backgroundColor: '#FF4D4D',
    borderRadius: 12,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 4,
    shadowColor: '#FF4D4D',
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  primaryBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 18,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    fontSize: 10,
    fontWeight: '700',
    marginHorizontal: 10,
    letterSpacing: 0.8,
  },
  socialButtonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  socialBtn: {
    flex: 0.48,
    flexDirection: 'row',
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialBtnText: {
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 8,
  },
});
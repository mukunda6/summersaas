import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { API_URL } from '@/constants/config';
import { IconSymbol } from '@/components/ui/icon-symbol';
import Animated, { FadeInUp, FadeInDown } from 'react-native-reanimated';

const { height } = Dimensions.get('window');

export default function LoginScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');

  const handleAuth = async () => {
    console.log('DEBUG: handleAuth triggered', { isLogin, email, name, phone });
    
    // Validate inputs
    if (!email || !password || (!isLogin && (!name || !phone))) {
      const msg = 'Please fill in all the details to continue.';
      if (Platform.OS === 'web') alert(msg);
      else Alert.alert('Attention', msg);
      return;
    }

    setLoading(true);
    const endpoint = isLogin ? '/auth/login' : '/auth/register';
    const payload = isLogin ? { email, password } : { name, email, password, phone };

    try {
      console.log('DEBUG: Sending request to', `${API_URL}${endpoint}`);
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      console.log('DEBUG: Server response received', data);

      if (response.ok) {
        console.log('DEBUG: Auth Success', data.user || 'User created');
        const successMsg = isLogin ? 'Welcome back to Antima.' : 'Account created successfully. Welcome to Antima.';
        
        if (Platform.OS === 'web') {
          alert(successMsg);
          router.replace('/(tabs)');
        } else {
          Alert.alert(
            'Success', 
            successMsg,
            [{ text: 'Continue', onPress: () => router.replace('/(tabs)') }]
          );
        }
      } else {
        const msg = data.message || 'We could not verify your details. Please try again.';
        console.warn('DEBUG: Auth Failed', msg);
        if (Platform.OS === 'web') alert(msg);
        else Alert.alert('Authentication Failed', msg);
      }
    } catch (error) {
      console.error('DEBUG: Network Error', error);
      const msg = 'Unable to connect to the server. Please check your internet or try again later.';
      if (Platform.OS === 'web') alert(msg);
      else Alert.alert('Connection Error', msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <Animated.View entering={FadeInUp.duration(1000)} style={styles.heroSection}>
              <View style={[styles.logoContainer, { backgroundColor: theme.accentSoft }]}>
                <IconSymbol name="house.fill" size={40} color={theme.primary} />
              </View>
              <ThemedText type="title" style={styles.brandName}>Antima</ThemedText>
              <ThemedText style={styles.heroSubtitle}>
                {isLogin ? 'Continuing our support for you' : 'Dignified assistance in your time of need'}
              </ThemedText>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(800)} style={styles.formContainer}>
              <View style={styles.formHeader}>
                <ThemedText style={styles.formTitle}>
                  {isLogin ? 'Sign In' : 'Create Account'}
                </ThemedText>
                <ThemedText style={styles.formSubtitle}>
                  {isLogin ? 'Enter your credentials to access your account' : 'Register to get personalized funeral assistance'}
                </ThemedText>
              </View>

              <View style={styles.form}>
                {!isLogin && (
                  <Animated.View entering={FadeInDown.duration(400)}>
                    <View style={styles.inputWrapper}>
                      <ThemedText style={styles.label}>Full Name</ThemedText>
                      <TextInput
                        placeholder="e.g. Rahul Sharma"
                        placeholderTextColor={theme.neutral600}
                        value={name}
                        onChangeText={setName}
                        style={[styles.input, { color: theme.text, backgroundColor: theme.neutral100 }]}
                      />
                    </View>
                    
                    <View style={styles.inputWrapper}>
                      <ThemedText style={styles.label}>Phone Number</ThemedText>
                      <TextInput
                        placeholder="+91 98765 43210"
                        placeholderTextColor={theme.neutral600}
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                        style={[styles.input, { color: theme.text, backgroundColor: theme.neutral100 }]}
                      />
                    </View>
                  </Animated.View>
                )}
                
                <View style={styles.inputWrapper}>
                  <ThemedText style={styles.label}>Email Address</ThemedText>
                  <TextInput
                    placeholder="name@example.com"
                    placeholderTextColor={theme.neutral600}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
                    style={[styles.input, { color: theme.text, backgroundColor: theme.neutral100 }]}
                  />
                </View>
                
                <View style={styles.inputWrapper}>
                  <ThemedText style={styles.label}>Password</ThemedText>
                  <TextInput
                    placeholder="••••••••"
                    placeholderTextColor={theme.neutral600}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={[styles.input, { color: theme.text, backgroundColor: theme.neutral100 }]}
                  />
                </View>

                <TouchableOpacity 
                  activeOpacity={0.8}
                  style={[styles.primaryButton, { backgroundColor: theme.primary }]} 
                  onPress={handleAuth}
                  disabled={loading}
                >
                  {loading ? <ActivityIndicator color="#FFF" /> : (
                    <ThemedText style={styles.buttonText}>
                      {isLogin ? 'Sign In' : 'Create My Account'}
                    </ThemedText>
                  )}
                </TouchableOpacity>

                <TouchableOpacity 
                  onPress={() => setIsLogin(!isLogin)} 
                  style={styles.switchContainer}
                >
                  <ThemedText style={styles.switchText}>
                    {isLogin ? "New to Antima? " : "Already have an account? "}
                    <ThemedText style={{ color: theme.primary, fontWeight: '700' }}>
                      {isLogin ? 'Create Account' : 'Sign In'}
                    </ThemedText>
                  </ThemedText>
                </TouchableOpacity>
              </View>
            </Animated.View>
            
            <View style={styles.footer}>
              <ThemedText style={styles.footerText}>
                By continuing, you agree to our Terms of Service and Privacy Policy.
              </ThemedText>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    minHeight: height - 100,
  },
  heroSection: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 40,
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  brandName: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    fontSize: 16,
    opacity: 0.6,
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 20,
    lineHeight: 22,
  },
  formContainer: {
    flex: 1,
  },
  formHeader: {
    marginBottom: 24,
  },
  formTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: 14,
    opacity: 0.5,
    lineHeight: 20,
  },
  form: {
    gap: 12,
  },
  inputWrapper: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    opacity: 0.8,
  },
  input: {
    height: 56,
    borderRadius: 16,
    paddingHorizontal: 16,
    fontSize: 16,
  },
  primaryButton: {
    height: 58,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  switchContainer: {
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 10,
  },
  switchText: {
    fontSize: 15,
    opacity: 0.7,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
    paddingBottom: 20,
  },
  footerText: {
    fontSize: 12,
    opacity: 0.4,
    textAlign: 'center',
  },
});

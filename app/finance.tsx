import React from 'react';
import { StyleSheet, ScrollView, View, TouchableOpacity, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';

const SCHEMES = [
  { id: '1', title: 'PM Jeevan Jyoti Bima Yojana', description: 'Life insurance cover of ₹2 Lakh for people in age group 18-50 years.', link: 'https://jansuraksha.gov.in/' },
  { id: '2', title: 'EPFO Death Claim', description: 'Guidance on Form 20, Form 10D, and Form 5IF for PF withdrawal.', link: 'https://www.epfindia.gov.in/' },
  { id: '3', title: 'Widow Pension Scheme', description: 'State-specific financial assistance for widows.', link: 'https://nsap.nic.in/' },
  { id: '4', title: 'Bank Account Nomination', description: 'Process to claim balance from deceased person\'s bank accounts.', link: '#' },
];

export default function FinanceScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const router = useRouter();

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <IconSymbol name="chevron.left" size={24} color={theme.text} />
          </TouchableOpacity>
          <ThemedText type="title">Financial Advisory</ThemedText>
          <ThemedText style={styles.subtitle}>Claim benefits and manage entitlements</ThemedText>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={[styles.infoBox, { backgroundColor: theme.primary }]}>
            <ThemedText style={styles.infoTitle}>Did you know?</ThemedText>
            <ThemedText style={styles.infoText}>
              Most Indian citizens are covered under PM Suraksha Bima Yojana through their bank accounts. You might be entitled to ₹2 Lakhs.
            </ThemedText>
          </View>

          <ThemedText type="subtitle" style={styles.sectionTitle}>Applicable Schemes</ThemedText>
          
          {SCHEMES.map(scheme => (
            <Card key={scheme.id} style={styles.schemeCard}>
              <ThemedText type="subtitle" style={styles.schemeTitle}>{scheme.title}</ThemedText>
              <ThemedText style={styles.schemeDesc}>{scheme.description}</ThemedText>
              <TouchableOpacity 
                style={styles.linkButton} 
                onPress={() => scheme.link !== '#' && Linking.openURL(scheme.link)}
              >
                <ThemedText style={{ color: theme.primary, fontWeight: '600' }}>View Process & Documents</ThemedText>
                <IconSymbol name="chevron.right" size={16} color={theme.primary} />
              </TouchableOpacity>
            </Card>
          ))}

          <View style={styles.advisorCard}>
            <IconSymbol name="person" size={40} color={theme.primary} />
            <View style={{ flex: 1, marginLeft: 16 }}>
              <ThemedText style={{ fontWeight: 'bold', fontSize: 16 }}>Connect with Advisor</ThemedText>
              <ThemedText style={{ fontSize: 12, opacity: 0.6 }}>For complex insurance or property claims</ThemedText>
            </View>
            <TouchableOpacity style={[styles.callButton, { backgroundColor: theme.primary }]}>
              <ThemedText style={{ color: '#FFF', fontWeight: 'bold' }}>Call</ThemedText>
            </TouchableOpacity>
          </View>
          
          <View style={{ height: 40 }} />
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
  },
  backButton: {
    marginBottom: 12,
  },
  subtitle: {
    opacity: 0.6,
    marginTop: 4,
  },
  content: {
    padding: 20,
  },
  infoBox: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 24,
  },
  infoTitle: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 8,
  },
  infoText: {
    color: 'rgba(255,255,255,0.9)',
    lineHeight: 22,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  schemeCard: {
    marginBottom: 16,
  },
  schemeTitle: {
    fontSize: 16,
  },
  schemeDesc: {
    fontSize: 14,
    opacity: 0.7,
    marginTop: 8,
    lineHeight: 20,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  advisorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#F9F9F9',
    borderRadius: 16,
    marginTop: 8,
  },
  callButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
});

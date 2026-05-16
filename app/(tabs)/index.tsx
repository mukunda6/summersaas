import React from 'react';
import { StyleSheet, ScrollView, View, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInRight, SlideInUp } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Card } from '@/components/ui/Card';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');

export default function AntimaHomeScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const router = useRouter();
  const theme = Colors[colorScheme];

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          
          {/* Header Section */}
          <Animated.View entering={FadeInDown.duration(800)} style={styles.header}>
            <View>
              <ThemedText style={styles.greeting}>Supporting You Through</ThemedText>
              <ThemedText type="title" style={styles.appName}>Antima</ThemedText>
            </View>
            <TouchableOpacity style={[styles.profileBtn, { backgroundColor: theme.neutral100 }]}>
              <IconSymbol name="house.fill" size={24} color={theme.primary} />
            </TouchableOpacity>
          </Animated.View>

          {/* Emergency Card */}
          <Animated.View entering={SlideInUp.delay(200)} style={[styles.emergencyCard, { backgroundColor: theme.accentSoft }]}>
            <View style={styles.emergencyInfo}>
              <View style={[styles.emergencyIcon, { backgroundColor: theme.primary }]}>
                <IconSymbol name="bell.fill" size={24} color="#FFF" />
              </View>
              <View>
                <ThemedText style={styles.emergencyTitle}>Immediate Assistance</ThemedText>
                <ThemedText style={styles.emergencySubtitle}>Ambulance & Emergency Services</ThemedText>
              </View>
            </View>
            <TouchableOpacity 
              style={[styles.urgentBtn, { backgroundColor: theme.primary }]}
              onPress={() => router.push('/notify')}
            >
              <ThemedText style={styles.urgentBtnText}>Get Help</ThemedText>
            </TouchableOpacity>
          </Animated.View>

          {/* Featured Guidance */}
          <Animated.View entering={FadeInDown.delay(400)} style={[styles.featuredContainer, { backgroundColor: theme.primary }]}>
            <ThemedText style={styles.featuredLabel}>GUIDANCE</ThemedText>
            <ThemedText style={styles.featuredTitle}>What to do in the first 24 hours?</ThemedText>
            <ThemedText style={styles.featuredDesc}>
              A step-by-step compassionate guide to help you manage the immediate procedures and rituals.
            </ThemedText>
            <TouchableOpacity style={styles.readMoreBtn} onPress={() => router.push('/store')}>
              <ThemedText style={styles.readMoreText}>Start Guide</ThemedText>
              <IconSymbol name="house.fill" size={16} color="#FFF" />
            </TouchableOpacity>
          </Animated.View>

          {/* Quick Actions Grid */}
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">Care Services</ThemedText>
            <TouchableOpacity onPress={() => router.push('/store')}>
              <ThemedText style={{ color: theme.primary, fontWeight: '600' }}>View All</ThemedText>
            </TouchableOpacity>
          </View>

          <View style={styles.grid}>
            <Animated.View entering={FadeInRight.delay(600)} style={styles.gridItem}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: '#FFF' }]}
                onPress={() => router.push('/store')}
              >
                <View style={[styles.iconBox, { backgroundColor: '#F0F4FF' }]}>
                  <IconSymbol name="cart.fill" size={24} color="#3B82F6" />
                </View>
                <ThemedText style={styles.actionTitle}>Marketplace</ThemedText>
                <ThemedText style={styles.actionSubtitle}>Items & Services</ThemedText>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View entering={FadeInRight.delay(700)} style={styles.gridItem}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: '#FFF' }]}
                onPress={() => router.push('/notify')}
              >
                <View style={[styles.iconBox, { backgroundColor: '#FFF5F5' }]}>
                  <IconSymbol name="bell.fill" size={24} color="#EF4444" />
                </View>
                <ThemedText style={styles.actionTitle}>Broadcaster</ThemedText>
                <ThemedText style={styles.actionSubtitle}>Notify Family</ThemedText>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View entering={FadeInRight.delay(800)} style={styles.gridItem}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: '#FFF' }]}
                onPress={() => router.push('/store')}
              >
                <View style={[styles.iconBox, { backgroundColor: '#F0FFF4' }]}>
                  <IconSymbol name="house.fill" size={24} color="#10B981" />
                </View>
                <ThemedText style={styles.actionTitle}>Priests</ThemedText>
                <ThemedText style={styles.actionSubtitle}>Book Pandit</ThemedText>
              </TouchableOpacity>
            </Animated.View>

            <Animated.View entering={FadeInRight.delay(900)} style={styles.gridItem}>
              <TouchableOpacity 
                style={[styles.actionCard, { backgroundColor: '#FFF' }]}
                onPress={() => router.push('/store')}
              >
                <View style={[styles.iconBox, { backgroundColor: '#FFFBEB' }]}>
                  <IconSymbol name="house.fill" size={24} color="#F59E0B" />
                </View>
                <ThemedText style={styles.actionTitle}>Vans</ThemedText>
                <ThemedText style={styles.actionSubtitle}>Transport</ThemedText>
              </TouchableOpacity>
            </Animated.View>
          </View>

          {/* Upcoming Events */}
          <View style={styles.sectionHeader}>
            <ThemedText type="subtitle">My Active Bookings</ThemedText>
          </View>
          
          <Animated.View entering={FadeInDown.delay(1000)} style={[styles.bookingCard, { backgroundColor: '#FFF' }]}>
            <View style={styles.bookingStatus}>
              <View style={[styles.statusDot, { backgroundColor: '#10B981' }]} />
              <ThemedText style={styles.statusText}>Confirmed</ThemedText>
            </View>
            <ThemedText style={styles.bookingTitle}>Professional Pandit (Ceremony)</ThemedText>
            <ThemedText style={styles.bookingTime}>Tomorrow, 10:30 AM • Nigambodh Ghat</ThemedText>
            <TouchableOpacity style={styles.trackBtn}>
              <ThemedText style={{ color: theme.primary, fontWeight: '700' }}>Contact Service Provider</ThemedText>
            </TouchableOpacity>
          </Animated.View>

          <View style={{ height: 100 }} />
        </ScrollView>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    opacity: 0.6,
  },
  appName: {
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: -0.5,
  },
  profileBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  emergencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  emergencyIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emergencyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  emergencySubtitle: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 2,
  },
  urgentBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  urgentBtnText: {
    color: '#FFF',
    fontSize: 13,
    fontWeight: 'bold',
  },
  featuredContainer: {
    padding: 24,
    borderRadius: 28,
    marginBottom: 32,
  },
  featuredLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  featuredTitle: {
    color: '#FFF',
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 8,
  },
  featuredDesc: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    lineHeight: 22,
    marginTop: 12,
  },
  readMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    gap: 8,
  },
  readMoreText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  gridItem: {
    width: '48%',
    marginBottom: 16,
  },
  actionCard: {
    padding: 16,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  actionSubtitle: {
    fontSize: 12,
    opacity: 0.5,
    marginTop: 2,
  },
  bookingCard: {
    padding: 20,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  bookingStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 12,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#10B981',
  },
  bookingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  bookingTime: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 6,
  },
  trackBtn: {
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
});

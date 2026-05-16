import React from 'react';
import { StyleSheet, ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function AntimaMoreScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Log Out",
      "Are you sure you want to log out of Antima?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Log Out", style: "destructive", onPress: () => router.replace('/login') }
      ]
    );
  };

  const MENU_ITEMS = [
    { id: '1', title: 'Financial Advisory', subtitle: 'Insurance, schemes & document vault', icon: 'cart.fill', route: null },
    { id: '2', title: 'My Bookings', subtitle: 'Track active services and history', icon: 'bell.fill', route: null },
    { id: '3', title: 'Family Profile', subtitle: 'Manage emergency contacts', icon: 'house.fill', route: null },
    { id: '4', title: 'Language', subtitle: 'English, Hindi, etc.', icon: 'house.fill', route: null },
    { id: '5', title: 'About Antima', subtitle: 'Our mission and commitment', icon: 'ellipsis.circle.fill', route: null },
    { id: '6', title: 'Support & Feedback', subtitle: '24/7 dedicated assistance', icon: 'bell.fill', route: null },
  ];

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <View style={styles.header}>
          <ThemedText type="title">Settings & More</ThemedText>
        </View>

        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <Animated.View entering={FadeInDown.duration(800)}>
            <View style={[styles.profileSection, { backgroundColor: theme.neutral100 }]}>
              <View style={[styles.avatar, { backgroundColor: theme.primary }]}>
                <ThemedText style={styles.avatarText}>R</ThemedText>
              </View>
              <View>
                <ThemedText style={styles.userName}>Rahul Sharma</ThemedText>
                <ThemedText style={styles.userEmail}>rahul.s@example.com</ThemedText>
              </View>
              <TouchableOpacity style={styles.editBtn}>
                <IconSymbol name="house.fill" size={16} color={theme.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.menuContainer}>
              {MENU_ITEMS.map((item, index) => (
                <TouchableOpacity 
                  key={item.id} 
                  style={[styles.menuItem, { borderBottomColor: theme.neutral100 }]}
                  onPress={() => item.route && router.push(item.route)}
                >
                  <View style={[styles.iconBox, { backgroundColor: theme.neutral100 }]}>
                    <IconSymbol name={item.icon as any} size={20} color={theme.primary} />
                  </View>
                  <View style={styles.menuLeft}>
                    <ThemedText style={styles.menuTitle}>{item.title}</ThemedText>
                    <ThemedText style={styles.menuSubtitle}>{item.subtitle}</ThemedText>
                  </View>
                  <IconSymbol name="house.fill" size={18} color={theme.neutral600} />
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <IconSymbol name="house.fill" size={20} color={theme.error} />
              <ThemedText style={{ color: theme.error, fontWeight: '700', marginLeft: 10 }}>Log Out</ThemedText>
            </TouchableOpacity>

            <View style={styles.versionContainer}>
              <ThemedText style={styles.versionText}>Antima v1.0.0 (Production)</ThemedText>
              <ThemedText style={styles.versionText}>Dedicated to Compassionate Care</ThemedText>
            </View>
          </Animated.View>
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
    padding: 24,
    paddingBottom: 10,
  },
  content: {
    padding: 24,
    paddingTop: 0,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: 14,
    opacity: 0.5,
    marginTop: 2,
  },
  editBtn: {
    marginLeft: 'auto',
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuLeft: {
    flex: 1,
  },
  menuTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  menuSubtitle: {
    fontSize: 12,
    opacity: 0.5,
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 18,
    borderRadius: 18,
    backgroundColor: '#FFF5F5',
    marginTop: 20,
  },
  versionContainer: {
    marginTop: 40,
    alignItems: 'center',
    paddingBottom: 40,
  },
  versionText: {
    fontSize: 12,
    opacity: 0.3,
    marginBottom: 4,
  },
});

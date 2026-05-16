import React, { useState } from 'react';
import { 
  StyleSheet, 
  ScrollView, 
  View, 
  TouchableOpacity, 
  Alert, 
  TextInput, 
  ActivityIndicator,
  Platform,
  Dimensions
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ContactList } from '@/components/ContactList';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { API_URL } from '@/constants/config';
import Animated, { FadeIn, FadeInDown, SlideInRight, SlideInLeft } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const DUMMY_CONTACTS = [
  { id: '1', name: 'Ramesh Kumar', phone: '+91 98765 43210', selected: false },
  { id: '2', name: 'Suresh Raina', phone: '+91 98765 43211', selected: false },
  { id: '3', name: 'Priya Sharma', phone: '+91 98765 43212', selected: false },
  { id: '4', name: 'Anjali Gupta', phone: '+91 98765 43213', selected: false },
  { id: '5', name: 'Vikram Singh', phone: '+91 98765 43214', selected: false },
  { id: '6', name: 'Deepak Verma', phone: '+91 98765 43215', selected: false },
  { id: '7', name: 'Suman Devi', phone: '+91 98765 43216', selected: false },
];

export default function AntimaNotifyScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  
  const [step, setStep] = useState(1); // 1: Select, 2: Preview, 3: Success
  const [contacts, setContacts] = useState(DUMMY_CONTACTS);
  const [language, setLanguage] = useState('English');
  const [message, setMessage] = useState('It is with heavy heart we inform you of the passing of Shri [Name]. The final rites will be held at [Location] on [Date] at [Time].');
  const [loading, setLoading] = useState(false);
  
  // Custom Entry State
  const [customName, setCustomName] = useState('');
  const [customPhone, setCustomPhone] = useState('');

  const toggleContact = (id: string) => {
    setContacts(prev => prev.map(c => c.id === id ? { ...c, selected: !c.selected } : c));
  };

  const selectedCount = contacts.filter(c => c.selected).length;

  const handleSend = () => {
    const selectedContacts = contacts.filter(c => c.selected);
    
    Alert.alert(
      "Confirm Broadcast",
      `This will initiate automated calls and send SMS to ${selectedCount} contacts. Our support team will monitor the delivery.`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Broadcast Now", 
          onPress: () => {
            setLoading(true);
            fetch(`${API_URL}/notify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                contacts: selectedContacts, 
                message, 
                language 
              })
            })
            .then(res => {
              if (!res.ok) throw new Error('Failed to send');
              return res.json();
            })
            .then(data => {
              setLoading(false);
              if (data.success) {
                setStep(3);
              } else {
                Alert.alert("Error", data.message || "Failed to trigger notifications");
              }
            })
            .catch(err => {
              setLoading(false);
              console.error(err);
              Alert.alert("Error", "Network error. Please ensure the Antima API is running.");
            });
          } 
        }
      ]
    );
  };

  if (step === 1) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView edges={['top']} style={{ flex: 1 }}>
          <Animated.View entering={FadeInDown} style={styles.header}>
            <ThemedText type="title">Notification Agent</ThemedText>
            <ThemedText style={styles.subtitle}>Compassionate broadcast service for family & friends</ThemedText>
          </Animated.View>

          <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
            <View style={[styles.searchBar, { backgroundColor: theme.neutral100 }]}>
              <IconSymbol name="magnifyingglass" size={20} color={theme.neutral600} />
              <TextInput 
                placeholder="Search family or friends..." 
                placeholderTextColor={theme.neutral600}
                style={[styles.searchInput, { color: theme.text }]}
              />
            </View>

            {/* Manual Entry Section */}
            <View style={[styles.manualSection, { backgroundColor: theme.primary + '08' }]}>
              <ThemedText style={styles.sectionLabel}>Direct Notification</ThemedText>
              <View style={styles.manualInputs}>
                <TextInput 
                  placeholder="Person Name"
                  placeholderTextColor={theme.neutral400}
                  style={[styles.manualInput, { backgroundColor: '#FFF' }]}
                  value={customName}
                  onChangeText={setCustomName}
                />
                <TextInput 
                  placeholder="Phone Number"
                  placeholderTextColor={theme.neutral400}
                  keyboardType="phone-pad"
                  style={[styles.manualInput, { backgroundColor: '#FFF' }]}
                  value={customPhone}
                  onChangeText={setCustomPhone}
                />
              </View>
              <TouchableOpacity 
                style={[styles.addBtn, { backgroundColor: theme.primary }]}
                onPress={() => {
                  if (customName && customPhone) {
                    const newContact = { 
                      id: Date.now().toString(), 
                      name: customName, 
                      phone: customPhone, 
                      selected: true 
                    };
                    setContacts([newContact, ...contacts]);
                    setCustomName('');
                    setCustomPhone('');
                  } else {
                    Alert.alert("Missing Info", "Please enter both name and phone number.");
                  }
                }}
              >
                <ThemedText style={styles.addBtnText}>Add to Call List</ThemedText>
              </TouchableOpacity>
            </View>

            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <ThemedText type="subtitle">Frequent Contacts</ThemedText>
                <TouchableOpacity onPress={() => setContacts(contacts.map(c => ({...c, selected: true})))}>
                  <ThemedText style={{ color: theme.primary, fontWeight: '600' }}>Select All</ThemedText>
                </TouchableOpacity>
              </View>
              <ContactList contacts={contacts} onToggle={toggleContact} />
            </View>
          </ScrollView>

          <View style={[styles.footer, { backgroundColor: theme.background }]}>
            <TouchableOpacity 
              style={[
                styles.primaryButton, 
                { backgroundColor: theme.primary, opacity: selectedCount > 0 ? 1 : 0.5 }
              ]} 
              disabled={selectedCount === 0}
              onPress={() => setStep(2)}
            >
              <ThemedText style={styles.primaryButtonText}>
                Preview Message ({selectedCount})
              </ThemedText>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  if (step === 2) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView edges={['top']} style={{ flex: 1 }}>
          <Animated.View entering={SlideInRight} style={styles.header}>
            <TouchableOpacity onPress={() => setStep(1)} style={styles.backBtn}>
              <IconSymbol name="house.fill" size={16} color={theme.primary} />
              <ThemedText style={{ color: theme.primary, marginLeft: 4, fontWeight: '600' }}>Back</ThemedText>
            </TouchableOpacity>
            <ThemedText type="title">Broadcast Preview</ThemedText>
            <ThemedText style={styles.subtitle}>Personalize your automated notification</ThemedText>
          </Animated.View>

          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.langSelector}>
              {['English', 'Hindi', 'Telugu', 'Tamil'].map(lang => (
                <TouchableOpacity 
                  key={lang} 
                  style={[
                    styles.langChip, 
                    { borderColor: theme.neutral300 },
                    language === lang && { backgroundColor: theme.primary, borderColor: theme.primary }
                  ]}
                  onPress={() => setLanguage(lang)}
                >
                  <ThemedText style={[
                    styles.langText, 
                    language === lang && { color: '#FFF' }
                  ]}>{lang}</ThemedText>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[styles.messageBox, { backgroundColor: theme.neutral100 }]}>
              <View style={styles.msgHeader}>
                <ThemedText style={styles.label}>Broadcast Content</ThemedText>
                <IconSymbol name="house.fill" size={14} color={theme.neutral600} />
              </View>
              <TextInput
                multiline
                value={message}
                onChangeText={setMessage}
                style={[styles.messageInput, { color: theme.text }]}
              />
            </View>

            <View style={[styles.statsRow, { backgroundColor: theme.neutral100 }]}>
              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>{selectedCount}</ThemedText>
                <ThemedText style={styles.statLabel}>Contacts</ThemedText>
              </View>
              <View style={styles.verticalDivider} />
              <View style={styles.stat}>
                <ThemedText style={styles.statValue}>Automated</ThemedText>
                <ThemedText style={styles.statLabel}>Call + SMS</ThemedText>
              </View>
            </View>
            
            <View style={[styles.infoBanner, { backgroundColor: theme.accentSoft }]}>
              <IconSymbol name="house.fill" size={16} color={theme.primary} />
              <ThemedText style={styles.infoText}>
                Recipients will receive an automated call in your name followed by a text message.
              </ThemedText>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <TouchableOpacity 
              style={[styles.primaryButton, { backgroundColor: theme.primary }]} 
              onPress={handleSend}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFF" />
              ) : (
                <ThemedText style={styles.primaryButtonText}>Send Notifications Now</ThemedText>
              )}
            </TouchableOpacity>
          </View>

        </SafeAreaView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.successContainer}>
        <Animated.View entering={FadeIn.duration(800)} style={styles.successContent}>
          <View style={[styles.successIcon, { backgroundColor: '#E6F9EF' }]}>
            <IconSymbol name="house.fill" size={48} color="#16A34A" />
          </View>
          <ThemedText type="title" style={{ marginTop: 24 }}>Broadcast Started</ThemedText>
          <ThemedText style={styles.successDesc}>
            Your automated notifications are now being delivered. We will notify you once all family members have been successfully reached.
          </ThemedText>
          
          <TouchableOpacity 
            style={[styles.primaryButton, { backgroundColor: theme.primary, width: '100%', marginTop: 40 }]} 
            onPress={() => setStep(1)}
          >
            <ThemedText style={styles.primaryButtonText}>Monitor Progress</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryAction} onPress={() => setStep(1)}>
            <ThemedText style={{ color: theme.primary, fontWeight: '600' }}>Broadcast to More Contacts</ThemedText>
          </TouchableOpacity>
        </Animated.View>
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
    paddingBottom: 10,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.6,
    marginTop: 4,
  },
  content: {
    padding: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    marginBottom: 24,
  },
  searchInput: {
    marginLeft: 10,
    fontSize: 16,
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 16,
  },
  manualSection: {
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    opacity: 0.5,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 16,
  },
  manualInputs: {
    gap: 12,
    marginBottom: 16,
  },
  manualInput: {
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  addBtn: {
    height: 50,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addBtnText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    marginBottom: 16,
  },
  footer: {
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? 20 : 30,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  primaryButton: {
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  langSelector: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  langChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
  },
  langText: {
    fontSize: 14,
    fontWeight: '500',
  },
  messageBox: {
    padding: 20,
    borderRadius: 20,
    marginBottom: 24,
  },
  msgHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    fontWeight: 'bold',
    opacity: 0.4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  messageInput: {
    fontSize: 16,
    lineHeight: 24,
    minHeight: 150,
    textAlignVertical: 'top',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  stat: {
    alignItems: 'center',
    flex: 1,
  },
  verticalDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E2E8F0',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.5,
    marginTop: 4,
  },
  infoBanner: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    alignItems: 'flex-start',
    gap: 12,
  },
  infoText: {
    fontSize: 13,
    opacity: 0.7,
    flex: 1,
    lineHeight: 18,
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
  },
  successContent: {
    alignItems: 'center',
  },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  successDesc: {
    textAlign: 'center',
    opacity: 0.6,
    marginTop: 16,
    lineHeight: 24,
    fontSize: 15,
  },
  secondaryAction: {
    marginTop: 24,
    padding: 10,
  },
});

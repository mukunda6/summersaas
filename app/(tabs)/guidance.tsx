import React, { useState } from 'react';
import { 
  StyleSheet, 
  ScrollView, 
  View, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { RitualChecklist } from '@/components/RitualChecklist';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import Animated, { FadeIn, FadeInDown, SlideInRight } from 'react-native-reanimated';

const RITUAL_DATA = {
  Hindu: [
    { id: 'h1', title: 'Antyesti (Last Rites)', description: 'Bathing of the body and shrouding in fresh cloth.', completed: false, timeEstimate: '1-2 hours' },
    { id: 'h2', title: 'Cremation (Mukhagni)', description: 'Ceremonial lighting of the pyre by the eldest son/relative.', completed: false, timeEstimate: '3-4 hours' },
    { id: 'h3', title: 'Asthi Sanchay', description: 'Collection of ashes for immersion in holy water.', completed: false, timeEstimate: 'Day 3' },
    { id: 'h4', title: 'Terahvin', description: 'The 13th day ritual and community meal.', completed: false, timeEstimate: 'Day 13' },
  ],
  Muslim: [
    { id: 'm1', title: 'Ghusl', description: 'Ritual washing of the body by family members.', completed: false, timeEstimate: '1 hour' },
    { id: 'm2', title: 'Kafan', description: 'Wrapping the body in simple white cloth.', completed: false, timeEstimate: '30 mins' },
    { id: 'm3', title: 'Salat al-Janazah', description: 'Funeral prayer led by Imam.', completed: false, timeEstimate: '1 hour' },
    { id: 'm4', title: 'Dafan (Burial)', description: 'Lowering the body into the grave facing Mecca.', completed: false, timeEstimate: '1 hour' },
  ],
};

export default function AntimaGuidanceScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  
  const [setupComplete, setSetupComplete] = useState(false);
  const [religion, setReligion] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [tasks, setTasks] = useState<any[]>([]);

  const handleSetup = () => {
    if (!religion || !region) {
      Alert.alert('Selection Required', 'Please choose a tradition and region to personalize your guide.');
      return;
    }
    const selectedTasks = RITUAL_DATA[religion as keyof typeof RITUAL_DATA] || [];
    setTasks(selectedTasks);
    setSetupComplete(true);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  if (!setupComplete) {
    return (
      <ThemedView style={styles.container}>
        <SafeAreaView edges={['top']} style={{ flex: 1 }}>
          <ScrollView contentContainerStyle={styles.setupContent} showsVerticalScrollIndicator={false}>
            <Animated.View entering={FadeInDown} style={styles.setupHeader}>
              <View style={[styles.setupIcon, { backgroundColor: theme.accentSoft }]}>
                <IconSymbol name="brain.fill" size={32} color={theme.primary} />
              </View>
              <ThemedText type="title">Personalized Guidance</ThemedText>
              <ThemedText style={styles.setupSubtitle}>
                Every tradition has its own way of honoring the departed. Let us guide you through yours.
              </ThemedText>
            </Animated.View>
            
            <View style={styles.setupSection}>
              <ThemedText style={styles.label}>Faith & Tradition</ThemedText>
              <View style={styles.optionsGrid}>
                {['Hindu', 'Muslim', 'Sikh', 'Christian'].map((r) => (
                  <TouchableOpacity 
                    key={r}
                    activeOpacity={0.8}
                    style={[
                      styles.optionButton, 
                      { borderColor: theme.neutral300 },
                      religion === r && { backgroundColor: theme.primary, borderColor: theme.primary }
                    ]}
                    onPress={() => setReligion(r)}
                  >
                    <ThemedText style={[styles.optionText, religion === r && { color: '#FFF' }]}>{r}</ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={styles.setupSection}>
              <ThemedText style={styles.label}>Regional Customs</ThemedText>
              <View style={styles.optionsGrid}>
                {['North', 'South', 'East', 'West'].map((reg) => (
                  <TouchableOpacity 
                    key={reg}
                    activeOpacity={0.8}
                    style={[
                      styles.optionButton, 
                      { borderColor: theme.neutral300 },
                      region === reg && { backgroundColor: theme.primary, borderColor: theme.primary }
                    ]}
                    onPress={() => setRegion(reg)}
                  >
                    <ThemedText style={[styles.optionText, region === reg && { color: '#FFF' }]}>{reg}</ThemedText>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>

          <View style={styles.setupFooter}>
            <TouchableOpacity 
              style={[styles.generateBtn, { backgroundColor: theme.primary }]} 
              onPress={handleSetup}
            >
              <ThemedText style={styles.generateBtnText}>Show Guidance</ThemedText>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
          <View style={styles.activeHeader}>
            <View style={styles.activeTitleRow}>
              <View>
                <ThemedText type="title">Ceremony Guide</ThemedText>
                <ThemedText style={styles.activeSubtitle}>{religion} Tradition • {region} Region</ThemedText>
              </View>
              <TouchableOpacity onPress={() => setSetupComplete(false)} style={styles.changeBtn}>
                <ThemedText style={{ color: theme.primary, fontSize: 12, fontWeight: '700' }}>CHANGE</ThemedText>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView contentContainerStyle={styles.activeContent} showsVerticalScrollIndicator={false}>
            <View style={styles.checklistSection}>
              <View style={styles.checklistHeader}>
                <ThemedText style={styles.sectionLabel}>Procedure & Rituals</ThemedText>
                <ThemedText style={styles.progressText}>
                  {tasks.filter(t => t.completed).length}/{tasks.length} Completed
                </ThemedText>
              </View>
              <RitualChecklist tasks={tasks} onToggle={toggleTask} />
            </View>

            <View style={styles.divider} />

            <ThemedText style={styles.sectionLabel}>Antima AI Assistant</ThemedText>
            <Animated.View entering={FadeIn} style={[styles.aiMessage, { backgroundColor: theme.neutral100 }]}>
              <View style={styles.aiHeader}>
                <View style={[styles.aiAvatar, { backgroundColor: theme.primary }]}>
                  <IconSymbol name="brain.fill" size={14} color="#FFF" />
                </View>
                <ThemedText style={styles.aiName}>Antima Care</ThemedText>
              </View>
              <ThemedText style={styles.aiText}>
                I've prepared the {religion} ritual path for you. You can track each step as you proceed. 
                {"\n\n"}If you have questions about specific mantras, document requirements (like Death Certificate procedures), or where to find items, just ask me below.
              </ThemedText>
            </Animated.View>
          </ScrollView>

          <View style={[styles.chatInputContainer, { borderTopColor: theme.neutral300 }]}>
            <View style={[styles.chatInputWrapper, { backgroundColor: theme.neutral100 }]}>
              <TextInput
                placeholder="Ask Antima anything..."
                placeholderTextColor={theme.neutral600}
                style={[styles.chatInput, { color: theme.text }]}
              />
              <TouchableOpacity style={[styles.sendBtn, { backgroundColor: theme.primary }]}>
                <IconSymbol name="house.fill" size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  setupContent: {
    padding: 24,
  },
  setupHeader: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  setupIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  setupSubtitle: {
    textAlign: 'center',
    opacity: 0.6,
    marginTop: 12,
    lineHeight: 22,
    paddingHorizontal: 20,
  },
  setupSection: {
    marginBottom: 32,
  },
  label: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
    opacity: 0.8,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  optionButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    minWidth: '47%',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  setupFooter: {
    padding: 24,
  },
  generateBtn: {
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  generateBtnText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  activeHeader: {
    padding: 20,
  },
  activeTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  activeSubtitle: {
    fontSize: 14,
    opacity: 0.5,
    marginTop: 4,
  },
  changeBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: '#F0F4F8',
  },
  activeContent: {
    padding: 20,
    paddingTop: 0,
  },
  checklistSection: {
    marginBottom: 24,
  },
  checklistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    opacity: 0.4,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#10B981',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 24,
  },
  aiMessage: {
    padding: 20,
    borderRadius: 24,
    borderBottomLeftRadius: 4,
    marginBottom: 40,
  },
  aiHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  aiAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiName: {
    fontSize: 14,
    fontWeight: 'bold',
    opacity: 0.8,
  },
  aiText: {
    fontSize: 15,
    lineHeight: 24,
    opacity: 0.8,
  },
  chatInputContainer: {
    padding: 16,
    borderTopWidth: 1,
  },
  chatInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    borderRadius: 24,
  },
  chatInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: 16,
    fontSize: 15,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

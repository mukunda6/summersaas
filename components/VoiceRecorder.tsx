import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TouchableOpacity,
  StyleSheet,
  Animated as RNAnimated,
  Alert,
} from 'react-native';
import { ThemedText } from './themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface VoiceRecorderProps {
  onRecordingComplete?: (uri: string) => void;
  onTTSSelected?: () => void;
  ttsText?: string;
}

export function VoiceRecorder({ onRecordingComplete, onTTSSelected, ttsText }: VoiceRecorderProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const isDark = colorScheme === 'dark';

  const [mode, setMode] = useState<'choose' | 'record' | 'tts'>('choose');
  const [recordingState, setRecordingState] = useState<'idle' | 'recording' | 'paused' | 'done'>('idle');
  const [duration, setDuration] = useState(0);
  const [playingBack, setPlayingBack] = useState(false);

  // Waveform bars animation
  const waveAnims = useRef(Array.from({ length: 20 }, () => new RNAnimated.Value(0.2))).current;
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const waveLoops = useRef<RNAnimated.CompositeAnimation[]>([]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      waveLoops.current.forEach(l => l.stop());
    };
  }, []);

  const startWaveAnimation = () => {
    waveLoops.current.forEach(l => l.stop());
    waveLoops.current = waveAnims.map((anim, i) => {
      const loop = RNAnimated.loop(
        RNAnimated.sequence([
          RNAnimated.timing(anim, {
            toValue: 0.2 + Math.random() * 0.8,
            duration: 200 + Math.random() * 400,
            useNativeDriver: false,
          }),
          RNAnimated.timing(anim, {
            toValue: 0.1 + Math.random() * 0.4,
            duration: 200 + Math.random() * 400,
            useNativeDriver: false,
          }),
        ])
      );
      setTimeout(() => loop.start(), i * 40);
      return loop;
    });
  };

  const stopWaveAnimation = () => {
    waveLoops.current.forEach(l => l.stop());
    waveAnims.forEach(a => {
      RNAnimated.timing(a, { toValue: 0.2, duration: 300, useNativeDriver: false }).start();
    });
  };

  const handleStartRecording = () => {
    setRecordingState('recording');
    setDuration(0);
    startWaveAnimation();
    timerRef.current = setInterval(() => setDuration(d => d + 1), 1000);
  };

  const handleStopRecording = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    stopWaveAnimation();
    setRecordingState('done');
    onRecordingComplete?.('mock://voice-recording.m4a');
  };

  const handleReRecord = () => {
    setRecordingState('idle');
    setDuration(0);
    setPlayingBack(false);
    stopWaveAnimation();
  };

  const handlePlayback = () => {
    if (recordingState !== 'done') return;
    setPlayingBack(p => !p);
  };

  const formatDuration = (s: number) => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  const cardBg = isDark ? '#1F2937' : '#FFFFFF';
  const primaryBlue = '#3B82F6';
  const softBlue = isDark ? 'rgba(59,130,246,0.15)' : 'rgba(59,130,246,0.08)';

  if (mode === 'choose') {
    return (
      <View style={styles.chooseContainer}>
        <ThemedText style={styles.chooseTitle}>Voice Message</ThemedText>
        <ThemedText style={[styles.chooseSubtitle, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
          A personal voice message brings warmth and comfort to recipients during difficult times.
        </ThemedText>

        <TouchableOpacity
          style={[styles.chooseCard, { backgroundColor: cardBg, borderColor: primaryBlue }]}
          onPress={() => setMode('record')}
          accessibilityLabel="Record your voice"
        >
          <View style={[styles.chooseIconWrap, { backgroundColor: softBlue }]}>
            <ThemedText style={styles.chooseEmoji}>🎙️</ThemedText>
          </View>
          <View style={styles.chooseCardText}>
            <ThemedText style={styles.chooseCardTitle}>Record Your Voice</ThemedText>
            <ThemedText style={[styles.chooseCardDesc, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
              Record a personal message from your family
            </ThemedText>
          </View>
          <ThemedText style={{ color: primaryBlue, fontSize: 20 }}>›</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.chooseCard, { backgroundColor: cardBg, borderColor: isDark ? '#374151' : '#E5E7EB' }]}
          onPress={() => { setMode('tts'); onTTSSelected?.(); }}
          accessibilityLabel="Use AI voice"
        >
          <View style={[styles.chooseIconWrap, { backgroundColor: isDark ? 'rgba(139,92,246,0.15)' : 'rgba(139,92,246,0.08)' }]}>
            <ThemedText style={styles.chooseEmoji}>🤖</ThemedText>
          </View>
          <View style={styles.chooseCardText}>
            <ThemedText style={styles.chooseCardTitle}>AI Text-to-Speech</ThemedText>
            <ThemedText style={[styles.chooseCardDesc, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
              Generate a calm, respectful voice from your message
            </ThemedText>
          </View>
          <View style={[styles.badge, { backgroundColor: '#7C3AED' }]}>
            <ThemedText style={styles.badgeText}>AI</ThemedText>
          </View>
        </TouchableOpacity>
      </View>
    );
  }

  if (mode === 'tts') {
    return (
      <View style={styles.ttsContainer}>
        <View style={[styles.ttsCard, { backgroundColor: cardBg }]}>
          <View style={[styles.ttsIconCircle, { backgroundColor: 'rgba(139,92,246,0.1)' }]}>
            <ThemedText style={{ fontSize: 32 }}>🎵</ThemedText>
          </View>
          <ThemedText style={styles.ttsTitle}>AI Voice Preview</ThemedText>
          <ThemedText style={[styles.ttsDesc, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
            A calm, compassionate voice will read your message aloud to each recipient.
          </ThemedText>
          <View style={[styles.ttsPreviewBox, { backgroundColor: isDark ? '#111827' : '#F9FAFB', borderColor: isDark ? '#374151' : '#E5E7EB' }]}>
            <ThemedText style={[styles.ttsPreviewText, { color: isDark ? '#D1D5DB' : '#4B5563' }]} numberOfLines={4}>
              {ttsText || '"We regret to inform you of the passing of a loved one. The ceremony details will be shared in the message."'}
            </ThemedText>
          </View>
          <TouchableOpacity
            style={[styles.ttsPlayBtn, { backgroundColor: '#7C3AED' }]}
            onPress={() => Alert.alert('AI Voice', 'AI text-to-speech will be powered by ElevenLabs or OpenAI in production.')}
          >
            <ThemedText style={styles.ttsPlayBtnText}>▶  Preview AI Voice</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.changeMode} onPress={() => setMode('choose')}>
            <ThemedText style={{ color: primaryBlue, fontWeight: '600' }}>← Switch to Voice Recording</ThemedText>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  // Record mode
  return (
    <View style={styles.recorderContainer}>
      <View style={[styles.recorderCard, { backgroundColor: cardBg }]}>
        {/* Waveform */}
        <View style={styles.waveformContainer}>
          {waveAnims.map((anim, i) => (
            <RNAnimated.View
              key={i}
              style={[
                styles.waveBar,
                {
                  backgroundColor: recordingState === 'recording' ? primaryBlue : (isDark ? '#374151' : '#D1D5DB'),
                  height: anim.interpolate({ inputRange: [0, 1], outputRange: [4, 48] }),
                },
              ]}
            />
          ))}
        </View>

        {/* Duration */}
        <ThemedText style={[styles.durationText, { color: recordingState === 'recording' ? '#EF4444' : theme.text }]}>
          {recordingState === 'recording' ? '🔴 ' : ''}{formatDuration(duration)}
        </ThemedText>

        {/* Status label */}
        <ThemedText style={[styles.recordStatus, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>
          {recordingState === 'idle' && 'Press and hold the mic to begin recording'}
          {recordingState === 'recording' && 'Recording… Speak clearly and with care'}
          {recordingState === 'done' && 'Recording complete — preview or re-record'}
        </ThemedText>

        {/* Controls */}
        <View style={styles.controls}>
          {recordingState !== 'done' ? (
            <TouchableOpacity
              style={[
                styles.micBtn,
                { backgroundColor: recordingState === 'recording' ? '#EF4444' : primaryBlue }
              ]}
              onPress={recordingState === 'idle' ? handleStartRecording : handleStopRecording}
              accessibilityLabel={recordingState === 'idle' ? 'Start recording' : 'Stop recording'}
            >
              <ThemedText style={styles.micBtnIcon}>
                {recordingState === 'recording' ? '■' : '🎙️'}
              </ThemedText>
            </TouchableOpacity>
          ) : (
            <View style={styles.doneControls}>
              <TouchableOpacity
                style={[styles.controlBtn, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}
                onPress={handleReRecord}
                accessibilityLabel="Re-record"
              >
                <ThemedText style={styles.controlBtnText}>↺  Re-record</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.controlBtn, { backgroundColor: playingBack ? '#EF4444' : primaryBlue }]}
                onPress={handlePlayback}
                accessibilityLabel={playingBack ? 'Pause' : 'Play recording'}
              >
                <ThemedText style={[styles.controlBtnText, { color: '#FFF' }]}>
                  {playingBack ? '⏸  Pause' : '▶  Play'}
                </ThemedText>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.changeMode} onPress={() => setMode('choose')}>
          <ThemedText style={{ color: primaryBlue, fontWeight: '600', fontSize: 13 }}>
            ← Back to options
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Choose mode
  chooseContainer: { gap: 12 },
  chooseTitle: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
  chooseSubtitle: { fontSize: 13, lineHeight: 20, marginBottom: 12 },
  chooseCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    gap: 14,
  },
  chooseIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chooseEmoji: { fontSize: 22 },
  chooseCardText: { flex: 1 },
  chooseCardTitle: { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  chooseCardDesc: { fontSize: 12, lineHeight: 16 },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  badgeText: { color: '#FFF', fontSize: 11, fontWeight: '700' },
  // TTS mode
  ttsContainer: {},
  ttsCard: { borderRadius: 20, padding: 24, alignItems: 'center', gap: 12 },
  ttsIconCircle: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center' },
  ttsTitle: { fontSize: 18, fontWeight: '700' },
  ttsDesc: { fontSize: 13, textAlign: 'center', lineHeight: 20 },
  ttsPreviewBox: { width: '100%', borderRadius: 12, padding: 14, borderWidth: 1 },
  ttsPreviewText: { fontSize: 13, lineHeight: 20, fontStyle: 'italic' },
  ttsPlayBtn: { paddingVertical: 14, paddingHorizontal: 32, borderRadius: 14, width: '100%', alignItems: 'center' },
  ttsPlayBtnText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  // Record mode
  recorderContainer: {},
  recorderCard: { borderRadius: 20, padding: 24, alignItems: 'center', gap: 16 },
  waveformContainer: { flexDirection: 'row', alignItems: 'center', height: 56, gap: 3 },
  waveBar: { width: 4, borderRadius: 2 },
  durationText: { fontSize: 28, fontWeight: '700', letterSpacing: 2 },
  recordStatus: { fontSize: 13, textAlign: 'center', lineHeight: 18 },
  controls: { width: '100%', alignItems: 'center' },
  micBtn: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  micBtnIcon: { fontSize: 28 },
  doneControls: { flexDirection: 'row', gap: 12, width: '100%' },
  controlBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  controlBtnText: { fontWeight: '700', fontSize: 14 },
  changeMode: { marginTop: 4 },
});

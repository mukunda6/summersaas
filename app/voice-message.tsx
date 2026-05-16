import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Audio } from 'expo-av';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function VoiceMessage() {
  const { contacts, ceremony, channels } = useLocalSearchParams();
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [voiceUrl, setVoiceUrlState] = useState<string | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const router = useRouter();

  async function startRecording() {
    try {
      await Audio.requestPermissionsAsync();
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const { recording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      setRecording(recording);
      setIsRecording(true);
    } catch (err) {
      console.error('Failed to start recording', err);
    }
  }

  async function stopRecording() {
    setIsRecording(false);
    await recording?.stopAndUnloadAsync();
    const uri = recording?.getURI();
    setVoiceUrlState(uri || null);
    setRecording(null);
  }

  async function playPreview() {
    if (!voiceUrl) return;
    const { sound } = await Audio.Sound.createAsync({ uri: voiceUrl });
    setIsPlaying(true);
    await sound.playAsync();
    sound.setOnPlaybackStatusUpdate((status) => {
      if (status.isLoaded && !status.isPlaying && status.didJustFinish) {
        setIsPlaying(false);
      }
    });
  }

  const proceed = () => {
    router.push({
      pathname: '/confirm-send',
      params: { contacts, ceremony, channels, voiceUrl }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Voice Message Recording</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>{isRecording ? 'Recording...' : 'Choose Option'}</Text>
        
        <TouchableOpacity 
          style={[styles.recButton, isRecording && styles.recButtonActive]} 
          onPress={isRecording ? stopRecording : startRecording}
        >
          <View style={[styles.innerCircle, isRecording && styles.innerCircleActive]} />
        </TouchableOpacity>
        
        <Text style={styles.statusText}>
          {isRecording ? 'Tap to stop' : voiceUrl ? 'Recording captured' : 'Tap to record your voice'}
        </Text>
      </View>

      {voiceUrl && !isRecording && (
        <TouchableOpacity style={styles.previewButton} onPress={playPreview} disabled={isPlaying}>
          <Text style={styles.previewButtonText}>{isPlaying ? 'Playing...' : '▶ Preview Call'}</Text>
        </TouchableOpacity>
      )}

      <TouchableOpacity style={styles.aiButton} onPress={proceed}>
        <Text style={styles.aiButtonText}>Use Text-to-Speech AI Instead</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, (!voiceUrl && !isRecording) && styles.buttonDisabled]} onPress={proceed} disabled={isRecording}>
        <Text style={styles.buttonText}>Approve & Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, marginTop: 40 },
  card: { 
    backgroundColor: '#f8f9fa', 
    borderRadius: 20, 
    padding: 30, 
    alignItems: 'center', 
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#eee'
  },
  cardTitle: { fontSize: 18, color: '#666', marginBottom: 20 },
  recButton: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    borderWidth: 3, 
    borderColor: '#ff3b30', 
    justifyContent: 'center', 
    alignItems: 'center',
    marginBottom: 15
  },
  recButtonActive: { borderColor: '#333' },
  innerCircle: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#ff3b30' },
  innerCircleActive: { borderRadius: 10, width: 40, height: 40, backgroundColor: '#333' },
  statusText: { fontSize: 16, color: '#999' },
  previewButton: { padding: 15, alignItems: 'center', marginBottom: 10 },
  previewButtonText: { color: '#0066ff', fontSize: 16, fontWeight: '600' },
  aiButton: { padding: 15, alignItems: 'center', marginBottom: 20 },
  aiButtonText: { color: '#666', fontSize: 14, textDecorationLine: 'underline' },
  button: { backgroundColor: '#0066ff', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 'auto', marginBottom: 20 },
  buttonDisabled: { backgroundColor: '#ccc' },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 18 },
});

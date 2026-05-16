import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { API_URL } from '../constants/config';

export default function ConfirmSend() {
  const params = useLocalSearchParams();
  const contacts = JSON.parse(params.contacts as string || '[]');
  const ceremony = JSON.parse(params.ceremony as string || '{}');
  const channels = JSON.parse(params.channels as string || '[]');
  const voiceUrl = params.voiceUrl;
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSend = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/ceremony-notify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contacts,
          ceremony,
          channels,
          voiceUrl: voiceUrl || null
        })
      });

      const result = await response.json();
      if (result.success) {
        Alert.alert('Success', `Notifications sent to ${contacts.length} recipients!`, [
          { text: 'OK', onPress: () => router.push('/') }
        ]);
      } else {
        throw new Error(result.message || 'Failed to send notifications');
      }
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to send notifications. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Confirmation</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recipients</Text>
        <Text style={styles.sectionText}>{contacts.length} contacts selected</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Channels</Text>
        <Text style={styles.sectionText}>{channels.map((c: string) => c.toUpperCase()).join(', ')}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Message Preview</Text>
        <View style={styles.previewBox}>
          <Text style={styles.previewText}>{ceremony.message}</Text>
          <Text style={styles.previewSubtext}>Location: {ceremony.address}</Text>
          <Text style={styles.previewSubtext}>Time: {ceremony.date} @ {ceremony.time}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Voice Call</Text>
        <Text style={styles.sectionText}>{voiceUrl ? 'Pre-recorded family voice' : 'AI Text-to-Speech'}</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.costText}>Estimated Cost: ₹{contacts.length * channels.length * 2}</Text>
        <TouchableOpacity style={styles.button} onPress={handleSend} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Send Notifications</Text>}
        </TouchableOpacity>
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 14, color: '#999', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 },
  sectionText: { fontSize: 18, color: '#333', fontWeight: '500' },
  previewBox: { backgroundColor: '#f8f9fa', padding: 15, borderRadius: 12, borderWidth: 1, borderColor: '#eee' },
  previewText: { fontSize: 16, color: '#333', marginBottom: 10, lineHeight: 22 },
  previewSubtext: { fontSize: 14, color: '#666', fontStyle: 'italic' },
  footer: { marginTop: 20, paddingVertical: 20, borderTopWidth: 1, borderTopColor: '#eee' },
  costText: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 15 },
  button: { backgroundColor: '#28a745', padding: 18, borderRadius: 12, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
});

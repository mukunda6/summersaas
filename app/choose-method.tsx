import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

const OPTIONS = [
  { id: 'sms', label: 'SMS' },
  { id: 'call', label: 'Voice Call' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'all', label: 'All' },
];

export default function ChooseMethod() {
  const { contacts, ceremony } = useLocalSearchParams();
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();

  const toggle = (id: string) => {
    if (id === 'all') {
      if (selected.includes('all')) setSelected([]);
      else setSelected(['sms', 'call', 'whatsapp', 'all']);
      return;
    }
    const newSet = new Set(selected);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelected(Array.from(newSet));
  };

  const proceed = () => {
    router.push({
      pathname: selected.includes('call') ? '/voice-message' : '/confirm-send',
      params: { 
        contacts, 
        ceremony, 
        channels: JSON.stringify(selected.filter(s => s !== 'all')) 
      }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose Notification Method</Text>
      
      <View style={styles.optionsContainer}>
        {OPTIONS.map(opt => (
          <TouchableOpacity 
            key={opt.id} 
            style={[styles.option, selected.includes(opt.id) && styles.optionSelected]} 
            onPress={() => toggle(opt.id)}
          >
            <Text style={[styles.optionText, selected.includes(opt.id) && styles.optionTextSelected]}>{opt.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={proceed}>
        <Text style={styles.buttonText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, marginTop: 40 },
  optionsContainer: { marginBottom: 30 },
  option: { 
    borderWidth: 1, 
    borderColor: '#eee', 
    borderRadius: 12, 
    padding: 18, 
    marginVertical: 8, 
    backgroundColor: '#f9f9f9' 
  },
  optionSelected: { backgroundColor: '#0066ff', borderColor: '#0066ff' },
  optionText: { fontSize: 18, color: '#333', fontWeight: '500' },
  optionTextSelected: { color: '#fff' },
  button: { backgroundColor: '#0066ff', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 'auto', marginBottom: 20 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 18 },
});

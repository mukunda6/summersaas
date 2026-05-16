import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function CeremonyInfo() {
  const { contacts } = useLocalSearchParams();
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const proceed = () => {
    router.push({
      pathname: '/choose-method',
      params: { 
        contacts,
        ceremony: JSON.stringify({ name, date, time, address, message })
      }
    });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView style={styles.container}>
        <Text style={styles.title}>Ceremony Details</Text>
        
        <Text style={styles.label}>Deceased Person Name</Text>
        <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="e.g. Ramesh Kumar" />
        
        <Text style={styles.label}>Date</Text>
        <TextInput value={date} onChangeText={setDate} style={styles.input} placeholder="e.g. 15th May 2026" />
        
        <Text style={styles.label}>Time</Text>
        <TextInput value={time} onChangeText={setTime} style={styles.input} placeholder="e.g. 4:00 PM" />
        
        <Text style={styles.label}>Location / Venue</Text>
        <TextInput value={address} onChangeText={setAddress} style={styles.input} placeholder="e.g. Amberpet Crematorium, Hyderabad" />
        
        <Text style={styles.label}>Custom Message</Text>
        <TextInput
          value={message}
          onChangeText={setMessage}
          multiline
          style={[styles.input, styles.textArea]}
          placeholder="Enter the message to be sent..."
        />
        
        <TouchableOpacity style={styles.button} onPress={proceed}>
          <Text style={styles.buttonText}>Next →</Text>
        </TouchableOpacity>
        <View style={{ height: 40 }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  label: { fontSize: 16, fontWeight: '600', marginBottom: 5, color: '#333' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, marginBottom: 20, fontSize: 16 },
  textArea: { height: 120, textAlignVertical: 'top' },
  button: { backgroundColor: '#0066ff', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 18 },
});

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import * as Contacts from 'expo-contacts';
import { useRouter } from 'expo-router';
// Note: We'll need a way to store this state. If Redux isn't set up, we might need a simpler way or set it up.
// For now, I'll assume we can use a global state or navigate with params.
// But the prompt mentioned Redux. Let's check if store exists.

export default function SelectContacts() {
  const [permission, setPermission] = useState<boolean | null>(null);
  const [allContacts, setAllContacts] = useState<Contacts.Contact[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      setPermission(status === 'granted');
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],
        });
        setAllContacts(data ?? []);
      }
    })();
  }, []);

  const toggle = (id: string) => {
    const newSet = new Set(selected);
    if (newSet.has(id)) newSet.delete(id);
    else newSet.add(id);
    setSelected(newSet);
  };

  const proceed = () => {
    const contacts = Array.from(selected).map(id => {
      const c = allContacts.find(c => c.id === id)!;
      return {
        name: `${c.firstName ?? ''} ${c.lastName ?? ''}`.trim(),
        phone: c.phoneNumbers?.[0]?.number?.replace(/\s+/g, ''),
        email: c.emails?.[0]?.email ?? '',
      };
    });
    // Navigating with params for simplicity if Redux isn't fully wired yet
    router.push({
      pathname: '/ceremony-info',
      params: { contacts: JSON.stringify(contacts) }
    });
  };

  if (permission === null) return <Text style={styles.center}>Requesting contacts permission...</Text>;
  if (!permission) return <Text style={styles.center}>Permission denied - cannot load contacts.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Contacts</Text>
      <FlatList
        data={allContacts}
        keyExtractor={c => c.id!}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Switch value={selected.has(item.id!)} onValueChange={() => toggle(item.id!)} />
            <Text style={styles.contactName}>{item.firstName} {item.lastName}</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.button} onPress={proceed}>
        <Text style={styles.buttonText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, marginTop: 40 },
  row: { flexDirection: 'row', alignItems: 'center', marginVertical: 8, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  contactName: { fontSize: 16, marginLeft: 10 },
  button: { backgroundColor: '#0066ff', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 18 },
  center: { flex: 1, textAlign: 'center', marginTop: 100 }
});

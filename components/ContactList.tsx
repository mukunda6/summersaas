import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from './themed-text';
import { IconSymbol } from './ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Contact {
  id: string;
  name: string;
  phone: string;
  selected: boolean;
  avatar?: string;
}

interface ContactListProps {
  contacts: Contact[];
  onToggle: (id: string) => void;
}

export function ContactList({ contacts, onToggle }: ContactListProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={styles.container}>
      {contacts.map((contact) => (
        <TouchableOpacity
          key={contact.id}
          style={[styles.contactItem, { borderBottomColor: theme.neutral200 }]}
          onPress={() => onToggle(contact.id)}
        >
          <View style={styles.avatar}>
            <ThemedText style={styles.avatarText}>{contact.name.charAt(0)}</ThemedText>
          </View>
          <View style={styles.info}>
            <ThemedText style={styles.name}>{contact.name}</ThemedText>
            <ThemedText style={styles.phone}>{contact.phone}</ThemedText>
          </View>
          <IconSymbol
            name={contact.selected ? 'checkmark.circle.fill' : 'circle'}
            size={24}
            color={contact.selected ? theme.primary : theme.neutral400}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'transparent',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#757575',
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
  },
  phone: {
    fontSize: 14,
    opacity: 0.6,
  },
});

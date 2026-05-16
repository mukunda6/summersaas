import React from 'react';
import { StyleSheet, View, TouchableOpacity, ViewStyle } from 'react-native';
import { ThemedText } from '../themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface CardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export function Card({ title, description, icon, onPress, style }: CardProps) {
  const colorScheme = useColorScheme() ?? 'light';
  
  return (
    <TouchableOpacity 
      activeOpacity={0.7} 
      onPress={onPress}
      style={[
        styles.card, 
        { 
          backgroundColor: Colors[colorScheme].neutral100,
          shadowColor: colorScheme === 'light' ? '#000' : '#fff'
        }, 
        style
      ]}
    >
      <View style={styles.header}>
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <ThemedText type="subtitle" style={styles.title}>{title}</ThemedText>
      </View>
      {description && (
        <ThemedText style={styles.description} numberOfLines={2}>
          {description}
        </ThemedText>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    marginRight: 12,
  },
  title: {
    fontSize: 18,
  },
  description: {
    fontSize: 14,
    opacity: 0.8,
  },
});

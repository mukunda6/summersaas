import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { ThemedText } from './themed-text';
import { IconSymbol } from './ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  timeEstimate?: string;
}

interface RitualChecklistProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

export function RitualChecklist({ tasks, onToggle }: RitualChecklistProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  return (
    <View style={styles.container}>
      {tasks.map((task) => (
        <TouchableOpacity
          key={task.id}
          style={[
            styles.taskItem,
            { backgroundColor: theme.neutral100, opacity: task.completed ? 0.6 : 1 }
          ]}
          onPress={() => onToggle(task.id)}
        >
          <View style={styles.checkboxContainer}>
            <IconSymbol
              name={task.completed ? 'checkmark.circle.fill' : 'circle'}
              size={24}
              color={task.completed ? theme.success : theme.neutral400}
            />
          </View>
          <View style={styles.taskContent}>
            <ThemedText style={[styles.taskTitle, task.completed && styles.completedText]}>
              {task.title}
            </ThemedText>
            <ThemedText style={styles.taskDescription}>{task.description}</ThemedText>
            {task.timeEstimate && (
              <View style={styles.timeBadge}>
                <IconSymbol name="clock.fill" size={12} color={theme.neutral600} />
                <ThemedText style={styles.timeText}>{task.timeEstimate}</ThemedText>
              </View>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
    marginVertical: 16,
  },
  taskItem: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    alignItems: 'flex-start',
  },
  checkboxContainer: {
    marginRight: 12,
    marginTop: 2,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  completedText: {
    textDecorationLine: 'line-through',
    opacity: 0.7,
  },
  taskDescription: {
    fontSize: 13,
    opacity: 0.6,
    marginTop: 2,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 8,
    opacity: 0.5,
  },
  timeText: {
    fontSize: 11,
  },
});

import { useIsFocused } from '@react-navigation/native';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { getTask } from '../lib/database';

export default function HomeScreen() {
  const [taskCount, setTaskCount] = useState(0);
  const [statusCounts, setStatusCounts] = useState({
    pending: 0,
    'in-progress': 0,
    done: 0,
  });
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      loadCounts();
    }
  }, [isFocused]);

  const loadCounts = () => {
    try {
      const tasks = getTask();
      if (Array.isArray(tasks)) {
        setTaskCount(tasks.filter(t => t.status !== 'done').length);
        const counts = {
          pending: tasks.filter(t => t.status === 'pending').length,
          'in-progress': tasks.filter(t => t.status === 'in-progress').length,
          done: tasks.filter(t => t.status === 'done').length,
        };
        setStatusCounts(counts);
      } else {
        setTaskCount(0);
        setStatusCounts({ pending: 0, 'in-progress': 0, done: 0 });
      }
    } catch {
      setTaskCount(0);
      setStatusCounts({ pending: 0, 'in-progress': 0, done: 0 });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Mini Task Garden</Text>
        <Text style={styles.description}>
          Organize your day with soft greens, pleasant cards, and simple task flows.
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{taskCount}</Text>
            <Text style={styles.statLabel}>TASKS</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{statusCounts.done}</Text>
            <Text style={styles.statLabel}>COMPLETED</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.button} onPress={() => router.push('/tasks')}>
          <Text style={styles.buttonText}>Open Tasks</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5fdf5',
    padding: 24,
    justifyContent: 'center',
  },
  card: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 28,
    padding: 28,
    shadowColor: '#0f172a',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 16 },
    shadowRadius: 28,
    elevation: 10,
    marginBottom: 28,
  },
  heading: {
    fontSize: 30,
    fontWeight: '800',
    color: '#14532d',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: '#475569',
    marginBottom: 26,
    maxWidth: '84%',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 14,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: '#e5f9e6',
    paddingVertical: 18,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: '#14532d',
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 12,
    letterSpacing: 0.8,
    color: '#475569',
  },
  button: {
    backgroundColor: '#16a34a',
    borderRadius: 18,
    alignItems: 'center',
    paddingVertical: 16,
    width: '100%',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  infoBlock: {
    paddingHorizontal: 4,
    alignSelf: 'center',
    maxWidth: 520,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 15,
    lineHeight: 22,
    color: '#475569',
  },
});
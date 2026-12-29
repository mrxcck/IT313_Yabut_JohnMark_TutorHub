import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StatusView } from '@/components/StatusView';
import { useSessions } from '@/hooks/useSessions';
import { AppStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AppStackParamList, 'SessionDetails'>;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions = [], isLoading, error, refetch } = useSessions();
  const session = sessions.find((item) => item.id === sessionId);

  if (isLoading) {
    return <StatusView loading />;
  }

  if (error) {
    return (
      <StatusView
        error={error instanceof Error ? error.message : 'Failed to load session'}
        onRetry={() => refetch()}
      />
    );
  }

  if (!session) {
    return <StatusView emptyMessage="Session not found" />;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={[styles.banner, { backgroundColor: session.color }]}>
        <Text style={styles.category}>{session.category}</Text>
        <Text style={styles.subject}>{session.subject}</Text>
        <Text style={styles.tutor}>{session.tutor}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Schedule</Text>
        <Text style={styles.value}>
          {session.day} • {session.start_time} – {session.end_time}
        </Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{session.room}</Text>

        <Text style={styles.label}>Available Seats</Text>
        <Text style={styles.value}>{session.seats} seats</Text>

        <Text style={styles.label}>About this session</Text>
        <Text style={styles.description}>{session.description}</Text>
      </View>

      <Pressable
        onPress={() => navigation.navigate('BookSession', { sessionId: session.id })}
        style={({ pressed }) => [styles.bookButton, pressed && styles.pressed]}
      >
        <Text style={styles.bookButtonText}>Book Session</Text>
      </Pressable>
    </ScrollView>
  );
}

export default SessionDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
  },
  banner: {
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    opacity: 0.9,
    textTransform: 'uppercase',
  },
  subject: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 4,
  },
  tutor: {
    fontSize: 15,
    color: '#FFFFFF',
    marginTop: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 12,
  },
  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#0F172A',
    marginTop: 2,
  },
  description: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    marginTop: 4,
  },
  bookButton: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

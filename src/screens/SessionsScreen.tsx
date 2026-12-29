import React, { useCallback } from 'react';
import { Alert, FlatList, ListRenderItem, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SessionCard } from '@/components/SessionCard';
import { TutorSession } from '@/types/tutoring';

const STARTER_SESSIONS: TutorSession[] = [
  {
    id: 1,
    subject: 'Data Structures',
    tutor: 'Ana Cruz, BSIT 4',
    category: 'Programming',
    description: 'Linked lists, stacks, queues, and trees, with worked exercises.',
    day: 'Mon',
    start_time: '15:00',
    end_time: '16:30',
    room: 'ICT Building, Lab 2',
    lat: 8.587,
    lng: 124.776,
    seats: 5,
    color: '#2563EB',
  },
  {
    id: 2,
    subject: 'Calculus 1',
    tutor: 'Miguel Santos, BSCE 3',
    category: 'Math',
    description: 'Limits, derivatives, and practice for the long exam.',
    day: 'Mon',
    start_time: '15:30',
    end_time: '17:00',
    room: 'Science Hall, Room 201',
    lat: 8.5872,
    lng: 124.7762,
    seats: 8,
    color: '#7C3AED',
  },
  {
    id: 3,
    subject: 'Web Development',
    tutor: 'Lea Ramos, BSIT 3',
    category: 'Programming',
    description: 'HTML, CSS, and JavaScript basics for your first website.',
    day: 'Tue',
    start_time: '13:00',
    end_time: '14:30',
    room: 'ICT Building, Lab 1',
    lat: 8.587,
    lng: 124.776,
    seats: 6,
    color: '#0891B2',
  },
];

export function SessionsScreen() {
  const handleSelectSession = useCallback((sessionId: number) => {
    Alert.alert('Session Selected', 'Opening session #' + sessionId);
  }, []);

  const renderItem: ListRenderItem<TutorSession> = useCallback(
    ({ item }) => <SessionCard session={item} onPress={handleSelectSession} />,
    [handleSelectSession]
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={STARTER_SESSIONS}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>TutorHub Sessions</Text>
            <Text style={styles.subtitle}>
              {STARTER_SESSIONS.length} available sessions
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

export default SessionsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  listContent: {
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
});

import React, { useCallback, useMemo } from 'react';
import {
  FlatList,
  ListRenderItem,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FilterChip } from '@/components/FilterChip';
import { SessionCard } from '@/components/SessionCard';
import { AppStackParamList, AppTabsParamList } from '@/navigation/types';
import { useFilterStore } from '@/store/useFilterStore';
import { TutorSession } from '@/types/tutoring';
import { CategoryFilter, filterSessions } from '@/utils/filterSessions';

type SessionsNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<AppTabsParamList, 'SessionsTab'>,
  NativeStackNavigationProp<AppStackParamList>
>;


const CATEGORIES: CategoryFilter[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

export const STARTER_SESSIONS: TutorSession[] = [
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
  {
    id: 4,
    subject: 'General Physics',
    tutor: 'Carlo Reyes, BSEE 4',
    category: 'Science',
    description: 'Kinematics and forces, one problem set at a time.',
    day: 'Wed',
    start_time: '10:00',
    end_time: '11:30',
    room: 'Science Hall, Room 105',
    lat: 8.5872,
    lng: 124.7762,
    seats: 4,
    color: '#16A34A',
  },
  {
    id: 5,
    subject: 'Technical Writing',
    tutor: 'Bea Lim, BSEd 4',
    category: 'Languages',
    description: 'Reports, citations, and clear sentences for capstone papers.',
    day: 'Thu',
    start_time: '16:00',
    end_time: '17:00',
    room: 'Library, Study Hall B',
    lat: 8.5868,
    lng: 124.7758,
    seats: 10,
    color: '#EA580C',
  },
  {
    id: 6,
    subject: 'Accounting Basics',
    tutor: 'Paolo Tan, BSBA 3',
    category: 'Business',
    description: 'Debits, credits, and the accounting cycle with sample entries.',
    day: 'Fri',
    start_time: '09:00',
    end_time: '10:30',
    room: 'Business Hall, Room 3',
    lat: 8.5865,
    lng: 124.7765,
    seats: 6,
    color: '#CA8A04',
  },
];

export function SessionsScreen() {
  const navigation = useNavigation<SessionsNavProp>();
  const searchText = useFilterStore((state) => state.searchText);
  const selectedCategory = useFilterStore((state) => state.selectedCategory);
  const setSearchText = useFilterStore((state) => state.setSearchText);
  const setSelectedCategory = useFilterStore((state) => state.setSelectedCategory);

  const filteredSessions = useMemo(
    () => filterSessions(STARTER_SESSIONS, searchText, selectedCategory),
    [searchText, selectedCategory]
  );

  const handleSelectSession = useCallback(
    (sessionId: number) => {
      navigation.navigate('SessionDetails', { sessionId });
    },
    [navigation]
  );

  const renderItem: ListRenderItem<TutorSession> = useCallback(
    ({ item }) => <SessionCard session={item} onPress={handleSelectSession} />,
    [handleSelectSession]
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.topSection}>
        <Text style={styles.title}>TutorHub Sessions</Text>
        <Text style={styles.subtitle}>
          {filteredSessions.length} available sessions
        </Text>

        <TextInput
          value={searchText}
          onChangeText={setSearchText}
          placeholder="Search subject, tutor, or room..."
          placeholderTextColor="#94A3B8"
          style={styles.searchInput}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          {CATEGORIES.map((category) => (
            <FilterChip
              key={category}
              label={category}
              selected={selectedCategory === category}
              onPress={() => setSelectedCategory(category)}
            />
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No sessions found</Text>
            <Text style={styles.emptyText}>
              Try clearing your search text or choosing All categories.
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
  topSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: '#F8FAFC',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
    marginBottom: 12,
  },
  chipsRow: {
    paddingBottom: 4,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
  },
  emptyBox: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  emptyText: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
});

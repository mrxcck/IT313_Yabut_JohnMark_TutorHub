import React, { useCallback, useMemo } from "react";
import { FlatList, ListRenderItem, RefreshControl, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CompositeNavigationProp, useNavigation } from "@react-navigation/native";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { FilterChip } from "@/components/FilterChip";
import { SessionCard } from "@/components/SessionCard";
import { StatusView } from "@/components/StatusView";
import { useBookings } from "@/hooks/useBookings";
import { useSessions } from "@/hooks/useSessions";
import { AppStackParamList, AppTabsParamList } from "@/navigation/types";
import { useFilterStore } from "@/store/useFilterStore";
import { TutorSession } from "@/types/tutoring";
import { CategoryFilter, filterSessions } from "@/utils/filterSessions";
import { hasConflict } from "@/utils/hasConflict";

type SessionsNavProp = CompositeNavigationProp<BottomTabNavigationProp<AppTabsParamList, "SessionsTab">, NativeStackNavigationProp<AppStackParamList>>;

const CATEGORIES: CategoryFilter[] = ["All", "Programming", "Math", "Science", "Languages", "Business"];

export function SessionsScreen() {
  const navigation = useNavigation<SessionsNavProp>();
  const { data: sessions = [], isLoading, isRefetching, error, refetch } = useSessions();
  const { data: bookings = [] } = useBookings();

  const searchText = useFilterStore(function(s) { return s.searchText; });
  const selectedCategory = useFilterStore(function(s) { return s.selectedCategory; });
  const setSearchText = useFilterStore(function(s) { return s.setSearchText; });
  const setSelectedCategory = useFilterStore(function(s) { return s.setSelectedCategory; });

  const bookedIds = useMemo(function() {
    return new Set(bookings.map(function(b) { return b.session_id; }));
  }, [bookings]);

  const bookedSessions = useMemo(function() {
    return sessions.filter(function(s) { return bookedIds.has(s.id); });
  }, [sessions, bookedIds]);

  const filteredSessions = useMemo(
    function() { return filterSessions(sessions, searchText, selectedCategory); },
    [sessions, searchText, selectedCategory]
  );

  const handleSelectSession = useCallback(
    function(sessionId: number) { navigation.navigate("SessionDetails", { sessionId }); },
    [navigation]
  );

  const renderItem: ListRenderItem<TutorSession> = useCallback(
    function({ item }) {
      const isBooked = bookedIds.has(item.id);
      const conflict = !isBooked && hasConflict(item, bookedSessions);
      return <SessionCard session={item} onPress={handleSelectSession} isBooked={isBooked} hasConflict={conflict} />;
    },
    [bookedIds, bookedSessions, handleSelectSession]
  );

  if (isLoading) return <StatusView loading />;
  if (error) return <StatusView error={error instanceof Error ? error.message : "Failed to load sessions"} onRetry={function() { refetch(); }} />;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.topSection}>
        <Text style={styles.title}>TutorHub Sessions</Text>
        <Text style={styles.subtitle}>{filteredSessions.length} available sessions</Text>
        <TextInput value={searchText} onChangeText={setSearchText} placeholder="Search subject, tutor, or room..." placeholderTextColor="#94A3B8" style={styles.searchInput} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipsRow}>
          {CATEGORIES.map(function(category) {
            return <FilterChip key={category} label={category} selected={selectedCategory === category} onPress={function() { setSelectedCategory(category); }} />;
          })}
        </ScrollView>
      </View>
      <FlatList
        data={filteredSessions}
        keyExtractor={function(item) { return String(item.id); }}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={function() { refetch(); }} tintColor="#1E3A8A" />}
        ListEmptyComponent={<View style={styles.emptyBox}><Text style={styles.emptyTitle}>No sessions found</Text><Text style={styles.emptyText}>Try clearing your search text or choosing All categories.</Text></View>}
      />
    </SafeAreaView>
  );
}

export default SessionsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  topSection: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8, backgroundColor: "#F8FAFC" },
  title: { fontSize: 24, fontWeight: "700", color: "#0F172A" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 2, marginBottom: 12 },
  searchInput: { backgroundColor: "#FFFFFF", borderWidth: 1, borderColor: "#CBD5E1", borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14, color: "#0F172A", marginBottom: 12 },
  chipsRow: { paddingBottom: 4 },
  listContent: { padding: 16, paddingTop: 8 },
  emptyBox: { alignItems: "center", justifyContent: "center", paddingVertical: 48, paddingHorizontal: 24 },
  emptyTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A", marginBottom: 6 },
  emptyText: { fontSize: 14, color: "#64748B", textAlign: "center" },
});

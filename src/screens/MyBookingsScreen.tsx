import React, { useMemo } from "react";
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { StatusView } from "@/components/StatusView";
import { useBookings } from "@/hooks/useBookings";
import { useBookSession } from "@/hooks/useBookSession";
import { useSessions } from "@/hooks/useSessions";
import { AppStackParamList } from "@/navigation/types";

type NavProp = NativeStackNavigationProp<AppStackParamList>;

export function MyBookingsScreen() {
  const navigation = useNavigation<NavProp>();
  const { data: bookings = [], isLoading, error, refetch } = useBookings();
  const { data: sessions = [] } = useSessions();
  const { cancelMutation } = useBookSession();

  const enriched = useMemo(function() {
    return bookings.map(function(b) {
      return { booking: b, session: sessions.find(function(s) { return s.id === b.session_id; }) };
    });
  }, [bookings, sessions]);

  function confirmCancel(bookingId: number, subject: string) {
    Alert.alert("Cancel Booking", "Remove your booking for " + subject + "?", [
      { text: "Keep", style: "cancel" },
      {
        text: "Cancel Booking",
        style: "destructive",
        onPress: function() {
          cancelMutation.mutate(bookingId);
        },
      },
    ]);
  }

  if (isLoading) return <StatusView loading />;
  if (error) return <StatusView error={error instanceof Error ? error.message : "Failed to load bookings"} onRetry={function() { refetch(); }} />;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>{bookings.length} reserved sessions</Text>
      </View>

      <FlatList
        data={enriched}
        keyExtractor={function(item) { return String(item.booking.id); }}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No bookings yet</Text>
            <Text style={styles.emptyText}>Select a session from the Sessions tab to reserve your spot.</Text>
          </View>
        }
        renderItem={function({ item }) {
          const subject = item.session ? item.session.subject : "Session #" + item.booking.session_id;
          const schedule = item.session ? item.session.day + " • " + item.session.start_time + "–" + item.session.end_time : "";
          return (
            <Pressable
              onPress={function() { navigation.navigate("SessionDetails", { sessionId: item.booking.session_id }); }}
              style={styles.card}
            >
              <View style={styles.row}>
                <Text style={styles.subject}>{subject}</Text>
                {item.booking.checked_in ? (
                  <View style={styles.checkedBadge}><Text style={styles.checkedText}>Checked in</Text></View>
                ) : null}
              </View>
              {schedule ? <Text style={styles.meta}>{schedule}</Text> : null}
              <Text style={styles.topic}>Student ID: {item.booking.student_id} • Topic: {item.booking.topic}</Text>
              <Pressable
                onPress={function() { confirmCancel(item.booking.id, subject); }}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelText}>Cancel Booking</Text>
              </Pressable>
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}

export default MyBookingsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  title: { fontSize: 24, fontWeight: "700", color: "#0F172A" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 2 },
  list: { padding: 16, flexGrow: 1 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: "#E2E8F0" },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  subject: { fontSize: 16, fontWeight: "700", color: "#0F172A" },
  checkedBadge: { backgroundColor: "#DCFCE7", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  checkedText: { fontSize: 11, fontWeight: "700", color: "#166534" },
  meta: { fontSize: 13, color: "#475569", marginTop: 4 },
  topic: { fontSize: 13, color: "#334155", marginTop: 6 },
  cancelBtn: { marginTop: 10, alignSelf: "flex-start", paddingVertical: 6, paddingHorizontal: 10, borderRadius: 6, backgroundColor: "#FEE2E2" },
  cancelText: { fontSize: 12, fontWeight: "700", color: "#B91C1C" },
  emptyBox: { flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 60 },
  emptyTitle: { fontSize: 16, fontWeight: "700", color: "#0F172A", marginBottom: 6 },
  emptyText: { fontSize: 14, color: "#64748B", textAlign: "center" },
});

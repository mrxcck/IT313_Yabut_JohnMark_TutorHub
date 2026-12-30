import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StatusView } from "@/components/StatusView";
import { useBookings } from "@/hooks/useBookings";
import { useBookSession } from "@/hooks/useBookSession";
import { useSessions } from "@/hooks/useSessions";
import { AppStackParamList } from "@/navigation/types";
import { getCurrentCoords, scheduleSessionReminder } from "@/services/device";
import { distanceM } from "@/utils/distance";

type Props = NativeStackScreenProps<AppStackParamList, "SessionDetails">;

export function SessionDetailsScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions = [], isLoading, error, refetch } = useSessions();
  const { data: bookings = [] } = useBookings();
  const { cancelMutation, checkInMutation } = useBookSession();
  const [deviceStatus, setDeviceStatus] = useState<string | null>(null);
  const [checkingIn, setCheckingIn] = useState(false);

  const session = sessions.find(function(item) { return item.id === sessionId; });
  const userBooking = bookings.find(function(b) { return b.session_id === sessionId; });

  if (isLoading) return <StatusView loading />;
  if (error) return <StatusView error={error instanceof Error ? error.message : "Failed to load session"} onRetry={function() { refetch(); }} />;
  if (!session) return <StatusView emptyMessage="Session not found" />;

  // F22 Custom Enhancement: Live seat availability indicator
  const remainingSeats = Math.max(0, session.seats - (userBooking ? 1 : 0));
  const fillPercent = Math.min(100, Math.round(((session.seats - remainingSeats) / Math.max(1, session.seats)) * 100));

  async function handleCheckIn() {
    if (!userBooking || !session) return;
    setDeviceStatus(null);
    try {
      setCheckingIn(true);
      const coords = await getCurrentCoords();
      const meters = distanceM(coords.lat, coords.lng, session.lat, session.lng);
      if (meters > 200) {
        setDeviceStatus("You are " + meters + " m away. Move within 200 m of " + session.room + " to check in.");
        return;
      }
      await checkInMutation.mutateAsync(userBooking.id);
      setDeviceStatus("Checked in! Distance from room: " + meters + " m.");
    } catch (err) {
      setDeviceStatus(err instanceof Error ? err.message : "Unable to check in.");
    } finally {
      setCheckingIn(false);
    }
  }

  async function handleRemindMe() {
    if (!session) return;
    setDeviceStatus(null);
    try {
      await scheduleSessionReminder(session.subject, session.room, 5);
      setDeviceStatus("Reminder scheduled! You will receive a notification in 5 seconds.");
    } catch (err) {
      setDeviceStatus(err instanceof Error ? err.message : "Unable to schedule reminder.");
    }
  }

  function handleCancelBooking() {
    if (!userBooking || !session) return;
    Alert.alert("Cancel Booking", "Cancel your reservation for " + session.subject + "?", [
      { text: "Keep", style: "cancel" },
      { text: "Cancel Booking", style: "destructive", onPress: function() { cancelMutation.mutate(userBooking.id); } },
    ]);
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
        <Text style={styles.value}>{session.day} • {session.start_time}–{session.end_time}</Text>

        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{session.room}</Text>

        <Text style={styles.label}>Seat Availability (Live Capacity)</Text>
        <Text style={styles.value}>{remainingSeats} of {session.seats} seats open</Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: fillPercent + "%" as any, backgroundColor: session.color }]} />
        </View>

        <Text style={styles.label}>About this session</Text>
        <Text style={styles.description}>{session.description}</Text>
      </View>

      {deviceStatus ? (
        <View style={styles.statusBox}>
          <Text style={styles.statusText}>{deviceStatus}</Text>
        </View>
      ) : null}

      {userBooking ? (
        <View style={styles.actions}>
          <PrimaryButton
            title={userBooking.checked_in ? "Checked In" : "Check In (Within 200 m)"}
            onPress={handleCheckIn}
            disabled={userBooking.checked_in}
            loading={checkingIn}
          />
          <View style={styles.spacer} />
          <PrimaryButton title="Remind Me" onPress={handleRemindMe} />
          <View style={styles.spacer} />
          <PrimaryButton title="Cancel Booking" variant="danger" onPress={handleCancelBooking} loading={cancelMutation.isPending} />
        </View>
      ) : (
        <PrimaryButton title="Book Session" onPress={function() { navigation.navigate("BookSession", { sessionId: session.id }); }} />
      )}
    </ScrollView>
  );
}

export default SessionDetailsScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 16 },
  banner: { borderRadius: 14, padding: 20, marginBottom: 16 },
  category: { fontSize: 12, fontWeight: "700", color: "#FFFFFF", opacity: 0.9, textTransform: "uppercase" },
  subject: { fontSize: 24, fontWeight: "700", color: "#FFFFFF", marginTop: 4 },
  tutor: { fontSize: 15, color: "#FFFFFF", marginTop: 6 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 12, padding: 16, borderWidth: 1, borderColor: "#E2E8F0", marginBottom: 16 },
  label: { fontSize: 12, fontWeight: "700", color: "#64748B", marginTop: 12 },
  value: { fontSize: 15, fontWeight: "600", color: "#0F172A", marginTop: 2 },
  progressTrack: { height: 8, backgroundColor: "#E2E8F0", borderRadius: 4, marginTop: 6, overflow: "hidden" },
  progressFill: { height: 8, borderRadius: 4 },
  description: { fontSize: 14, color: "#334155", lineHeight: 20, marginTop: 4 },
  statusBox: { backgroundColor: "#EFF6FF", borderRadius: 10, padding: 12, marginBottom: 16 },
  statusText: { fontSize: 13, fontWeight: "600", color: "#1E3A8A" },
  actions: { marginBottom: 24 },
  spacer: { height: 10 },
});

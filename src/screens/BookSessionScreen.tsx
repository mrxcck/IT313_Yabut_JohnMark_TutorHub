import React, { useMemo, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";
import { StatusView } from "@/components/StatusView";
import { useBookings } from "@/hooks/useBookings";
import { useBookSession } from "@/hooks/useBookSession";
import { useSessions } from "@/hooks/useSessions";
import { AppStackParamList } from "@/navigation/types";
import { hasConflict } from "@/utils/hasConflict";

type Props = NativeStackScreenProps<AppStackParamList, "BookSession">;

export function BookSessionScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;
  const { data: sessions = [], isLoading } = useSessions();
  const { data: bookings = [] } = useBookings();
  const { bookMutation } = useBookSession();

  const [studentId, setStudentId] = useState("");
  const [topic, setTopic] = useState("");
  const [studentIdError, setStudentIdError] = useState<string | undefined>();
  const [topicError, setTopicError] = useState<string | undefined>();
  const [formError, setFormError] = useState<string | null>(null);

  const session = sessions.find(function(s) { return s.id === sessionId; });

  const bookedSessions = useMemo(function() {
    const ids = new Set(bookings.map(function(b) { return b.session_id; }));
    return sessions.filter(function(s) { return ids.has(s.id); });
  }, [bookings, sessions]);

  const conflictDetected = useMemo(function() {
    if (!session) return false;
    return hasConflict(session, bookedSessions);
  }, [session, bookedSessions]);

  const alreadyBooked = bookings.some(function(b) { return b.session_id === sessionId; });

  if (isLoading) return <StatusView loading />;
  if (!session) return <StatusView emptyMessage="Session not found" />;

  function validate() {
    let ok = true;
    setStudentIdError(undefined);
    setTopicError(undefined);
    setFormError(null);

    if (!/^\d{10}$/.test(studentId.trim())) {
      setStudentIdError("Student ID must be exactly 10 digits (e.g. 2023300123).");
      ok = false;
    }
    if (topic.trim().length < 5) {
      setTopicError("Topic must be at least 5 characters.");
      ok = false;
    }
    return ok;
  }

  async function submitBooking() {
    if (!validate()) return;
    try {
      await bookMutation.mutateAsync({ sessionId, studentId, topic });
      Alert.alert("Booked!", "Your tutoring session has been reserved.");
      navigation.goBack();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : "Unable to complete booking.");
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{session.subject}</Text>
      <Text style={styles.meta}>{session.tutor} • {session.day} {session.start_time}–{session.end_time}</Text>

      {conflictDetected ? (
        <View style={styles.warningBox}>
          <Text style={styles.warningTitle}>Schedule Conflict</Text>
          <Text style={styles.warningText}>This session overlaps with one of your existing bookings on {session.day}.</Text>
        </View>
      ) : null}

      {formError ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{formError}</Text>
        </View>
      ) : null}

      <FormField
        label="Student ID (10 digits)"
        value={studentId}
        onChangeText={setStudentId}
        placeholder="2023300123"
        keyboardType="number-pad"
        maxLength={10}
        error={studentIdError}
      />

      <FormField
        label="What do you want help with?"
        value={topic}
        onChangeText={setTopic}
        placeholder="e.g. Binary search trees traversal"
        multiline
        error={topicError}
      />

      <PrimaryButton
        title={alreadyBooked ? "Already Booked" : conflictDetected ? "Book anyway" : "Confirm Booking"}
        onPress={submitBooking}
        disabled={alreadyBooked}
        loading={bookMutation.isPending}
      />
    </ScrollView>
  );
}

export default BookSessionScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  content: { padding: 20 },
  title: { fontSize: 22, fontWeight: "700", color: "#0F172A" },
  meta: { fontSize: 13, color: "#64748B", marginTop: 4, marginBottom: 16 },
  warningBox: { backgroundColor: "#FEF3C7", borderRadius: 10, padding: 12, marginBottom: 16 },
  warningTitle: { fontSize: 14, fontWeight: "700", color: "#92400E" },
  warningText: { fontSize: 13, color: "#92400E", marginTop: 2 },
  errorBox: { backgroundColor: "#FEE2E2", borderRadius: 10, padding: 12, marginBottom: 16 },
  errorText: { fontSize: 13, fontWeight: "600", color: "#B91C1C" },
});

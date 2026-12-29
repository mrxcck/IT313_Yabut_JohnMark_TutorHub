import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { TutorSession } from '@/types/tutoring';

interface SessionCardProps {
  session: TutorSession;
  onPress: (sessionId: number) => void;
  isBooked?: boolean;
  hasConflict?: boolean;
}

function SessionCardComponent({
  session,
  onPress,
  isBooked = false,
  hasConflict = false,
}: SessionCardProps) {
  const initial = session.subject.charAt(0).toUpperCase();

  return (
    <Pressable
      onPress={() => onPress(session.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={[styles.avatar, { backgroundColor: session.color }]}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={styles.subject} numberOfLines={1}>
            {session.subject}
          </Text>
          <View style={styles.categoryPill}>
            <Text style={styles.categoryText}>{session.category}</Text>
          </View>
        </View>

        <Text style={styles.meta}>
          {session.tutor} • {session.day} {session.start_time}–{session.end_time}
        </Text>

        <Text style={styles.description} numberOfLines={2}>
          {session.description}
        </Text>

        {(isBooked || hasConflict) && (
          <View style={styles.badgeRow}>
            {isBooked && (
              <View style={styles.bookedBadge}>
                <Text style={styles.bookedText}>Booked</Text>
              </View>
            )}
            {hasConflict && (
              <View style={styles.conflictBadge}>
                <Text style={styles.conflictText}>Conflict</Text>
              </View>
            )}
          </View>
        )}
      </View>
    </Pressable>
  );
}

export const SessionCard = React.memo(SessionCardComponent);
export default SessionCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    ...Platform.select({
      ios: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
      default: {
        shadowColor: '#0F172A',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
      },
    }),
  },
  pressed: {
    opacity: 0.85,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  subject: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
  },
  categoryPill: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1D4ED8',
  },
  meta: {
    fontSize: 12,
    color: '#475569',
    marginTop: 4,
  },
  description: {
    fontSize: 13,
    color: '#334155',
    marginTop: 6,
    lineHeight: 18,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  bookedBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  bookedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#166534',
  },
  conflictBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  conflictText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#92400E',
  },
});
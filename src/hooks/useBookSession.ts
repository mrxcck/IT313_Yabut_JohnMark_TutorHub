import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import {
  cancelBooking,
  createBooking,
  markBookingCheckedIn,
} from '@/services/bookingsApi';

export function useBookSession() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const userId = user?.id ?? '';

  const invalidateBookings = function () {
    return queryClient.invalidateQueries({ queryKey: ['bookings', userId] });
  };

  const bookMutation = useMutation({
    mutationFn: function (params: { sessionId: number; studentId: string; topic: string }) {
      return createBooking({
        user_id: userId,
        session_id: params.sessionId,
        student_id: params.studentId,
        topic: params.topic,
      });
    },
    onSuccess: invalidateBookings,
  });

  const cancelMutation = useMutation({
    mutationFn: function (bookingId: number) {
      return cancelBooking(bookingId);
    },
    onSuccess: invalidateBookings,
  });

  const checkInMutation = useMutation({
    mutationFn: function (bookingId: number) {
      return markBookingCheckedIn(bookingId);
    },
    onSuccess: invalidateBookings,
  });

  return {
    bookMutation,
    cancelMutation,
    checkInMutation,
  };
}

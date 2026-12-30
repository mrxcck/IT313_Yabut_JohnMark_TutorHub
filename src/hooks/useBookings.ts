import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/context/AuthContext';
import { fetchUserBookings } from '@/services/bookingsApi';

export function useBookings() {
  const { user } = useAuth();
  const userId = user?.id ?? '';

  return useQuery({
    queryKey: ['bookings', userId],
    queryFn: function () {
      return fetchUserBookings(userId);
    },
    enabled: Boolean(userId),
  });
}

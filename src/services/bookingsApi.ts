import { supabase } from "@/services/supabase";
import { Booking } from "@/types/tutoring";
export interface CreateBookingInput { user_id: string; session_id: number; student_id: string; topic: string; }
export async function fetchUserBookings(userId: string) {
  const { data, error } = await supabase.from("bookings").select("*").eq("user_id", userId).order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []) as Booking[];
}
export async function createBooking(input: CreateBookingInput) {
  const { data, error } = await supabase.from("bookings").insert({ user_id: input.user_id, session_id: input.session_id, student_id: input.student_id.trim(), topic: input.topic.trim() }).select().single();
  if (error) { if (error.code === "23505") throw new Error("You have already booked this session."); throw new Error(error.message); }
  return data as Booking;
}
export async function cancelBooking(bookingId: number) {
  const { error } = await supabase.from("bookings").delete().eq("id", bookingId);
  if (error) throw new Error(error.message);
}
export async function markBookingCheckedIn(bookingId: number) {
  const { data, error } = await supabase.from("bookings").update({ checked_in: true }).eq("id", bookingId).select().single();
  if (error) throw new Error(error.message);
  return data as Booking;
}

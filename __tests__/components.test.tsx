import React from "react";
import { fireEvent, render } from "@testing-library/react-native";
import { SessionCard } from "@/components/SessionCard";
import { SessionsScreen } from "@/screens/SessionsScreen";
import { TutorSession } from "@/types/tutoring";
import * as useSessionsModule from "@/hooks/useSessions";
import * as useBookingsModule from "@/hooks/useBookings";

jest.mock("@react-navigation/native", function() {
  return { useNavigation: function() { return { navigate: jest.fn() }; } };
});

const SAMPLE_SESSION: TutorSession = {
  id: 1,
  subject: "Data Structures",
  tutor: "Ana Cruz, BSIT 4",
  category: "Programming",
  description: "Linked lists and trees.",
  day: "Mon",
  start_time: "15:00",
  end_time: "16:30",
  room: "ICT Lab 2",
  lat: 8.587,
  lng: 124.776,
  seats: 5,
  color: "#2563EB",
};

describe("SessionCard component", function() {
  test("renders subject, tutor, and fires onPress with session id", function() {
    const onPress = jest.fn();
    const { getByText } = render(<SessionCard session={SAMPLE_SESSION} onPress={onPress} />);
    expect(getByText("Data Structures")).toBeTruthy();
    fireEvent.press(getByText("Data Structures"));
    expect(onPress).toHaveBeenCalledWith(1);
  });
  test("displays Booked and Conflict labels when active", function() {
    const { getByText } = render(<SessionCard session={SAMPLE_SESSION} onPress={jest.fn()} isBooked hasConflict />);
    expect(getByText("Booked")).toBeTruthy();
    expect(getByText("Conflict")).toBeTruthy();
  });
});

describe("SessionsScreen", function() {
  beforeEach(function() {
    jest.spyOn(useBookingsModule, "useBookings").mockReturnValue({ data: [] } as any);
  });
  test("renders fetched sessions and handles error state", function() {
    jest.spyOn(useSessionsModule, "useSessions").mockReturnValue({
      data: [SAMPLE_SESSION],
      isLoading: false,
      isRefetching: false,
      error: null,
      refetch: jest.fn(),
    } as any);
    const { getByText, rerender } = render(<SessionsScreen />);
    expect(getByText("Data Structures")).toBeTruthy();

    jest.spyOn(useSessionsModule, "useSessions").mockReturnValue({
      data: [],
      isLoading: false,
      isRefetching: false,
      error: new Error("Network offline"),
      refetch: jest.fn(),
    } as any);
    rerender(<SessionsScreen />);
    expect(getByText("Network offline")).toBeTruthy();
    expect(getByText("Retry")).toBeTruthy();
  });
});

import React from "react";
import { fireEvent, render } from "@testing-library/react-native";
import { SessionCard } from "@/components/SessionCard";
import { SessionsScreen } from "@/screens/SessionsScreen";
import { TutorSession } from "@/types/tutoring";
import * as useSessionsModule from "@/hooks/useSessions";
import * as useBookingsModule from "@/hooks/useBookings";
jest.mock("@react-navigation/native", function() { return { useNavigation: function() { return { navigate: jest.fn() }; } }; });
const SAMPLE: TutorSession = { id: 1, subject: "Data Structures", tutor: "Ana Cruz", category: "Programming", description: "Trees", day: "Mon", start_time: "15:00", end_time: "16:30", room: "Lab 2", lat: 8.587, lng: 124.776, seats: 5, color: "#2563EB" };
describe("SessionCard", function() {
  test("renders subject and calls onPress", async function() { const fn = jest.fn(); const { getByText } = await render(React.createElement(SessionCard, { session: SAMPLE, onPress: fn })); fireEvent.press(getByText("Data Structures")); expect(fn).toHaveBeenCalledWith(1); });
  test("shows Booked and Conflict badges", async function() { const { getByText } = await render(React.createElement(SessionCard, { session: SAMPLE, onPress: jest.fn(), isBooked: true, hasConflict: true })); expect(getByText("Booked")).toBeTruthy(); expect(getByText("Conflict")).toBeTruthy(); });
});
describe("SessionsScreen", function() {
  beforeEach(function() { jest.spyOn(useBookingsModule, "useBookings").mockReturnValue({ data: [] } as any); });
  test("renders data and error state", async function() {
    jest.spyOn(useSessionsModule, "useSessions").mockReturnValue({ data: [SAMPLE], isLoading: false, isRefetching: false, error: null, refetch: jest.fn() } as any);
    const { getByText, rerender } = await render(React.createElement(SessionsScreen));
    expect(getByText("Data Structures")).toBeTruthy();
    jest.spyOn(useSessionsModule, "useSessions").mockReturnValue({ data: [], isLoading: false, isRefetching: false, error: new Error("Offline"), refetch: jest.fn() } as any);
    await rerender(React.createElement(SessionsScreen));
    expect(getByText("Offline")).toBeTruthy();
  });
});
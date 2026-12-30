import { distanceM } from "@/utils/distance";
import { filterSessions } from "@/utils/filterSessions";
import { hasConflict } from "@/utils/hasConflict";
import { TutorSession } from "@/types/tutoring";
const MOCK_SESSIONS: TutorSession[] = [
  { id: 1, subject: "Data Structures", tutor: "Ana Cruz", category: "Programming", description: "Trees", day: "Mon", start_time: "15:00", end_time: "16:30", room: "Lab 2", lat: 8.587, lng: 124.776, seats: 5, color: "#2563EB" },
  { id: 2, subject: "Calculus 1", tutor: "Miguel Santos", category: "Math", description: "Limits", day: "Mon", start_time: "15:30", end_time: "17:00", room: "Room 201", lat: 8.5872, lng: 124.7762, seats: 8, color: "#7C3AED" },
  { id: 3, subject: "Web Development", tutor: "Lea Ramos", category: "Programming", description: "HTML", day: "Mon", start_time: "16:30", end_time: "18:00", room: "Lab 1", lat: 8.587, lng: 124.776, seats: 6, color: "#0891B2" },
  { id: 4, subject: "General Physics", tutor: "Carlo Reyes", category: "Science", description: "Forces", day: "Wed", start_time: "15:00", end_time: "16:30", room: "Room 105", lat: 8.5872, lng: 124.7762, seats: 4, color: "#16A34A" },
];
describe("filterSessions", function() {
  test("returns all when query is empty and category is All", function() { expect(filterSessions(MOCK_SESSIONS, "", "All")).toHaveLength(4); });
  test("filters by category and search text", function() { expect(filterSessions(MOCK_SESSIONS, "ana", "Programming")).toHaveLength(1); });
  test("returns empty array when no session matches", function() { expect(filterSessions(MOCK_SESSIONS, "zzzz", "All")).toHaveLength(0); });
});
describe("hasConflict", function() {
  test("detects same-day overlapping sessions", function() { expect(hasConflict(MOCK_SESSIONS[1], [MOCK_SESSIONS[0]])).toBe(true); });
  test("allows touching boundary times", function() { expect(hasConflict(MOCK_SESSIONS[2], [MOCK_SESSIONS[0]])).toBe(false); });
  test("allows different days", function() { expect(hasConflict(MOCK_SESSIONS[3], [MOCK_SESSIONS[0]])).toBe(false); });
  test("returns false for empty booked list or same session id", function() { expect(hasConflict(MOCK_SESSIONS[0], [])).toBe(false); expect(hasConflict(MOCK_SESSIONS[0], [MOCK_SESSIONS[0]])).toBe(false); });
});
describe("distanceM", function() {
  test("computes 0m for identical coordinates", function() { expect(distanceM(8.587, 124.776, 8.587, 124.776)).toBe(0); });
  test("computes ~100m for 0.0009 degree latitude shift", function() { const d = distanceM(8.587, 124.776, 8.5879, 124.776); expect(d).toBeGreaterThan(90); expect(d).toBeLessThan(110); });
});
import { distanceM } from "@/utils/distance";
import { filterSessions } from "@/utils/filterSessions";
import { hasConflict } from "@/utils/hasConflict";
import { TutorSession } from "@/types/tutoring";

const MOCK_SESSIONS: TutorSession[] = [
  { id: 1, subject: "Data Structures", tutor: "Ana Cruz", category: "Programming", description: "Trees and graphs", day: "Mon", start_time: "15:00", end_time: "16:30", room: "Lab 2", lat: 8.587, lng: 124.776, seats: 5, color: "#2563EB" },
  { id: 2, subject: "Calculus 1", tutor: "Miguel Santos", category: "Math", description: "Limits and derivatives", day: "Mon", start_time: "15:30", end_time: "17:00", room: "Room 201", lat: 8.5872, lng: 124.7762, seats: 8, color: "#7C3AED" },
  { id: 3, subject: "Web Development", tutor: "Lea Ramos", category: "Programming", description: "HTML and CSS", day: "Mon", start_time: "16:30", end_time: "18:00", room: "Lab 1", lat: 8.587, lng: 124.776, seats: 6, color: "#0891B2" },
  { id: 4, subject: "General Physics", tutor: "Carlo Reyes", category: "Science", description: "Kinematics", day: "Wed", start_time: "15:00", end_time: "16:30", room: "Room 105", lat: 8.5872, lng: 124.7762, seats: 4, color: "#16A34A" },
];

describe("filterSessions", function() {
  test("returns all sessions when query is empty and category is All", function() {
    expect(filterSessions(MOCK_SESSIONS, "", "All")).toHaveLength(4);
  });
  test("filters by category and case-insensitive search text", function() {
    const result = filterSessions(MOCK_SESSIONS, "ana", "Programming");
    expect(result).toHaveLength(1);
    expect(result[0].subject).toBe("Data Structures");
  });
});

describe("hasConflict", function() {
  test("returns true when sessions overlap on the same day", function() {
    expect(hasConflict(MOCK_SESSIONS[1], [MOCK_SESSIONS[0]])).toBe(true);
  });
  test("returns false when sessions only touch at boundary time (16:30)", function() {
    expect(hasConflict(MOCK_SESSIONS[2], [MOCK_SESSIONS[0]])).toBe(false);
  });
  test("returns false when sessions are on different days or list is empty", function() {
    expect(hasConflict(MOCK_SESSIONS[3], [MOCK_SESSIONS[0]])).toBe(false);
    expect(hasConflict(MOCK_SESSIONS[0], [])).toBe(false);
  });
});

describe("distanceM", function() {
  test("returns 0 for identical coordinates and accurate meter distance nearby", function() {
    expect(distanceM(8.587, 124.776, 8.587, 124.776)).toBe(0);
    const dist = distanceM(8.587, 124.776, 8.5879, 124.776);
    expect(dist).toBeGreaterThan(90);
    expect(dist).toBeLessThan(110);
  });
});

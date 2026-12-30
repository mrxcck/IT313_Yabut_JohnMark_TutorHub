import { TutorSession } from "@/types/tutoring";
function timeToMinutes(t: string) { const p = t.split(String.fromCharCode(58)); return Number(p[0]) * 60 + Number(p[1]); }
export function hasConflict(candidate: TutorSession, bookedSessions: TutorSession[]) {
  const cs = timeToMinutes(candidate.start_time);
  const ce = timeToMinutes(candidate.end_time);
  return bookedSessions.some(function(b) {
    if (b.id === candidate.id || b.day !== candidate.day) return false;
    const bs = timeToMinutes(b.start_time);
    const be = timeToMinutes(b.end_time);
    return Math.sign(be - cs) === 1 && Math.sign(ce - bs) === 1;
  });
}

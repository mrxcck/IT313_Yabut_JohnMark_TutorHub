import { Category, TutorSession } from '@/types/tutoring';

export type CategoryFilter = 'All' | Category;

export function filterSessions(
  sessions: TutorSession[],
  searchText: string,
  selectedCategory: CategoryFilter
): TutorSession[] {
  const query = searchText.trim().toLowerCase();

  return sessions.filter((session) => {
    const matchesCategory =
      selectedCategory === 'All' || session.category === selectedCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    const haystack = (
      session.subject +
      ' ' +
      session.tutor +
      ' ' +
      session.room +
      ' ' +
      session.description
    ).toLowerCase();

    return haystack.includes(query);
  });
}

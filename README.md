# TutorHub

TutorHub is a mobile peer-to-peer tutoring and study session booking application built with React Native, Expo, TypeScript, and Supabase.

## Screenshots

| Login | Sessions | Session Details |
| :---: | :---: | :---: |
| <img src="screenshot/login1.png" width="220" alt="Login Screen" /> | <img src="screenshot/sessions.png" width="220" alt="Sessions Screen" /> | <img src="screenshot/sessiondetails3.png" width="220" alt="Session Details" /> |

| Session Details (Booking) | My Bookings | Profile |
| :---: | :---: | :---: |
| <img src="screenshot/sessiondetails3.1.png" width="220" alt="Session Details Booking" /> | <img src="screenshot/mybookings4.png" width="220" alt="My Bookings" /> | <img src="screenshot/profile5.png" width="220" alt="Profile Screen" /> |

**Login (screenshot/login1.png)** — Student sign-in and registration screen
**Sessions (screenshot/sessions.png)** — Searchable and category-filtered tutoring sessions list
**Session Details (screenshot/sessiondetails3.png & screenshot/sessiondetails3.1.png)** — Session details with live seat capacity, 200 m GPS check-in, and reminder
**My Bookings (screenshot/mybookings4.png)** — My Bookings tab with dynamic badge count and Checked in status
**Profile (screenshot/profile5.png)** — Student profile with persisted camera/gallery photo and logout

## Features

- Browse & Filter Sessions: Search tutoring sessions by subject, tutor, or room, and filter by category (All, Programming, Math, Science, Languages, Business) with persisted filter state.
- Schedule Conflict Detection: Automatically flags sessions that overlap on the same day with an existing booking and warns the student before confirming.
- Session Booking & Cancellation: Validates a 10-digit Student ID and 5+ character study topic before saving bookings to Supabase.
- 200-Meter GPS Check-In: Verifies the student is within 200 meters of the tutoring room using Haversine distance before marking attendance.
- Local Session Reminders: Schedules a local push notification reminder for upcoming booked sessions.
- Student Profile Photo: Lets students select or capture a cropped square profile photo persisted across app restarts.

## Tools Used

- React Native & Expo (SDK 54) + TypeScript (Strict Mode): Cross-platform mobile UI with StyleSheet.create and compile-time type safety.
- React Navigation 7: Stack and bottom-tab navigation separating unauthenticated (AuthStack) and authenticated (AppTabs) flows.
- Supabase (Auth + PostgreSQL + Row Level Security): Email/password authentication and user-scoped booking persistence.
- **TanStack Query (@tanstack/react-query):** Server-state caching, loading/error states, pull-to-refresh, and automatic cache invalidation.
- Zustand + AsyncStorage: Lightweight client-state persistence for search/category filters (tutorhub:filter:v1) and profile avatar (tutorhub:profile:v1).
- Expo Native Modules: expo-image-picker, expo-location, and expo-notifications.
- **Jest (jest-expo) & React Native Testing Library:** Automated unit and component tests.

## Navigation Structure & Route Params

TutorHub uses React Navigation 7 managed by RootNavigator:

- SplashScreen: Displayed while restoring the Supabase auth session.
- AuthStack (unauthenticated): Login (undefined), Register (undefined).
- AppTabs (authenticated native stack wrapping bottom tabs):
  - MainTabs: SessionsTab (undefined), MyBookingsTab (undefined, with dynamic badge count), ProfileTab (undefined).
  - SessionDetails: { sessionId: number }
  - BookSession (modal): { sessionId: number }

## State Management

- Server State (TanStack Query): useSessions and useBookings fetch and cache rows from Supabase; useBookSession invalidates ["bookings", userId] after booking, checking in, or canceling.
- Persisted Client State (Zustand + AsyncStorage): useFilterStore stores searchText and selectedCategory (tutorhub:filter:v1), and useProfileStore stores avatarUri (tutorhub:profile:v1).
- Auth Session State (React Context): AuthContext subscribes to supabase.auth.onAuthStateChange so RootNavigator switches between AuthStack and AppTabs automatically.

## Schedule Conflict Rule & Custom Enhancement (F22)

- **Schedule Conflict Rule (hasConflict.ts):** Two sessions conflict only if they are different sessions (booked.id !== candidate.id) on the same day (booked.day === candidate.day) and their time intervals strictly overlap (candidateStart < bookedEnd && bookedStart < candidateEnd). Touching boundary times (such as a session ending at 16:30 and another starting at 16:30) do not conflict.
- Custom Enhancement (Live Seat Availability & Capacity Bar): On SessionDetailsScreen, TutorHub calculates open seats against total session capacity and renders a live visual progress bar so students can see remaining availability at a glance.

## How to Run the App

1. Install dependencies: npm install
2. Copy .env.example to .env and fill in EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY.
3. Run supabase/schema.sql in your Supabase SQL Editor to create tables, RLS policies, and starter sessions.
4. Start the Expo dev server: npx expo start
5. Demo Account: Register any valid email and 6+ character password on the Register screen (or use student.demo@ustp.edu.ph / TutorHub123).

## How to Run Tests & Type Check

- Run Jest unit and component tests: npm test
- Run strict TypeScript check: npx tsc --noEmit

## Debugging Story

- Reproduce: When adding RefreshControl and generic navigation types in SessionsScreen.tsx, copying code through the browser clipboard stripped angle brackets (< and >), causing TS1005 syntax errors during npx tsc --noEmit.
- Locate: Ran npx tsc --noEmit --pretty false to pinpoint the exact file and line numbers (src/screens/SessionsScreen.tsx:28 and 115).
- Explain: Browser clipboard sanitization altered raw < and > characters inside terminal pastes.
- Fix: Verified with npx tsc --noEmit (0 errors) and switched to escaped character codes so TypeScript generic syntax remains intact.

## EAS Preview Build

- Configure EAS CLI (npm install -g eas-cli && eas login) and run eas build -p android --profile preview to generate the installable Android APK link.

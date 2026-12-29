import { NavigatorScreenParams } from '@react-navigation/native';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type AppTabsParamList = {
  SessionsTab: undefined;
  MyBookingsTab: undefined;
  ProfileTab: undefined;
};

export type AppStackParamList = {
  MainTabs: NavigatorScreenParams<AppTabsParamList>;
  SessionDetails: { sessionId: number };
  BookSession: { sessionId: number };
};

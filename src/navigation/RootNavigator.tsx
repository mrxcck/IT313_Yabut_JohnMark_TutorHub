import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { AppTabs } from '@/navigation/AppTabs';
import { AuthStack } from '@/navigation/AuthStack';
import { SplashScreen } from '@/screens/SplashScreen';

export function RootNavigator() {
  const { session, isLoading } = useAuth();

  if (isLoading) {
    return <SplashScreen />;
  }

  return session ? <AppTabs /> : <AuthStack />;
}

export default RootNavigator;

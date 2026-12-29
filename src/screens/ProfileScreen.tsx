import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { PrimaryButton } from '@/components/PrimaryButton';
import { useAuth } from '@/context/AuthContext';
import { signOutUser } from '@/services/authApi';

export function ProfileScreen() {
  const { user } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const email = user?.email ?? 'Student Account';
  const initial = email.charAt(0).toUpperCase();

  async function handleLogout() {
    try {
      setLoggingOut(true);
      await signOutUser();
    } catch (err) {
      Alert.alert(
        'Logout Failed',
        err instanceof Error ? err.message : 'Unable to sign out right now.'
      );
    } finally {
      setLoggingOut(false);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.title}>Student Profile</Text>
        <Text style={styles.subtitle}>Manage your photo and account</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.avatarPlaceholder}>
          <Text style={styles.avatarInitial}>{initial}</Text>
        </View>
        <Text style={styles.name}>{email}</Text>
        <Text style={styles.role}>USTP Peer Tutoring Portal</Text>
      </View>

      <View style={styles.footer}>
        <PrimaryButton
          title="Log Out"
          variant="danger"
          onPress={handleLogout}
          loading={loggingOut}
        />
      </View>
    </SafeAreaView>
  );
}

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 16,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  avatarPlaceholder: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1E3A8A',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarInitial: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '700',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
  },
  role: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 4,
  },
  footer: {
    marginTop: 24,
  },
});

import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async function() {
    return { shouldShowAlert: true, shouldPlaySound: true, shouldSetBadge: false, shouldShowBanner: true, shouldShowList: true };
  },
});

export async function pickAvatarFromLibrary(): Promise<string | null> {
  const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!perm.granted) throw new Error("Photo library permission is required to choose a profile photo.");
  const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["images"], allowsEditing: true, aspect: [1, 1], quality: 0.7 });
  if (res.canceled || !res.assets || res.assets.length === 0) return null;
  return res.assets[0].uri;
}

export async function takeAvatarWithCamera(): Promise<string | null> {
  const perm = await ImagePicker.requestCameraPermissionsAsync();
  if (!perm.granted) throw new Error("Camera permission is required to take a profile photo.");
  const res = await ImagePicker.launchCameraAsync({ allowsEditing: true, aspect: [1, 1], quality: 0.7 });
  if (res.canceled || !res.assets || res.assets.length === 0) return null;
  return res.assets[0].uri;
}

export async function getCurrentCoords(): Promise<{ lat: number; lng: number }> {
  const perm = await Location.requestForegroundPermissionsAsync();
  if (!perm.granted) throw new Error("Location permission is required to check in at the session room.");
  const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  return { lat: pos.coords.latitude, lng: pos.coords.longitude };
}

export async function scheduleSessionReminder(subject: string, room: string, secondsFromNow = 5): Promise<void> {
  const perm = await Notifications.requestPermissionsAsync();
  if (!perm.granted) throw new Error("Notification permission is required to schedule a reminder.");
  await Notifications.scheduleNotificationAsync({
    content: { title: "Upcoming Tutoring Session", body: subject + " starts soon in " + room },
    trigger: { type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL, seconds: secondsFromNow },
  });
}

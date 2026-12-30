import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
interface ProfileState { avatarUri: string | null; setAvatarUri: (uri: string | null) => void; }
export const useProfileStore = create<ProfileState>()(persist(function(set) { return { avatarUri: null, setAvatarUri: function(avatarUri) { set({ avatarUri }); } }; }, { name: "tutorhub:profile:v1", storage: createJSONStorage(function() { return AsyncStorage; }) }));

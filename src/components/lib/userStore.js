import { doc, getDoc } from "firebase/firestore";
import { create } from "zustand";
import { db } from "./firebase";

export const useUserStore = create((set) => ({
  currentUser: null,
  isLoading : true,
  fetchUserInfo: async (uid) => {
    if (!uid) return set({ currentUser: null, isLoading: false });
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        set({ currentUser: docSnap.data(), isLoading: false });
      } else {
        set({ currentUser: null, isLoading: false });
      }
    } catch (error) {
      console.log("Error fetching user info: ", error);
      set({ currentUser: null, isLoading: false });
    }
  },
}));


{/* https://firebase.google.com/docs/firestore/query-data/get-data?_gl=1*1pwor4b*_up*MQ..*_ga*MTYzOTU4NjY3MS4xNzY2OTIzNTU3*_ga_CW55HF8NVT*czE3NjY5MjM1NTckbzEkZzAkdDE3NjY5MjM1NTckajYwJGwwJGgw */}
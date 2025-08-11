import { createContext, useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  GoogleAuthProvider,
} from "firebase/auth";


import axios from "axios";
import { Auth } from "../firebase.config";

// Create the context
export const AuthContext = createContext(null);

const googleProvider = new GoogleAuthProvider();

// Create the provider component
const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- Firebase Authentication Functions ---

  // 1. Create User with Email/Password
  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(Auth, email, password);
  };

  // 2. Sign In with Email/Password
  const signIn = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(Auth, email, password);
  };

  // 3. Google Sign In
  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(Auth, googleProvider);
  };

  // 4. Update User Profile (for name and photoURL)
  const updateUserProfile = (name, photo) => {
    return updateProfile(Auth.currentUser, {
      displayName: name,
      photoURL: photo,
    });
  };

  // 5. Sign Out
  const logOut = () => {
    setLoading(true);
    // Remove the JWT from local storage
    localStorage.removeItem("token");
    return signOut(Auth);
  };

  // --- Observer to watch auth state changes ---
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, async (currentUser) => {
      setUser(currentUser);

      // If a user logs in, get a JWT from the backend
      if (currentUser) {
        const userInfo = { email: currentUser.email };
        try {
          const res = await axios.post(
            "https://better-together-server-side.vercel.app/api/users",
            userInfo
          );
          if (res.data.token) {
            localStorage.setItem("token", res.data.token);
          }
        } catch (error) {
          console.error("Failed to get token", error);
        }
      } else {
        // If a user logs out, clear the JWT
        localStorage.removeItem("token");
      }

      setLoading(false);
    });

    // Cleanup function to unsubscribe when the component unmounts
    return () => {
      unsubscribe();
    };
  }, []);

  // The value to be provided by the context
  const authInfo = {
    user,
    loading,
    createUser,
    signIn,
    googleLogin,
    logOut,
    updateUserProfile,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;

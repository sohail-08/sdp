import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "../firebase/firebase.init";
import AuthContext from "./AuthContext";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebase.init"; // ensure this is exported

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userRef = doc(db, "users", firebaseUser.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();
            // Merge Firebase user and Firestore user data
            const fullUser = {
              ...firebaseUser,
              role: userData.role || "tourist", // default role
              displayName: firebaseUser.displayName || userData.name,
              photoURL: firebaseUser.photoURL || userData.photoURL,
            };
            setUser(fullUser);
          } else {
            // No extra data, just use Firebase user
            setUser({ ...firebaseUser, role: "tourist" });
          }
        } catch (err) {
          console.error("Failed to fetch user data:", err);
          setUser({ ...firebaseUser, role: "tourist" }); // fail-safe
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;

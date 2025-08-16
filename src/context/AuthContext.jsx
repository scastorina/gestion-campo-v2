import React, { createContext, useEffect, useState, useMemo } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user || null);
      if (!user) {
        setPerfil(null);
        setLoading(false);
        return;
      }
      try {
        const snap = await getDoc(doc(db, "users", user.uid));
        setPerfil(snap.exists() ? snap.data() : null);
      } catch (e) {
        console.error("Error cargando perfil:", e);
        setPerfil(null);
      } finally {
        setLoading(false);
      }
    });
    return () => unsub();
  }, []);

  const session = useMemo(() => {
    if (!firebaseUser || !perfil) return null;
    return {
      uid: firebaseUser.uid,
      role: perfil.role,
      areas: perfil.areas || [],
      origen: perfil.origen || "firebase",
    };
  }, [firebaseUser, perfil]);

  return (
    <AuthContext.Provider value={{ session, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

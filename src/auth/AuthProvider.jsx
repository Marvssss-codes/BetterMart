import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../utils/supabaseClient";

const AuthContext = createContext(null);

// Hook you'll use anywhere to read auth info
export const useAuth = () => useContext(AuthContext);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!mounted) return;
      if (error) console.error("getSession error:", error.message);

      setSession(data?.session || null);
      setUser(data?.session?.user || null);
      setLoading(false);
    })();

    // Listen to login/logout changes globally
    const { data: sub } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user || null);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut(); // user/session will reset via the listener
  };

  const value = { user, session, loading, signOut };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

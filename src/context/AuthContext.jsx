import React, { createContext, useContext, useMemo, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Mocked user/session
  const [user] = useState({
    id: 'demo-user-1',
    name: 'Adedeji',
    email: 'adedeji@loanease.com'
  });

  const value = useMemo(() => ({ user, isAuthenticated: true }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}



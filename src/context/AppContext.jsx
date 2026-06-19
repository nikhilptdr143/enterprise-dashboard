import React, { createContext, useContext, useMemo, useState } from 'react';
const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState('light');
  const [user, setUser] = useState(null);

  const isLoggedIn = user !== null;

  function login() {
    setUser({
      name: 'Demo Admin',
      email: 'admin@example.com',
    });
  }

  function logout() {
    setUser(null);
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  const value = useMemo(() => {
    return {
      theme,
      user,
      isLoggedIn,
      login,
      logout,
      toggleTheme,
    };
  }, [theme, user, isLoggedIn]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  return useContext(AppContext);
}
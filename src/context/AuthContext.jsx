import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  return context;
};

export const AuthProvider = ({ children }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const login = (user, pass) => {
    if (user === 'Amaan' && pass === 'Amaan@2003') {
      setUsername(user);
      setPassword(pass);
      return { success: true };
    } else {
      return { success: false, message: 'Invalid credentials' };
    }
  };

  const logout = () => {
    setUsername('');
    setPassword('');
  };

  const isAuthenticated = username === 'Amaan' && password === 'Amaan@2003';

  const value = {
    username,
    password,
    isAuthenticated,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 
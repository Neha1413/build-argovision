import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { userProfileData } from '../data/mockData';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('agrovision-user');
    return saved ? JSON.parse(saved) : userProfileData;
  });
  
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('agrovision-auth') === 'true';
  });

  const [loading, setLoading] = useState(false);

  const login = async (email, password) => {
    setLoading(true);
    // Simulate server response
    await new Promise((res) => setTimeout(res, 1000));
    
    const loggedUser = {
      ...userProfileData,
      email: email || userProfileData.email,
    };
    
    setUser(loggedUser);
    setIsAuthenticated(true);
    localStorage.setItem('agrovision-auth', 'true');
    localStorage.setItem('agrovision-user', JSON.stringify(loggedUser));
    setLoading(false);
    toast.success(`Welcome back, ${loggedUser.name}!`);
    return true;
  };

  const loginWithOAuth = async (provider) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 800));
    
    const loggedUser = {
      ...userProfileData,
      name: provider === 'Google' ? 'Dr. Marcus Vance (Google)' : 'Dr. Marcus Vance (MS)',
    };
    
    setUser(loggedUser);
    setIsAuthenticated(true);
    localStorage.setItem('agrovision-auth', 'true');
    localStorage.setItem('agrovision-user', JSON.stringify(loggedUser));
    setLoading(false);
    toast.success(`Authenticated via ${provider}!`);
    return true;
  };

  const register = async (name, email, password) => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1200));

    const newUser = {
      ...userProfileData,
      name: name,
      email: email,
    };

    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('agrovision-auth', 'true');
    localStorage.setItem('agrovision-user', JSON.stringify(newUser));
    setLoading(false);
    toast.success("Account created successfully!");
    return true;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('agrovision-auth');
    localStorage.removeItem('agrovision-user');
    toast.success("Logged out successfully.");
  };

  const updateUserProfile = (updatedFields) => {
    const updated = { ...user, ...updatedFields };
    setUser(updated);
    localStorage.setItem('agrovision-user', JSON.stringify(updated));
    toast.success("Profile updated successfully!");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        login,
        loginWithOAuth,
        register,
        logout,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

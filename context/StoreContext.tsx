import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const StoreContext = createContext<any>(null);

export const StoreProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null); // MUST start as null
  const [isLoading, setIsLoading] = useState(true); // MUST start as true
  const [cart, setCart] = useState([]);

  useEffect(() => {
    // Check if a user session exists when the app starts
    const initializeApp = async () => {
      try {
        const savedUser = await AsyncStorage.getItem('user_session');
        if (savedUser) {
          setUser(JSON.parse(savedUser));
        }
      } catch (e) {
        console.error("Failed to load session", e);
      } finally {
        // Only set loading to false AFTER the check is complete
        setIsLoading(false);
      }
    };
    initializeApp();
  }, []);

  const login = async (userData: any) => {
    setUser(userData);
    await AsyncStorage.setItem('user_session', JSON.stringify(userData));
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('user_session');
  };

  return (
    <StoreContext.Provider value={{ user, login, logout, isLoading, cart }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => useContext(StoreContext);
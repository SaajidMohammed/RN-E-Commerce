// services/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, User } from '../types';

const CART_KEY = '@amazon_clone_cart';
const USER_KEY = '@amazon_clone_user';

export const storage = {
  // --- Shopping Cart Persistence ---
  
  /** Retrieves all items saved in the local cart */
  async getCart(): Promise<CartItem[]> {
    try {
      const data = await AsyncStorage.getItem(CART_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Error loading cart:", error);
      return [];
    }
  },

  /** Overwrites the local cart with the current state */
  async saveCart(cart: CartItem[]): Promise<void> {
    try {
      await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Error saving cart:", error);
    }
  },

  // --- User Session Persistence ---

  /** Saves the logged-in user details */
  async setUserSession(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error("Error saving user session:", error);
    }
  },

  /** Checks if a user is already logged in */
  async getUserSession(): Promise<User | null> {
    try {
      const data = await AsyncStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error("Error loading user session:", error);
      return null;
    }
  },

  /** Logs the user out by clearing local storage */
  async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([CART_KEY, USER_KEY]);
    } catch (error) {
      console.error("Error clearing storage:", error);
    }
  }
};
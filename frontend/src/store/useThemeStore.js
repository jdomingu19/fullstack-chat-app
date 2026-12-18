// Full-Stack Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ useThemeStore.js

// Module dependencies
import { create } from "zustand";

// Theme state store
export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("chat-theme") || "coffee",
  setTheme: (theme) => {
    localStorage.setItem("chat-theme", theme);
    set({ theme });
  },
}));

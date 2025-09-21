import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

interface AppState {
  // User state
  user: User | null;
  isAuthenticated: boolean;

  // UI state
  theme: "light" | "dark" | "system";
  isLoading: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set, _get) => ({
        // Initial state
        user: null,
        isAuthenticated: false,
        theme: "system",
        isLoading: false,

        // Actions
        setUser: (user) =>
          set(
            {
              user,
              isAuthenticated: !!user,
            },
            false,
            "setUser",
          ),

        setTheme: (theme) => set({ theme }, false, "setTheme"),

        setLoading: (isLoading) => set({ isLoading }, false, "setLoading"),

        logout: () =>
          set(
            {
              user: null,
              isAuthenticated: false,
            },
            false,
            "logout",
          ),
      }),
      {
        name: "app-store",
        partialize: (state) => ({
          user: state.user,
          theme: state.theme,
          isAuthenticated: state.isAuthenticated,
        }),
      },
    ),
    { name: "app-store" },
  ),
);

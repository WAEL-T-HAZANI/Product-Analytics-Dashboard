import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
  duration?: number;
}

interface UIStore {
  // Sidebar
  sidebarCollapsed: boolean;
  sidebarMobileOpen: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSidebarMobileOpen: (open: boolean) => void;

  // Theme
  theme: "dark" | "light";
  toggleTheme: () => void;

  // Table preferences
  usersTablePageSize: number;
  setUsersTablePageSize: (size: number) => void;

  // Toasts
  toasts: Toast[];
  addToast: (toast: Omit<Toast, "id">) => void;
  removeToast: (id: string) => void;

  // Confirm dialog
  confirmDialog: {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: (() => void) | null;
  };
  openConfirmDialog: (
    title: string,
    message: string,
    onConfirm: () => void
  ) => void;
  closeConfirmDialog: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      sidebarMobileOpen: false,
      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
      setSidebarMobileOpen: (open) => set({ sidebarMobileOpen: open }),

      theme: "dark",
      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === "dark" ? "light" : "dark";
          document.documentElement.setAttribute("data-theme", newTheme);
          return { theme: newTheme };
        }),

      usersTablePageSize: 25,
      setUsersTablePageSize: (size) => set({ usersTablePageSize: size }),

      toasts: [],
      addToast: (toast) =>
        set((state) => {
          const id = `toast-${Date.now()}-${Math.random()}`;
          const newToast = { ...toast, id };
          setTimeout(() => {
            useUIStore.getState().removeToast(id);
          }, toast.duration || 5000);
          return { toasts: [...state.toasts, newToast] };
        }),
      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      confirmDialog: {
        isOpen: false,
        title: "",
        message: "",
        onConfirm: null,
      },
      openConfirmDialog: (title, message, onConfirm) =>
        set({
          confirmDialog: { isOpen: true, title, message, onConfirm },
        }),
      closeConfirmDialog: () =>
        set({
          confirmDialog: {
            isOpen: false,
            title: "",
            message: "",
            onConfirm: null,
          },
        }),
    }),
    {
      name: "pulsemetrics-ui",
      partialize: (state) => ({
        sidebarCollapsed: state.sidebarCollapsed,
        theme: state.theme,
        usersTablePageSize: state.usersTablePageSize,
      }),
    }
  )
);

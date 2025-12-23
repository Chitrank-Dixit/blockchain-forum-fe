import { create } from 'zustand';

interface UIState {
    isModalOpen: boolean;
    isDarkMode: boolean;
    openModal: () => void;
    closeModal: () => void;
    toggleDarkMode: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    isModalOpen: false,
    isDarkMode: document.documentElement.classList.contains('dark'),
    openModal: () => set({ isModalOpen: true }),
    closeModal: () => set({ isModalOpen: false }),
    toggleDarkMode: () => set((state) => {
        const newDarkMode = !state.isDarkMode;
        if (newDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        return { isDarkMode: newDarkMode };
    }),
}));

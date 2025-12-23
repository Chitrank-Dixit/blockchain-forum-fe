import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
    isConnected: boolean;
    address: string | null;
    chainId: number | null;
    signature: string | null;
    timestamp: number | null;

    connect: (address: string, chainId: number) => void;
    disconnect: () => void;
    setChainId: (chainId: number) => void;
    login: (signature: string, timestamp: number) => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            isConnected: false,
            address: null,
            chainId: null,
            signature: null,
            timestamp: null,

            connect: (address, chainId) => set({ isConnected: true, address, chainId }),

            disconnect: () => set({
                isConnected: false,
                address: null,
                chainId: null,
                signature: null,
                timestamp: null
            }),

            setChainId: (chainId) => set({ chainId }),

            login: (signature, timestamp) => set({ signature, timestamp }),
        }),
        {
            name: 'auth-storage',
            partialize: (state) => ({
                isConnected: state.isConnected,
                address: state.address,
                signature: state.signature,
                timestamp: state.timestamp
            }),
        }
    )
);


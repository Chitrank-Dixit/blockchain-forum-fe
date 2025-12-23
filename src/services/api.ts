import axios from 'axios';
import { useAuthStore } from '../stores/authStore';
import type { Post, Comment, Vote, User, PaginatedResponse, ApiResponse } from '../types';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to inject auth headers
api.interceptors.request.use(
    (config) => {
        const { address, signature, timestamp } = useAuthStore.getState();

        if (address) {
            config.headers['X-Wallet-Address'] = address;
        }

        if (signature && timestamp) {
            config.headers['X-Signature'] = signature;
            config.headers['X-Timestamp'] = timestamp.toString();
        }

        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Optional: Disconnect if unauthorized
            // useAuthStore.getState().disconnect();
        }
        return Promise.reject(error);
    }
);

export const PostService = {
    getAll: async (page = 1, limit = 10) => {
        const response = await api.get<PaginatedResponse<Post>>('/api/posts', {
            params: { page, limit },
        });
        return response.data;
    },

    getById: async (id: number) => {
        const response = await api.get<Post>(`/api/posts/${id}`);
        return response.data;
    },

    create: async (data: { title: string; content: string; ipfsHash?: string }) => {
        const response = await api.post<Post>('/api/posts', data);
        return response.data;
    },

    update: async (id: number, data: { title: string; content: string }) => {
        const response = await api.put<Post>(`/api/posts/${id}`, data);
        return response.data;
    },

    delete: async (id: number) => {
        const response = await api.delete<ApiResponse<void>>(`/api/posts/${id}`);
        return response.data;
    },

    vote: async (postId: number, direction: number) => {
        const response = await api.post<Vote>(`/api/posts/${postId}/vote`, { direction });
        return response.data;
    },
};

export const CommentService = {
    getByPostId: async (postId: number) => {
        const response = await api.get<Comment[]>(`/api/posts/${postId}/comments`);
        return response.data;
    },

    create: async (postId: number, content: string) => {
        const response = await api.post<Comment>(`/api/posts/${postId}/comments`, { content });
        return response.data;
    },
};

export const UserService = {
    getProfile: async (address: string) => {
        const response = await api.get<User>(`/api/users/${address}`);
        return response.data;
    },
};

export const SearchService = {
    search: async (query: string) => {
        const response = await api.get<Post[]>('/api/search', {
            params: { q: query },
        });
        return response.data;
    },
};

export default api;

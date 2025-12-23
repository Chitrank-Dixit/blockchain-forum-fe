import { create } from 'zustand';

// Placeholder Types - will move to src/types later
interface Post {
    id: string;
    title: string;
    content: string;
}

interface PostState {
    posts: Post[];
    selectedPost: Post | null;
    setPosts: (posts: Post[]) => void;
    addPost: (post: Post) => void;
    selectPost: (post: Post | null) => void;
}

export const usePostStore = create<PostState>((set) => ({
    posts: [],
    selectedPost: null,
    setPosts: (posts) => set({ posts }),
    addPost: (post) => set((state) => ({ posts: [post, ...state.posts] })),
    selectPost: (selectedPost) => set({ selectedPost }),
}));

export interface User {
    address: string;
    username?: string;
    reputation: number;
    joinedAt: string;
}

export interface Post {
    id: number;
    title: string;
    content: string;
    author: string; // address
    createdAt: string;
    ipfsHash?: string;
    upvotes: number;
    downvotes: number;
    commentCount: number;
    userVote?: number; // 1 for up, -1 for down, 0 or null for none
}

export interface Comment {
    id: number;
    postId: number;
    content: string;
    author: string;
    createdAt: string;
    upvotes: number;
    downvotes: number;
    userVote?: number;
}

export interface Vote {
    postId: number;
    commentId?: number;
    voter: string;
    direction: number;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    error?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
}

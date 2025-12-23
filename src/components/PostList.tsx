import { usePostStore } from '../stores/postStore';
import PostCard from './PostCard';
import type { PostSkeleton } from './PostCard';
import { Loader2 } from 'lucide-react';
import { useEffect } from 'react';

// Mock data
const MOCK_POSTS: PostSkeleton[] = [
    {
        id: '1',
        title: 'Proposal to increase block size limit for better throughput',
        content: 'The current block size limit is causing congestion during peak hours. I propose we increase it by 20% to handle more transactions per second without compromising decentralization significantly...',
        author: '0x1234567890123456789012345678901234567890',
        createdAt: Date.now() - 3600000,
        upvotes: 42,
        downvotes: 5,
        commentCount: 12,
        status: 'pending'
    },
    {
        id: '2',
        title: 'Should we implement Quadratic Voting for governance?',
        content: 'Quadratic voting could help prevent whale dominance in our DAO. Let\'s discuss the pros and cons of implementing this mechanism for future proposals.',
        author: '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
        createdAt: Date.now() - 86400000,
        upvotes: 120,
        downvotes: 10,
        commentCount: 45,
        status: 'approved'
    }
];

export default function PostList() {
    const { posts, setPosts } = usePostStore();
    // TODO: Replace with useQuery
    const isLoading = false;

    useEffect(() => {
        // Mock fetch
        setPosts(MOCK_POSTS);
    }, [setPosts]);

    if (isLoading) {
        return (
            <div className="flex justify-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {posts.map((post) => (
                // Cast to any if store types differ from component types temporarily
                <PostCard key={post.id} post={post as any} />
            ))}

            {posts.length === 0 && (
                <div className="text-center py-10 text-muted-foreground">
                    No posts found. Be the first to start a discussion!
                </div>
            )}
        </div>
    );
}

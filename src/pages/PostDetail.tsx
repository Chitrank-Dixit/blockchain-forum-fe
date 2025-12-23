import { useParams } from 'react-router-dom';
import { usePost } from '../hooks/usePosts'; // using shared hook file
import PostCard from '../components/PostCard';
import CommentList from '../components/CommentList';
import { Loader2 } from 'lucide-react';

export default function PostDetail() {
    const { id } = useParams<{ id: string }>();
    // @ts-ignore
    const { post, isLoading } = usePost(id || '');

    if (isLoading) {
        return <Loader2 className="h-8 w-8 animate-spin mx-auto mt-10" />;
    }

    if (!post) {
        return <div className="text-center mt-10">Post not found</div>;
    }

    return (
        <div className="max-w-3xl mx-auto space-y-8 pb-10">
            {/* Reusing PostCard for detail view for now, or create dedicated view */}
            <PostCard post={post as any} />

            <div className="pt-4 border-t">
                <CommentList postId={post.id} />
            </div>
        </div>
    );
}

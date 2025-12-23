import CommentCard from './CommentCard';
import { useComments } from '../hooks/useComments';
import { Loader2 } from 'lucide-react';

export default function CommentList({ postId: _postId }: { postId: string }) {
    const postId = Number(_postId);
    const { data: comments, isLoading, error } = useComments(postId);

    if (isLoading) {
        return (
            <div className="flex justify-center p-4">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (error) {
        return <div className="text-error">Failed to load comments.</div>;
    }

    if (!comments || comments.length === 0) {
        return <div className="text-muted-foreground">No comments yet. Be the first to share your thoughts!</div>;
    }

    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold">Comments ({comments.length})</h3>
            {comments.map(comment => (
                <CommentCard key={comment.id} comment={comment as any} />
            ))}
        </div>
    );
}

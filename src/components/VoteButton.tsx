import { useState } from 'react';
import { Button } from './ui/button';
import { ThumbsUp, ThumbsDown, Loader2 } from 'lucide-react';
import { useAccount } from 'wagmi';
import { useVote } from '../hooks/useVote';

interface VoteButtonProps {
    postId: string;
    initialUpvotes: number;
    initialDownvotes: number;
    userVote?: 1 | -1 | 0; // 1 for up, -1 for down, 0 for none
}

export default function VoteButton({ postId: _postId, initialUpvotes, initialDownvotes, userVote = 0 }: VoteButtonProps) {
    const postId = Number(_postId);
    const { isConnected } = useAccount();
    const { mutate: vote, isPending: loading } = useVote();

    // We can rely on queries invalidation to update counts, but for smoother UX we could use local state or optimistic updates provided by RQ
    // For now, let's use the props which will be updated when parent query refetches. 
    // Wait, if parent doesn't refetch automatically, we won't see update.
    // The useVote hook invalidates 'post' and 'posts'. So if this component is inside a query-driven component, it should update.

    // However, props might not update immediately if they come from a list that isn't refetched deeply enough or if we want instant feedback.

    // Let's use local state initialized from props for display, but rely on hook for action.
    // Actually, `useVote` invalidates queries. If the parent `PostCard` is re-rendered with new data, this updates.

    const [currentVote, setCurrentVote] = useState(userVote);

    const handleVote = (direction: 1 | -1) => {
        if (!isConnected) return;
        vote({ postId, direction }, {
            onSuccess: () => {
                // Optimistically update local state just for immediate feedback if needed, 
                // but real data comes from refetch.
                setCurrentVote(direction);
            }
        });
    };

    const baseScore = initialUpvotes - initialDownvotes;
    const scoreChange = currentVote - userVote;
    const displayedScore = baseScore + scoreChange;

    return (
        <div className="flex flex-col items-center gap-1 bg-muted/50 p-2 rounded-lg">
            <Button
                variant="ghost"
                size="sm"
                className={`h-8 px-2 ${currentVote === 1 ? 'text-success hover:text-success' : 'hover:text-success'}`}
                onClick={() => handleVote(1)}
                disabled={loading || !isConnected}
            >
                {loading && currentVote === 1 ? <Loader2 className="h-4 w-4 animate-spin" /> : <ThumbsUp className="h-4 w-4" />}
            </Button>

            <span className="text-sm font-bold">{displayedScore}</span>

            <Button
                variant="ghost"
                size="sm"
                className={`h-8 px-2 ${currentVote === -1 ? 'text-error hover:text-error' : 'hover:text-error'}`}
                onClick={() => handleVote(-1)}
                disabled={loading || !isConnected}
            >
                {loading && currentVote === -1 ? <Loader2 className="h-4 w-4 animate-spin" /> : <ThumbsDown className="h-4 w-4" />}
            </Button>
        </div>
    );
}

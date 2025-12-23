import { truncateAddress, formatTimeAgo } from '../utils/format';
import { Button } from './ui/button';
import { ThumbsUp, ThumbsDown, MessageSquare } from 'lucide-react';

interface Comment {
    id: string;
    content: string;
    author: string;
    createdAt: number;
    upvotes: number;
    downvotes: number;
    replies?: Comment[];
}

interface CommentCardProps {
    comment: Comment;
}

export default function CommentCard({ comment }: CommentCardProps) {
    return (
        <div className="flex gap-4 p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
            <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">{truncateAddress(comment.author)}</span>
                        <span>•</span>
                        <span>{formatTimeAgo(comment.createdAt)}</span>
                    </div>
                </div>
                <p className="text-sm">{comment.content}</p>
                <div className="flex items-center gap-4 pt-2">
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-muted-foreground">
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        {comment.upvotes}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-muted-foreground">
                        <ThumbsDown className="h-3 w-3 mr-1" />
                        {comment.downvotes}
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 px-2 text-muted-foreground">
                        <MessageSquare className="h-3 w-3 mr-1" />
                        Reply
                    </Button>
                </div>
            </div>
        </div>
    );
}

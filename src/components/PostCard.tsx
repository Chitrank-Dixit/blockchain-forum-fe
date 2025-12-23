import { Link } from 'react-router-dom';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
// import { Badge } from './ui/badge';
import { MessageSquare } from 'lucide-react';
import VoteButton from './VoteButton';
import { formatTimeAgo, truncateAddress } from '../utils/format';

// Use basic interface for now
export interface PostSkeleton {
    id: string;
    title: string;
    content: string;
    author: string;
    createdAt: number;
    upvotes: number;
    downvotes: number;
    commentCount: number;
    status: 'pending' | 'approved' | 'rejected';
}

interface PostCardProps {
    post: PostSkeleton;
}

export default function PostCard({ post }: PostCardProps) {
    const statusColor = {
        pending: 'bg-warning text-warning-foreground',
        approved: 'bg-success text-success-foreground',
        rejected: 'bg-error text-error-foreground',
    };

    return (
        <Card className="hover:shadow-md transition-shadow">
            <div className="flex">
                {/* Vote Column */}
                <div className="p-4 pr-0">
                    <VoteButton
                        postId={post.id}
                        initialUpvotes={post.upvotes}
                        initialDownvotes={post.downvotes}
                    />
                </div>

                <div className="flex-1">
                    <CardHeader className="p-4 pb-2">
                        <div className="flex justify-between items-start gap-4">
                            <div className="space-y-1">
                                <Link to={`/post/${post.id}`} className="hover:underline">
                                    <h3 className="text-lg font-semibold leading-tight">{post.title}</h3>
                                </Link>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                    <span>Posted by <span className="font-medium text-foreground">{truncateAddress(post.author)}</span></span>
                                    <span>•</span>
                                    <span>{formatTimeAgo(post.createdAt)}</span>
                                </div>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium capitalize ${statusColor[post.status] || 'bg-secondary'}`}>
                                {post.status}
                            </span>
                        </div>
                    </CardHeader>

                    <CardContent className="p-4 pt-2 pb-4">
                        <p className="text-sm text-muted-foreground line-clamp-3">
                            {post.content}
                        </p>
                    </CardContent>

                    <CardFooter className="p-4 pt-0">
                        <Button variant="ghost" size="sm" className="text-muted-foreground gap-2 h-8" asChild>
                            <Link to={`/post/${post.id}`}>
                                <MessageSquare className="h-4 w-4" />
                                {post.commentCount} Comments
                            </Link>
                        </Button>
                    </CardFooter>
                </div>
            </div>
        </Card>
    );
}

// Check imports
import { Button } from './ui/button';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CommentService } from '../services/api';
import { useToast } from './use-toast';

export function useComments(postId: number) {
    return useQuery({
        queryKey: ['comments', postId],
        queryFn: () => CommentService.getByPostId(postId),
        enabled: !!postId,
    });
}

export function useCreateComment() {
    const queryClient = useQueryClient();
    const { toast } = useToast();

    return useMutation({
        mutationFn: ({ postId, content }: { postId: number; content: string }) =>
            CommentService.create(postId, content),
        onSuccess: (_, { postId }) => {
            queryClient.invalidateQueries({ queryKey: ['comments', postId] });
            // Optionally invalidate post to update comment count if the backend updates it
            queryClient.invalidateQueries({ queryKey: ['post', postId] });
            toast({
                title: 'Comment added',
                description: 'Your comment has been successfully added.',
            });
        },
        onError: (error: any) => {
            console.error('Failed to add comment:', error);
            toast({
                title: 'Error',
                description: error.response?.data?.message || 'Failed to add comment.',
                variant: 'destructive',
            });
        },
    });
}

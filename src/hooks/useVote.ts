import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostService } from '../services/api';
import { useToast } from './use-toast';

export function useVote() {
    const queryClient = useQueryClient();
    const { toast } = useToast();

    return useMutation({
        mutationFn: ({ postId, direction }: { postId: number; direction: number }) =>
            PostService.vote(postId, direction),
        onSuccess: (_, { postId }) => {
            // Invalidate post query and posts list
            queryClient.invalidateQueries({ queryKey: ['post', postId] });
            queryClient.invalidateQueries({ queryKey: ['posts'] });
        },
        onError: (error: any) => {
            console.error('Vote failed:', error);
            toast({
                title: 'Vote failed',
                description: error.response?.data?.message || 'Failed to submit vote.',
                variant: 'destructive',
            });
        },
    });
}

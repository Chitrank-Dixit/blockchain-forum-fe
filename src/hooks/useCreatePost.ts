import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostService } from '../services/api';
import { useToast } from './use-toast';
import { useNavigate } from 'react-router-dom';

export function useCreatePost() {
    const queryClient = useQueryClient();
    const { toast } = useToast();
    const navigate = useNavigate();

    return useMutation({
        mutationFn: PostService.create,
        onSuccess: (newPost) => {
            toast({
                title: 'Post created',
                description: 'Your post has been successfully created.',
            });
            // Invalidate and refetch posts query to show the new post
            queryClient.invalidateQueries({ queryKey: ['posts'] });
            navigate(`/post/${newPost.id}`);
        },
        onError: (error: any) => {
            console.error('Failed to create post:', error);
            toast({
                title: 'Error',
                description: error.response?.data?.message || 'Failed to create post.',
                variant: 'destructive',
            });
        },
    });
}

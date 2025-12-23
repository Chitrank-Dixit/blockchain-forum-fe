import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Loader2 } from 'lucide-react';
import { useCreatePost } from '../hooks/useCreatePost';
// import { usePostStore } from '../stores/postStore';


const PostSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters').max(200, 'Title cannot exceed 200 characters'),
    content: z.string().min(10, 'Content must be at least 10 characters').max(5000, 'Content cannot exceed 5000 characters'),
});

type PostFormData = z.infer<typeof PostSchema>;

export default function PostForm() {
    const { mutate: createPost, isPending: isSubmitting } = useCreatePost();

    const { register, handleSubmit, formState: { errors } } = useForm<PostFormData>({
        resolver: zodResolver(PostSchema)
    });

    const onSubmit = (data: PostFormData) => {
        createPost(data);
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Create New Proposal</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="title" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Title
                        </label>
                        <Input
                            id="title"
                            placeholder="Proposal Title"
                            {...register('title')}
                        />
                        {errors.title && <p className="text-sm text-error">{errors.title.message}</p>}
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="content" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                            Description
                        </label>
                        <Textarea
                            id="content"
                            placeholder="Describe your proposal in detail..."
                            className="min-h-[200px]"
                            {...register('content')}
                        />
                        {errors.content && <p className="text-sm text-error">{errors.content.message}</p>}
                    </div>

                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Submitting Proposal...
                            </>
                        ) : (
                            'Submit Proposal'
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}

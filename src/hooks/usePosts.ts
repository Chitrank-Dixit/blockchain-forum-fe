import { useInfiniteQuery } from '@tanstack/react-query';
import { PostService } from '../services/api';


export function usePosts() {
    return useInfiniteQuery({
        queryKey: ['posts'],
        queryFn: ({ pageParam = 1 }) => PostService.getAll(pageParam, 10),
        getNextPageParam: (lastPage) => {
            if (lastPage.meta.current_page < lastPage.meta.last_page) {
                return lastPage.meta.current_page + 1;
            }
            return undefined;
        },
        initialPageParam: 1,
    });
}

import { useQuery } from '@tanstack/react-query';

export function usePost(id: string) {
    return useQuery({
        queryKey: ['post', id],
        queryFn: () => PostService.getById(Number(id)),
        enabled: !!id,
    });
}

import { useQuery } from '@tanstack/react-query';
import { SearchService } from '../services/api';

export function useSearch(query: string) {
    return useQuery({
        queryKey: ['search', query],
        queryFn: () => SearchService.search(query),
        enabled: !!query,
    });
}

import { useQuery } from '@tanstack/react-query';
import { UserService } from '../services/api';

export function useReputation(address: string | undefined) {
    return useQuery({
        queryKey: ['user', address],
        queryFn: () => UserService.getProfile(address!),
        enabled: !!address,
    });
}

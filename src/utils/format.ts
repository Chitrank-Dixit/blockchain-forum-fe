import { formatDistanceToNow } from 'date-fns';

export function formatTimeAgo(timestamp: number | string | Date): string {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return formatDistanceToNow(date, { addSuffix: true });
}

export function truncateAddress(address: string): string {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

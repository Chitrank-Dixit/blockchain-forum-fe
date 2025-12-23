import { truncateAddress } from '../utils/format';
import { Badge } from './ui/badge';

interface UserProfileProps {
    address: string;
    reputation: number;
}

export default function UserProfile({ address, reputation }: UserProfileProps) {
    return (
        <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold">
                {address.substring(2, 4)}
            </div>
            <div className="flex flex-col">
                <span className="text-sm font-medium leading-none">{truncateAddress(address)}</span>
                <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-xs text-muted-foreground">Rep:</span>
                    <Badge variant="secondary" className="text-[10px] h-4 px-1">{reputation}</Badge>
                </div>
            </div>
        </div>
    );
}

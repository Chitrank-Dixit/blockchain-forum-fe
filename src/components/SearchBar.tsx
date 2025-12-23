import { Input } from './ui/input';
import { Button } from './ui/button';
import { Search } from 'lucide-react';

export default function SearchBar() {
    return (
        <div className="flex w-full max-w-sm items-center space-x-2">
            <Input type="text" placeholder="Search posts..." />
            <Button type="submit" size="icon">
                <Search className="h-4 w-4" />
            </Button>
        </div>
    );
}

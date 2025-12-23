import { useSearchParams } from 'react-router-dom';
import PostList from '../components/PostList';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Search } from 'lucide-react';

export default function SearchResults() {
    const [searchParams, _setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold">Search Results</h1>

            <div className="flex gap-2 max-w-lg">
                <Input
                    defaultValue={query}
                    placeholder="Search posts..."
                />
                <Button>
                    <Search className="h-4 w-4 mr-2" />
                    Search
                </Button>
            </div>

            <div className="text-muted-foreground">
                Showing results for <span className="font-semibold">"{query}"</span>
            </div>

            <PostList />
        </div>
    );
}

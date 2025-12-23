import PostList from '../components/PostList';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { PenLine } from 'lucide-react';

export default function Home() {
    return (
        <div className="space-y-6 max-w-3xl mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Community Proposals</h1>
                    <p className="text-muted-foreground mt-1">
                        Vote on the future of the blockchain protocol.
                    </p>
                </div>
                <Button asChild className="shrink-0 bg-primary hover:bg-primary/90">
                    <Link to="/create">
                        <PenLine className="mr-2 h-4 w-4" />
                        Create Proposal
                    </Link>
                </Button>
            </div>

            <div className="space-y-4">
                {/* Filters/Tabs could go here */}
                <PostList />
            </div>
        </div>
    );
}

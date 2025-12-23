import { useParams } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';

export default function UserProfilePage() {
    const { address } = useParams<{ address: string }>();
    const mockReputation = 1500;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>User Profile</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center text-3xl font-bold">
                            {(address || '0x').substring(2, 4)}
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">{address}</h2>
                            <div className="mt-2 flex items-center gap-2">
                                <Badge variant="outline">Rank #42</Badge>
                                <Badge>Reputation: {mockReputation}</Badge>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div>
                <h3 className="text-lg font-semibold mb-4">Activity History</h3>
                <div className="text-muted-foreground text-sm">
                    No recent activity.
                </div>
            </div>
        </div>
    );
}

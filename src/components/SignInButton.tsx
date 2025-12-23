import { useState } from 'react';
import { useAccount, useSignMessage } from 'wagmi';
import { useAuthStore } from '../stores/authStore';
import { Button } from './ui/button';
import { Loader2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

export function SignInButton() {
    const { address, isConnected } = useAccount();
    const { signMessageAsync } = useSignMessage();
    const { login, isConnected: isAuthConnected, disconnect } = useAuthStore();
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);

    const handleSignIn = async () => {
        if (!address) return;
        setIsLoading(true);
        try {
            const timestamp = Date.now();
            const message = `Login to Blockchain Forum\nTimestamp: ${timestamp}`;
            const signature = await signMessageAsync({ message });

            login(signature, timestamp);

            toast({
                title: 'Signed In',
                description: 'You are now authenticated with the backend.',
            });
        } catch (error) {
            console.error('Sign in failed:', error);
            toast({
                title: 'Authentication Failed',
                description: 'User rejected the signature request.',
                variant: 'destructive',
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignOut = () => {
        disconnect();
        toast({
            title: 'Signed Out',
            description: 'You have been logged out.',
        });
    };

    if (!isConnected) return null;

    if (isAuthConnected) {
        return (
            <Button variant="ghost" onClick={handleSignOut}>
                Sign Out
            </Button>
        );
    }

    return (
        <Button onClick={handleSignIn} disabled={isLoading} variant="secondary">
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
        </Button>
    );
}

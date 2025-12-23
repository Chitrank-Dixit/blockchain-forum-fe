import { Link } from 'react-router-dom';
// import { useAuthStore } from '../stores/authStore';
import { useUIStore } from '../stores/uiStore';
import { Button } from './ui/button';

import { Search, Sun, Moon } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { SignInButton } from './SignInButton';

export default function Header() {
    const { isDarkMode, toggleDarkMode } = useUIStore();

    // Custom connect button handling or use RainbowKit's directly
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link to="/" className="flex items-center space-x-2">
                        <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                            BlockForum
                        </span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link to="/" className="transition-colors hover:text-foreground/80 text-foreground/60 hover:underline">
                            Home
                        </Link>
                        <Link to="/create" className="transition-colors hover:text-foreground/80 text-foreground/60 hover:underline">
                            Create Post
                        </Link>
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <div className="hidden md:flex relative w-64">
                        {/* Search Bar Placeholder */}
                        <Button variant="outline" className="w-full justify-start text-muted-foreground" asChild>
                            <Link to="/search">
                                <Search className="mr-2 h-4 w-4" />
                                Search topics...
                            </Link>
                        </Button>
                    </div>

                    <Button variant="ghost" size="icon" onClick={toggleDarkMode}>
                        {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                    </Button>

                    <SignInButton />
                    <ConnectButton showBalance={false} />

                </div>
            </div>
        </header>
    );
}

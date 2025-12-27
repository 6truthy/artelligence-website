import Link from 'next/link';

export function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-background/60 backdrop-blur-xl">
            <div className="container mx-auto flex h-16 items-center justify-between px-6">
                <Link
                    href="/"
                    className="text-xl font-bold tracking-tighter text-foreground hover:opacity-80 transition-opacity"
                >
                    ARTELLIGENCE
                </Link>
                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/#product" className="text-sm font-medium text-white/70 transition-colors hover:text-accent">
                        Sleep Totem
                    </Link>
                    <Link href="/privacy" className="text-sm font-medium text-white/70 transition-colors hover:text-accent">
                        Privacy
                    </Link>
                    <Link href="/support" className="text-sm font-medium text-white/70 transition-colors hover:text-accent">
                        Support
                    </Link>
                </nav>
            </div>
        </header>
    );
}

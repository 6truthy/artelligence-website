import Link from 'next/link';

export function Footer() {
    return (
        <footer className="border-t border-white/5 bg-black/20 py-12 text-white/60">
            <div className="container mx-auto px-6">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <span className="text-lg font-bold text-white tracking-tight">ARTELLIGENCE</span>
                        <p className="text-sm">
                            © {new Date().getFullYear()} Artelligence Limited. Registered in Cayman Islands.
                        </p>
                    </div>
                    <nav className="flex gap-6 text-sm">
                        <Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
                        <Link href="/support" className="hover:text-accent transition-colors">Support</Link>
                    </nav>
                </div>
            </div>
        </footer>
    );
}

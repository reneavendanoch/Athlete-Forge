import Link from "next/link";

export function SiteFooter() {
    return (
        <footer className="py-12 border-t bg-muted">
            <div className="container px-4 mx-auto text-center">
                <div className="mb-6 flex justify-center gap-6 text-sm text-muted-foreground font-medium">
                    <Link href="#" className="hover:text-foreground">About</Link>
                    <Link href="#" className="hover:text-foreground">Contact</Link>
                    <Link href="#" className="hover:text-foreground">Sell Your Talent</Link>
                    <Link href="#" className="hover:text-foreground">Privacy</Link>
                    <Link href="#" className="hover:text-foreground">Terms</Link>
                </div>
                <p className="text-sm text-muted-foreground">© 2025 AthleteForge. #1 Global Marketplace.</p>
            </div>
        </footer>
    );
}

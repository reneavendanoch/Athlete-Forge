import { Flag, Trophy, Globe } from "lucide-react";
import Link from "next/link";

export default async function FederationProfile({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
            <div className="max-w-md w-full bg-card border rounded-2xl p-8 text-center space-y-6">
                <div className="w-24 h-24 mx-auto bg-blue-600/10 rounded-full flex items-center justify-center border-4 border-background shadow-lg">
                    <Globe className="w-10 h-10 text-blue-600" />
                </div>

                <div>
                    <div className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">Federation</div>
                    <h1 className="text-3xl font-bold mb-2 capitalize">{slug.replace('-', ' ')}</h1>
                    <p className="text-muted-foreground">National Governing Body</p>
                </div>

                <div className="p-4 bg-muted/30 rounded-xl border text-sm">
                    This is a placeholder for the Federation profile page.
                    <br />
                    Tournaments, rankings, and affiliated clubs would appear here.
                </div>

                <Link href="/athlete/sarahj_volley" className="inline-block text-primary hover:underline font-medium">
                    ← Back to Athlete Profile
                </Link>
            </div>
        </div>
    );
}

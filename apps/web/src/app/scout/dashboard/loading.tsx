export default function Loading() {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
            <div className="flex flex-col items-center gap-4">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
                <p className="text-sm font-bold text-muted-foreground animate-pulse">
                    Accessing Command Center...
                </p>
            </div>
        </div>
    );
}

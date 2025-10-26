import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
    return (
        <div className="flex min-h-[80vh] flex-col items-center justify-center space-y-8 text-center">
            <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
                    Next.js Starter by Drix Ponteres
                </h1>
                <p className="mx-auto max-w-[700px] text-lg text-muted-foreground">
                    Built with TypeScript, Tailwind, and shadcn/ui
                </p>
            </div>
            <div className="flex gap-4">
                <Button asChild size="lg">
                    <Link href="/about">Learn More</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                    <Link
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View on GitHub
                    </Link>
                </Button>
            </div>
        </div>
    );
}

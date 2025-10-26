import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function About() {
    return (
        <div className="mx-auto max-w-4xl">
            <div className="mb-8">
                <Button variant="ghost" asChild>
                    <Link href="/">← Back to Home</Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>About This Project</CardTitle>
                    <CardDescription>
                        A modern, production-ready Next.js starter template
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                        This starter template is built with the latest versions
                        of Next.js, TypeScript, and Tailwind CSS, integrated
                        with shadcn/ui components for a beautiful, modern UI.
                    </p>
                    <div className="space-y-2">
                        <h3 className="text-lg font-semibold">Features:</h3>
                        <ul className="ml-6 list-disc space-y-2 text-sm text-muted-foreground">
                            <li>Next.js 16 with App Router</li>
                            <li>TypeScript for type safety</li>
                            <li>Tailwind CSS for styling</li>
                            <li>shadcn/ui component library</li>
                            <li>Inter font from Google Fonts</li>
                            <li>Absolute imports with @/*</li>
                            <li>ESLint + Prettier configured</li>
                            <li>Ready for Vercel deployment</li>
                        </ul>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

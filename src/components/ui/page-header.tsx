import { cn } from "@/lib/utils";
import Link from "next/link";

interface PageHeaderProps {
    title: string;
    description?: string;
    breadcrumbs?: { label: string; href?: string }[];
    className?: string;
}

export function PageHeader({ title, description, breadcrumbs, className }: PageHeaderProps) {
    return (
        <div className={cn("relative bg-slate-900 text-white overflow-hidden", className)}>
            {/* Background Pattern */}
            <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                    backgroundImage: "url('/assets/breadcrumb-bg.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 to-slate-900/80 pointer-events-none" />

            <div className="container relative z-10 mx-auto px-4 py-12 md:py-16">
                {breadcrumbs && (
                    <nav className="flex items-center text-sm text-slate-300 mb-4 space-x-2">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        {breadcrumbs.map((crumb, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <span>/</span>
                                {crumb.href ? (
                                    <Link href={crumb.href} className="hover:text-white transition-colors">
                                        {crumb.label}
                                    </Link>
                                ) : (
                                    <span className="text-white font-medium">{crumb.label}</span>
                                )}
                            </div>
                        ))}
                    </nav>
                )}

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
                    {title}
                </h1>

                {description && (
                    <p className="text-lg text-slate-300 max-w-2xl">
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}

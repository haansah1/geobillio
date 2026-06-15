"use client";

import { useAuthStore } from "@/lib/auth";
import { BarChart3, LayoutDashboard, LogOut, Package, Settings, ShoppingCart, Wrench } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { user, logout, isAuthenticated } = useAuthStore();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setMounted(true);
        if (!isAuthenticated || user?.role !== 'ADMIN') {
            // Ideally redirect to login, but for now we might let it pass or redirect
            // router.push("/login");
        }
    }, [isAuthenticated, user, router]);

    if (!mounted) return null;

    if (!isAuthenticated || user?.role !== 'ADMIN') {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
                <p className="mb-4">You need to be logged in as an Admin to view this page.</p>
                <Button asChild>
                    <Link href="/login">Go to Login</Link>
                </Button>
            </div>
        );
    }

    const navItems = [
        { name: "Overview", href: "/admin", icon: LayoutDashboard },
        { name: "Products", href: "/admin/products", icon: Package },
        { name: "Services", href: "/admin/services", icon: Wrench },
        { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
        { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
        { name: "Settings", href: "/admin/settings", icon: Settings },
    ];

    return (
        <div className="grid min-h-screen w-full lg:grid-cols-[280px_1fr]">
            {/* Sidebar */}
            <div className="hidden border-r bg-slate-900 text-white lg:block">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-[60px] items-center border-b border-slate-800 px-6">
                        <Link className="flex items-center gap-2 font-semibold" href="/admin">
                            <span className="text-xl font-bold text-white">GeoBillio Admin</span>
                        </Link>
                    </div>
                    <div className="flex-1 overflow-auto py-2">
                        <nav className="grid items-start px-4 text-sm font-medium">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`flex items-center gap-3 rounded-lg px-3 py-2 transition-all hover:text-primary ${isActive ? 'bg-slate-800 text-primary' : 'text-slate-400'}`}
                                    >
                                        <item.icon className="h-4 w-4" />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>
                    <div className="mt-auto p-4 border-t border-slate-800">
                        <div className="flex items-center gap-3 px-3 py-2 mb-2">
                            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-xs">
                                {user.name.charAt(0)}
                            </div>
                            <div>
                                <p className="text-sm font-medium">{user.name}</p>
                                <p className="text-xs text-slate-400">{user.email}</p>
                            </div>
                        </div>
                        <Button
                            variant="destructive"
                            className="w-full justify-start mt-2"
                            onClick={() => {
                                logout();
                                router.push("/login");
                            }}
                        >
                            <LogOut className="mr-2 h-4 w-4" /> Log Out
                        </Button>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex flex-col">
                <header className="flex h-14 lg:h-[60px] items-center gap-4 border-b bg-slate-100/40 px-6 lg:hidden">
                    <Link className="flex items-center gap-2 font-semibold" href="#">
                        <span>GeoBillio Admin</span>
                    </Link>
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-slate-50/50">
                    {children}
                </main>
            </div>
        </div>
    );
}

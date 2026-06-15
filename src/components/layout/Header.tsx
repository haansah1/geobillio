import Link from "next/link";
import {
    Search, ShoppingCart, Heart, User, Menu, X,
    Home, ShoppingBag, Wrench, Briefcase, Info,
    HelpCircle, Phone, MessageSquare, Mail, Settings,
    ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Sheet, SheetContent, SheetTrigger, SheetClose,
    SheetHeader, SheetTitle
} from "@/components/ui/sheet";
import { CartBadge } from "./CartBadge";
import { WishlistBadge } from "./WishlistBadge";
import { AuthButton } from "./AuthButton";

export function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto flex h-20 items-center justify-between px-4">
                {/* Mobile Menu & Logo */}
                <div className="flex items-center gap-4 md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="p-0 border-none w-[320px] flex flex-col h-full overflow-hidden" showCloseButton={false}>
                            {/* Sidebar Header */}
                            <div className="flex items-center justify-between p-6 pb-4">
                                <div className="flex items-center gap-3">
                                    
                                    <span className="text-xl font-bold tracking-tight text-[#111827]">GEOBILLIO</span>
                                </div>
                                <SheetClose asChild>
                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-blue-50 text-slate-400 hover:bg-blue-100 transition-colors">
                                        <X className="h-5 w-5" />
                                    </Button>
                                </SheetClose>
                            </div>

                            <div className="flex-1 overflow-y-auto px-2">
                                {/* Main Menu */}
                                <div className="mt-6 mb-8">
                                    <div className="px-4 text-[10px] font-bold tracking-[0.15em] text-slate-400 uppercase mb-4">
                                        MAIN MENU
                                    </div>
                                    <nav className="flex flex-col gap-1">
                                        <Link href="/" className="flex items-center gap-4 px-4 py-3 bg-[#1D56D1] text-white rounded-xl shadow-[0_4px_12px_rgba(29,86,209,0.3)] transition-all">
                                            <div className="h-6 w-6 flex items-center justify-center">
                                                <Home className="h-5 w-5 fill-white" />
                                            </div>
                                            <span className="font-medium text-sm">Home</span>
                                        </Link>
                                        <Link href="/products" className="flex items-center gap-4 px-4 py-3 text-[#111827] hover:bg-slate-50 rounded-xl transition-all">
                                            <div className="h-6 w-6 flex items-center justify-center text-slate-600">
                                                <ShoppingBag className="h-5 w-5" />
                                            </div>
                                            <span className="font-medium text-sm">Shop Materials</span>
                                        </Link>
                                        <Link href="/services" className="flex items-center gap-4 px-4 py-3 text-[#111827] hover:bg-slate-50 rounded-xl transition-all">
                                            <div className="h-6 w-6 flex items-center justify-center text-slate-600">
                                                <Wrench className="h-5 w-5" />
                                            </div>
                                            <span className="font-medium text-sm">Hire Services</span>
                                        </Link>
                                        <Link href="/portfolio" className="flex items-center gap-4 px-4 py-3 text-[#111827] hover:bg-slate-50 rounded-xl transition-all">
                                            <div className="h-6 w-6 flex items-center justify-center text-slate-600">
                                                <Briefcase className="h-5 w-5" />
                                            </div>
                                            <span className="font-medium text-sm">Portfolio</span>
                                        </Link>
                                        <Link href="/about" className="flex items-center gap-4 px-4 py-3 text-[#111827] hover:bg-slate-50 rounded-xl transition-all">
                                            <div className="h-6 w-6 flex items-center justify-center text-slate-600">
                                                <Info className="h-5 w-5" />
                                            </div>
                                            <span className="font-medium text-sm">About Us</span>
                                        </Link>
                                        <Link href="/contact" className="flex items-center gap-4 px-4 py-3 text-[#111827] hover:bg-slate-50 rounded-xl transition-all">
                                            <div className="h-6 w-6 flex items-center justify-center text-slate-600">
                                                <HelpCircle className="h-5 w-5" />
                                            </div>
                                            <span className="font-medium text-sm">Contact</span>
                                        </Link>
                                    </nav>
                                </div>

                                {/* Support & Help */}
                                <div className="mb-8">
                                    <div className="px-4 text-[10px] font-bold tracking-[0.15em] text-slate-400 uppercase mb-4">
                                        SUPPORT & HELP
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        <Link href="tel:+1234567890" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all group">
                                            <div className="flex items-center gap-4">
                                                <div className="h-11 w-11 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                                                    <Phone className="h-5 w-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-[#111827]">Phone</span>
                                                    <span className="text-xs text-slate-400">+233 240 176 441</span>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                                        </Link>
                                        <Link href="https://wa.me/message/S4PWDHVTN2SEB1" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all group">
                                            <div className="flex items-center gap-4">
                                                <div className="h-11 w-11 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                                                    <MessageSquare className="h-5 w-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-[#111827]">WhatsApp</span>
                                                    <span className="text-xs text-slate-400">Instant Chat</span>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                                        </Link>
                                        <Link href="mailto:support@geobillio.com" className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all group">
                                            <div className="flex items-center gap-4">
                                                <div className="h-11 w-11 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                                                    <Mail className="h-5 w-5" />
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="text-sm font-bold text-[#111827]">Email</span>
                                                    <span className="text-xs text-slate-400">support@geobillio.com</span>
                                                </div>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-slate-300 group-hover:text-slate-500 transition-colors" />
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Sidebar Footer */}
                            <div className="mt-auto border-t border-slate-50 p-6 flex items-center justify-between">
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-[#111827]">GeoBillio App</span>
                                    <span className="text-[10px] font-bold text-slate-300 tracking-wider">VERSION 2.4.0</span>
                                </div>
                                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full bg-slate-50 text-slate-400 hover:bg-slate-100 transition-colors">
                                    <Settings className="h-5 w-5" />
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-xl font-bold text-primary">GeoBillio</span>
                    </Link>
                </div>

                {/* Desktop Logo */}
                <div className="hidden md:flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-primary">GeoBillio</span>
                    </Link>
                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-6 ml-8 text-sm font-medium text-muted-foreground">
                        <Link href="/products" className="hover:text-primary transition-colors">Materials</Link>
                        <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
                        <Link href="/portfolio" className="hover:text-primary transition-colors">Portfolio</Link>
                    </nav>
                </div>

                {/* Search Bar (Desktop & Tablet) */}
                <div className="hidden md:flex items-center max-w-md w-full mx-4">
                    <div className="relative w-full">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search materials, tools, or services..."
                            className="w-full bg-slate-50 pl-9 focus-visible:ring-primary"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                    {/* Mobile Search Trigger (Optional, if space needed) */}
                    <Button variant="ghost" size="icon" className="md:hidden">
                        <Search className="h-5 w-5" />
                    </Button>

                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative" asChild>
                        <Link href="/wishlist">
                            <Heart className="h-5 w-5" />
                            <WishlistBadge />
                            <span className="sr-only">Wishlist</span>
                        </Link>
                    </Button>

                    <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary relative" asChild>
                        <Link href="/cart">
                            <ShoppingCart className="h-5 w-5" />
                            <CartBadge />
                            <span className="sr-only">Cart</span>
                        </Link>
                    </Button>

                    <AuthButton />
                </div>
            </div>
        </header>
    );
}


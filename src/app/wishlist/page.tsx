"use client";

import { useWishlistStore } from "@/lib/store";
import { PageHeader } from "@/components/ui/page-header";
import { FeaturedProductCard } from "@/components/features/FeaturedProductCard";
import { Button } from "@/components/ui/button";
import { Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function WishlistPage() {
    const { items } = useWishlistStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="min-h-screen bg-slate-50">
                <PageHeader
                    title="Your Wishlist"
                    description="Items you've saved for later."
                    breadcrumbs={[{ label: "Wishlist" }]}
                />
                <div className="container mx-auto px-4 py-16 flex justify-center">
                    <div className="animate-pulse flex flex-col items-center">
                        <div className="h-12 w-12 bg-slate-200 rounded-full mb-4"></div>
                        <div className="h-4 w-48 bg-slate-200 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50">
            <PageHeader
                title="Your Wishlist"
                description="Items you've saved for later."
                breadcrumbs={[{ label: "Wishlist" }]}
            />

            <div className="container mx-auto px-4 py-12">
                {items.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {items.map((product) => (
                            <FeaturedProductCard
                                key={product.id}
                                product={{
                                    ...product,
                                    reviews: product.reviews.toString(),
                                    badge: product.badge as any,
                                }}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-dashed border-slate-300 shadow-sm px-6">
                        <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center mb-6">
                            <Heart className="h-10 w-10 text-slate-300" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-2">Your wishlist is empty</h2>
                        <p className="text-slate-500 max-w-md mb-8">
                            Looks like you haven't added anything to your wishlist yet.
                            Browse our products and save your favorites here!
                        </p>
                        <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                            <Link href="/products" className="flex items-center gap-2">
                                <ShoppingBag className="h-5 w-5" />
                                Start Shopping
                            </Link>
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}

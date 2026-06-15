import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "./AddToCartButton";
import { Product } from "@/lib/types";
import { useWishlistStore } from "@/lib/store";

export interface FeaturedProduct {
    id: string;
    name: string;
    category: string;
    price: number;
    originalPrice?: number;
    unit?: string;
    image: string;
    rating: number;
    reviews: string; // e.g., "1.2k reviews"
    badge?: "BESTSELLER" | "NEW" | "SALE";
}

interface FeaturedProductCardProps {
    product: FeaturedProduct;
}

export function FeaturedProductCard({ product }: FeaturedProductCardProps) {
    const { toggleItem, isInWishlist } = useWishlistStore();
    const isFavorite = isInWishlist(product.id);

    // Map FeaturedProduct to the Product type expected by AddToCartButton
    const cartProduct: Product = {
        id: product.id,
        name: product.name,
        category: product.category,
        price: product.price,
        image: product.image,
        rating: product.rating,
        reviews: parseInt(product.reviews) || 0,
        inStock: true, // Featured products are typically in stock
    };

    return (
        <div className="group flex flex-col bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300 relative h-full">
            {/* Image Container */}
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden shrink-0">
                <Link href={`/products/${product.id}`}>
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </Link>

                {/* Wishlist Toggle Button */}
                <button
                    onClick={() => toggleItem(cartProduct)}
                    className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-slate-100 text-slate-400 hover:text-red-500 hover:bg-white transition-all duration-200 shadow-sm"
                    aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
                >
                    <Heart className={`h-4 w-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                </button>

                {product.badge && (
                    <div className="absolute top-3 left-3">
                        <Badge className={`rounded-sm font-semibold tracking-wide text-[10px] px-2 py-0.5 ${product.badge === 'BESTSELLER' ? 'bg-red-500 hover:bg-red-600 border-transparent text-white' : 'bg-blue-500 hover:bg-blue-600 border-transparent text-white'}`}>
                            {product.badge}
                        </Badge>
                    </div>
                )}
            </div>

            {/* Content Container */}
            <div className="flex flex-col flex-grow p-4 md:p-5 h-[calc(100%-180px)]">
                <span className="text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1.5 shrink-0">
                    {product.category}
                </span>

                <h3 className="font-semibold text-slate-900 text-[15px] leading-tight mb-2 line-clamp-2 min-h-[42px] flex items-start" title={product.name}>
                    <Link href={`/products/${product.id}`} className="hover:text-blue-600 transition-colors">
                        {product.name}
                    </Link>
                </h3>

                <div className="flex items-center gap-1.5 mb-4 shrink-0">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-bold text-slate-900">{product.rating.toFixed(1)}</span>
                    <span className="text-xs text-slate-400">({product.reviews})</span>
                </div>

                <div className="mt-auto flex items-end justify-between pt-2">
                    <div className="flex flex-col min-h-[44px] justify-end">
                        {product.originalPrice ? (
                            <span className="text-xs text-slate-400 line-through mb-0.5">
                                GHS {product.originalPrice.toFixed(2)}
                            </span>
                        ) : (
                            <div className="h-[18px]" /> /* Placeholder for consistent height */
                        )}
                        <div className="flex items-baseline gap-1">
                            <span className="font-bold text-lg text-blue-600 tracking-tight">
                                GHS {product.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                            {product.unit && (
                                <span className="text-xs text-slate-400">{product.unit}</span>
                            )}
                        </div>
                    </div>

                    <AddToCartButton
                        product={cartProduct}
                        size="icon"
                        showIcon={false}
                        className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg p-2.5 h-auto w-auto min-w-[44px] transition-colors shadow-sm flex items-center justify-center"
                    >
                        <ShoppingCart className="h-5 w-5" />
                    </AddToCartButton>
                </div>
            </div>
        </div>
    );
}

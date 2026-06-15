import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { AddToCartButton } from "./AddToCartButton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Product } from "@/lib/types";
import { useWishlistStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { toggleItem, isInWishlist } = useWishlistStore();
    const isFavorite = isInWishlist(product.id);

    return (
        <Card className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
            <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
                <Link href={`/products/${product.id}`} className="block w-full h-full">
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                    </div>
                </Link>

                {product.badge && (
                    <Badge className="absolute top-3 left-3 bg-red-500 hover:bg-red-600">
                        {product.badge}
                    </Badge>
                )}

                <Button
                    size="icon"
                    variant="secondary"
                    className={cn(
                        "absolute top-3 right-3 h-8 w-8 rounded-full transition-all duration-200",
                        isFavorite ? "opacity-100 text-red-500 bg-white" : "opacity-0 group-hover:opacity-100 text-slate-600"
                    )}
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleItem(product);
                    }}
                >
                    <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
                    <span className="sr-only">Add to wishlist</span>
                </Button>
            </div>

            <CardContent className="p-4">
                <div className="text-xs text-muted-foreground mb-1">{product.category}</div>
                <h3 className="font-semibold text-lg leading-tight mb-2 truncate" title={product.name}>
                    <Link href={`/products/${product.id}`} className="hover:underline">
                        {product.name}
                    </Link>
                </h3>

                <div className="flex items-center gap-1 mb-3">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="font-bold text-lg">GH₵ {product.price.toFixed(2)}</div>
                    {!product.inStock && <span className="text-xs text-red-500 font-medium">Out of Stock</span>}
                </div>
            </CardContent>

            <CardFooter className="p-4 pt-0">
                <AddToCartButton product={product} className="w-full" />
            </CardFooter>
        </Card>
    );
}

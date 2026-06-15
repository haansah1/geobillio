"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/store";
import { Heart, Minus, Plus, Share2, ShoppingCart } from "lucide-react";
import { useState } from "react";

interface ProductActionsProps {
    product: Product;
}

export function ProductActions({ product }: ProductActionsProps) {
    const [quantity, setQuantity] = useState(1);
    const addItem = useCartStore((state) => state.addItem);
    const [isAdded, setIsAdded] = useState(false);

    const increment = () => setQuantity((q) => q + 1);
    const decrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

    const handleAddToCart = () => {
        addItem(product, quantity);
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <div className="pt-4 space-y-4">
            <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-none"
                        onClick={decrement}
                        disabled={quantity <= 1}
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-10 w-10 rounded-none"
                        onClick={increment}
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
                <div className="text-sm text-muted-foreground">
                    Minimum Order: 1 unit
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <Button
                    size="lg"
                    className="flex-1 gap-2 h-12 text-base"
                    onClick={handleAddToCart}
                    disabled={!product.inStock || isAdded}
                >
                    {isAdded ? (
                        "Added to Cart!"
                    ) : (
                        <>
                            <ShoppingCart className="h-5 w-5" /> Add to Cart
                        </>
                    )}
                </Button>
                <Button size="lg" variant="outline" className="h-12 w-12 px-0">
                    <Heart className="h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="h-12 w-12 px-0">
                    <Share2 className="h-5 w-5" />
                </Button>
            </div>
        </div>
    );
}

"use client";

import { Button } from "@/components/ui/button";
import { Product } from "@/lib/types";
import { useCartStore } from "@/lib/store";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

interface AddToCartButtonProps {
    product: Product;
    quantity?: number;
    showIcon?: boolean;
    className?: string;
    size?: "default" | "sm" | "lg" | "icon";
    children?: React.ReactNode;
}

export function AddToCartButton({
    product,
    quantity = 1,
    showIcon = true,
    className,
    size = "default",
    children
}: AddToCartButtonProps) {
    const addItem = useCartStore((state) => state.addItem);
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation if inside a link
        addItem(product, quantity);

        // Simple visual feedback
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 2000);
    };

    return (
        <Button
            className={className}
            size={size}
            disabled={!product.inStock || isAdded}
            onClick={handleAddToCart}
        >
            {showIcon && <ShoppingCart className="mr-2 h-4 w-4" />}
            {isAdded ? "Added!" : (children || "Add to Cart")}
        </Button>
    );
}

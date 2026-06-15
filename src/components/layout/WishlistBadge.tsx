"use client";

import { useWishlistStore } from "@/lib/store";
import { useEffect, useState } from "react";

export function WishlistBadge() {
    const itemCount = useWishlistStore((state) => state.getItemCount());
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || itemCount === 0) return null;

    return (
        <span className="absolute -top-1 -right-1 h-4 min-w-[16px] px-1 rounded-full bg-red-600 text-[10px] font-bold text-white flex items-center justify-center">
            {itemCount > 99 ? '99+' : itemCount}
        </span>
    );
}

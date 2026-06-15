"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FeaturedProductCard, FeaturedProduct } from "./FeaturedProductCard";

interface FeaturedProductListProps {
    products: FeaturedProduct[];
}

export function FeaturedProductList({ products }: FeaturedProductListProps) {
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const container = scrollContainerRef.current;
            const scrollAmount = container.clientWidth * 0.8;
            container.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth"
            });
        }
    };

    return (
        <div className="relative group">
            {/* Scroll Buttons */}
            <div className="absolute top-1/2 -left-4 -translate-y-1/2 z-10 hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => scroll("left")}
                    className="h-10 w-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-md"
                >
                    <ChevronLeft className="h-5 w-5" />
                </button>
            </div>

            <div className="absolute top-1/2 -right-4 -translate-y-1/2 z-10 hidden md:block opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => scroll("right")}
                    className="h-10 w-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all shadow-md"
                >
                    <ChevronRight className="h-5 w-5" />
                </button>
            </div>

            {/* Scrollable Container */}
            <div
                ref={scrollContainerRef}
                className="flex items-stretch overflow-x-auto gap-6 pb-8 scrollbar-hide snap-x snap-mandatory cursor-grab active:cursor-grabbing"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {products.map((product) => (
                    <div key={product.id} className="flex flex-none w-[280px] md:w-[320px] lg:w-[calc(25%-18px)] snap-start h-full">
                        <FeaturedProductCard product={product} />
                    </div>
                ))}
            </div>
        </div>
    );
}

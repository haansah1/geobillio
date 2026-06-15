"use client";

import { ProductCard } from "@/components/features/ProductCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SlidersHorizontal } from "lucide-react";
import { Product } from "@/lib/types";
import { useState } from "react";
import { Category } from "@prisma/client";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Slider } from "@/components/ui/slider";

interface ProductsClientProps {
    products: Product[];
    categories: Category[];
}

export function ProductsClient({ products, categories }: ProductsClientProps) {
    const maxProductPrice = Math.max(5000, ...products.map(p => p.price));

    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<number[]>([0, maxProductPrice]);

    const handleCategoryToggle = (categoryId: string) => {
        setSelectedCategories(prev =>
            prev.includes(categoryId)
                ? prev.filter(id => id !== categoryId)
                : [...prev, categoryId]
        );
    };

    const filteredProducts = products.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());

        // Since the UI Product type expects `categoryId` now, let's assume filtering by name if categoryId isn't there, 
        // but wait, Product type has `categoryId` from my previous edit. Let's filter by the category name to be safe since `categories` has `.name`.
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.some(catId => {
            const cat = categories.find(c => c.id === catId);
            return cat && cat.name === product.category;
        });

        // If the upper slider is at the absolute max, we can treat it as "no upper bound" for safety
        const isAtMaxBound = priceRange[1] >= maxProductPrice;
        const matchesPrice = product.price >= priceRange[0] && (isAtMaxBound || product.price <= priceRange[1]);

        return matchesSearch && matchesCategory && matchesPrice;
    });

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 shrink-0 space-y-8">
                    <div className="flex items-center justify-between md:hidden mb-4">
                        <h2 className="font-bold text-lg">Filters</h2>
                        <Button variant="outline" size="sm"><SlidersHorizontal className="h-4 w-4 mr-2" /> Filter</Button>
                    </div>

                    <div className="hidden md:block space-y-6">
                        <div>
                            <h3 className="font-semibold mb-3 text-sm">Categories</h3>
                            <div className="space-y-2">
                                {categories.map((cat) => (
                                    <div key={cat.id} className="flex items-center space-x-2">
                                        <Checkbox
                                            id={`cat-${cat.id}`}
                                            checked={selectedCategories.includes(cat.id)}
                                            onCheckedChange={() => handleCategoryToggle(cat.id)}
                                        />
                                        <Label htmlFor={`cat-${cat.id}`} className="text-sm font-normal cursor-pointer">
                                            {cat.name}
                                        </Label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3 text-sm">Price Range</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between text-sm font-medium">
                                    <span>GH₵ {priceRange[0]}</span>
                                    <span>GH₵ {priceRange[1]}{priceRange[1] >= maxProductPrice ? '+' : ''}</span>
                                </div>
                                <Slider
                                    min={0}
                                    max={maxProductPrice}
                                    step={50}
                                    value={priceRange}
                                    onValueChange={setPriceRange}
                                    className="w-full"
                                />
                            </div>
                        </div>

                        <div>
                            <h3 className="font-semibold mb-3 text-sm">Availability</h3>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="instock" defaultChecked />
                                <Label htmlFor="instock" className="text-sm font-normal cursor-pointer">In Stock Only</Label>
                            </div>
                        </div>

                        <Button
                            className="w-full"
                            variant="outline"
                            onClick={() => {
                                setSelectedCategories([]);
                                setSearchTerm("");
                                setPriceRange([0, maxProductPrice]);
                            }}
                        >
                            Clear Filters
                        </Button>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="flex-1 space-y-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <h1 className="text-2xl font-bold">Building Materials</h1>
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search products..."
                                className="pl-9"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-muted-foreground text-sm">{filteredProducts.length} Results</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredProducts.length > 0 ? (
                            filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))
                        ) : (
                            <div className="col-span-full py-12 text-center text-muted-foreground">
                                No products found matching your criteria.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { prisma } from "@/lib/db";
import { Product } from "@/lib/types";
import { ArrowLeft, Check, Heart, Minus, Plus, Share2, ShoppingCart, Star } from "lucide-react";
import { ProductActions } from "@/components/features/ProductActions";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

interface PageProps {
    params: {
        id: string;
    };
}

// In Next.js 15+, params is a Promise. For Next.js 14, it's an object. 
// Adapting for general compatibility if strict types are on.
export default async function ProductDetailPage({ params }: any) {
    const { id } = await params;

    // Fetch product from database
    const dbProduct = await prisma.product.findUnique({
        where: { id: id },
        include: { category: true }
    });

    if (!dbProduct) {
        notFound();
    }

    // Map to UI Product type
    const product: Product = {
        id: dbProduct.id,
        name: dbProduct.name,
        category: dbProduct.category?.name || "Building Materials",
        price: Number(dbProduct.price),
        image: dbProduct.images[0] || "/assets/cement.png",
        rating: 0,
        reviews: 0,
        inStock: dbProduct.stock > 0,
        badge: dbProduct.stock < 10 ? 'Low Stock' : undefined,
    };

    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb / Back */}
            <div className="mb-6">
                <Link href="/products" className="text-sm text-muted-foreground hover:text-primary flex items-center">
                    <ArrowLeft className="h-4 w-4 mr-1" /> Back to Materials
                </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
                {/* Product Images (Placeholder) */}
                <div className="space-y-4">
                    <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden flex items-center justify-center border relative">
                        {product.image ? (
                            <Image src={product.image} alt={product.name} fill className="object-cover" />
                        ) : (
                            <div className="text-center p-8 text-slate-400">
                                <span className="block mb-2 text-xl">Main Image</span>
                                <span className="font-medium text-slate-500">{product.name}</span>
                            </div>
                        )}
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="aspect-square bg-slate-100 rounded-md cursor-pointer hover:ring-2 ring-primary transition-all"></div>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="flex flex-col">
                    <div className="border-b pb-6 mb-6">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-primary font-medium">{product.category}</span>
                            {product.inStock ? (
                                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">In Stock</Badge>
                            ) : (
                                <Badge variant="destructive">Out of Stock</Badge>
                            )}
                        </div>

                        <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>

                        <div className="flex items-center gap-4 text-sm mb-6">
                            <div className="flex items-center text-amber-500">
                                <Star className="h-4 w-4 fill-current" />
                                <span className="ml-1 font-bold text-foreground">{product.rating}</span>
                            </div>
                            <span className="text-muted-foreground">|</span>
                            <span className="text-muted-foreground">{product.reviews} Reviews</span>
                            <span className="text-muted-foreground">|</span>
                            <span className="text-muted-foreground">SKU: GEO-{product.id}00{product.id}</span>
                        </div>

                        <div className="text-3xl font-bold">
                            GH₵ {product.price.toFixed(2)}
                            <span className="text-sm font-normal text-muted-foreground ml-2">/ unit</span>
                        </div>
                    </div>

                    <div className="space-y-6 flex-1">
                        <div className="prose prose-sm text-muted-foreground">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                            </p>
                            <ul className="list-disc pl-4 space-y-1 mt-4">
                                <li>High quality material</li>
                                <li>Durable and long-lasting</li>
                                <li>Suitable for Ghana's weather conditions</li>
                            </ul>
                        </div>

                        <ProductActions product={product} />
                    </div>

                    <div className="mt-8 bg-slate-50 p-4 rounded-lg space-y-2">
                        <div className="flex items-center text-sm gap-2">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>Secure payment via Mobile Money or Card</span>
                        </div>
                        <div className="flex items-center text-sm gap-2">
                            <Check className="h-4 w-4 text-green-600" />
                            <span>Fast delivery within Accra (24-48 hours)</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

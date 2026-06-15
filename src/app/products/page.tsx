import { prisma } from "@/lib/db";
import { ProductsClient } from "./products-client";
import { Product } from "@/lib/types";
import { PageHeader } from "@/components/ui/page-header";

export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
    const products = await prisma.product.findMany({
        include: {
            category: true,
        }
    });

    const categories = await prisma.category.findMany();

    // Transform Prisma data to match the app's Product interface
    const mappedProducts: Product[] = products.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category?.name || "Uncategorized",
        price: Number(p.price),
        image: p.images[0] || "/assets/cement.png", // Fallback image
        rating: 0, // Default rating as DB has no ratings yet
        reviews: 0,
        inStock: p.stock > 0,
        badge: p.stock < 10 ? 'Low Stock' : undefined,
    }));

    return (
        <div className="min-h-screen bg-slate-50">
            <PageHeader
                title="Building Materials"
                description="Browse our wide selection of premium construction supplies."
                breadcrumbs={[{ label: "Products" }]}
            />
            <div className="container mx-auto px-4 py-8">
                <ProductsClient products={mappedProducts} categories={categories} />
            </div>
        </div>
    );
}

import { prisma } from "@/lib/db";
import { FeaturedProduct } from "./FeaturedProductCard";
import { FeaturedProductList } from "./FeaturedProductList";

export async function FeaturedMaterials() {
    const dbProducts = await prisma.product.findMany({
        take: 8, // Increased count to make it scrollable
        include: {
            category: true,
            reviews: true
        }
    });

    const featuredMaterials: FeaturedProduct[] = dbProducts.map((p) => {
        const avgRating = p.reviews.length > 0
            ? p.reviews.reduce((acc, r) => acc + r.rating, 0) / p.reviews.length
            : 0;

        return {
            id: p.id,
            name: p.name,
            category: p.category?.name?.toUpperCase() || "MATERIALS",
            price: Number(p.price),
            image: p.images[0] || "/assets/cement.png",
            rating: avgRating,
            reviews: `${p.reviews.length} reviews`,
            badge: p.stock < 100 ? "SALE" : undefined,
        };
    });

    return (
        <section className="bg-slate-50/50 py-16 overflow-hidden">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Featured Materials</h2>
                </div>

                <FeaturedProductList products={featuredMaterials} />
            </div>
        </section>
    );
}


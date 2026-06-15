import { prisma } from "@/lib/db";
import { AdminProductsClient } from "./products-client";
import { Product } from "@/lib/types";

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
    const products = await prisma.product.findMany({
        include: {
            category: true,
        },
        orderBy: { createdAt: 'desc' }
    });

    const categories = await prisma.category.findMany();

    const mappedProducts: Product[] = products.map(p => ({
        id: p.id,
        name: p.name,
        category: p.category.name,
        categoryId: p.categoryId,
        price: Number(p.price),
        image: p.images[0] || '/placeholder.jpg',
        rating: 4.5,
        reviews: 0,
        inStock: p.stock > 0,
        stock: p.stock,
        badge: p.stock < 10 ? 'Low Stock' : undefined,
    }));

    return <AdminProductsClient products={mappedProducts} categories={categories} />;
}

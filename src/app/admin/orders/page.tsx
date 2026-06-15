import { prisma } from "@/lib/db";
import { OrdersClient } from "./orders-client";

export const dynamic = 'force-dynamic';

export default async function AdminOrdersPage() {
    const orders = await prisma.order.findMany({
        include: {
            user: true,
        },
        orderBy: {
            createdAt: 'desc',
        },
    });

    // Transform data to avoid serialization issues (Decimal, Date)
    // Although Date is fine in Server Components -> Client Components in newer Next.js if direct prop?
    // But Decimal typically needs conversion.
    const transformedOrders = orders.map(order => ({
        ...order,
        totalAmount: Number(order.totalAmount),
        // Ensure strictly typed for the client component
    }));

    return <OrdersClient orders={transformedOrders} />;
}


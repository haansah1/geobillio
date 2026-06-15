import { prisma } from "@/lib/db";
import { ServicesClient } from "./services-client";

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
    const services = await prisma.service.findMany({
        orderBy: { name: 'asc' }
    });

    // Map to plain objects for client component
    const mappedServices = services.map(s => ({
        id: s.id,
        name: s.name,
        slug: s.slug,
        description: s.description,
        pricingModel: s.pricingModel,
        basePrice: s.basePrice ? Number(s.basePrice) : null,
        imageUrl: s.imageUrl || "/assets/architecture.jpg",
        category: "Professional Services" // Fixed category for now as per public page
    }));

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Services Management</h1>
                <p className="text-muted-foreground">Manage your architectural and construction services.</p>
            </div>

            <ServicesClient services={mappedServices} />
        </div>
    );
}

import { PrismaClient } from '@prisma/client'
import 'dotenv/config'

console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL);

const prisma = new PrismaClient({
    log: ['query', 'info', 'warn', 'error'],
})
if (process.env.DATABASE_URL) {
    console.log("DATABASE_URL length:", process.env.DATABASE_URL.length);
}

async function main() {
    console.log('Seeding database...')

    // Create Categories
    const categories = [
        { name: 'Cement & Aggregates', slug: 'cement-aggregates', imageUrl: '/categories/cement.jpg' },
        { name: 'Iron Rods & Steel', slug: 'iron-rods-steel', imageUrl: '/categories/iron-rods.jpg' },
        { name: 'Electrical', slug: 'electrical', imageUrl: '/categories/electrical.jpg' },
        { name: 'Plumbing', slug: 'plumbing', imageUrl: '/categories/plumbing.jpg' },
        { name: 'Roofing', slug: 'roofing', imageUrl: '/categories/roofing.jpg' },
    ]

    for (const cat of categories) {
        await prisma.category.upsert({
            where: { slug: cat.slug },
            update: {},
            create: cat,
        })
    }

    // Create Services
    const services = [
        {
            name: 'Architectural Design',
            slug: 'architectural-design',
            description: 'Comprehensive architectural services for residential and commercial projects.',
            pricingModel: 'FIXED_PRICE' as const,
            basePrice: 5000,
            imageUrl: '/services/architecture.jpg'
        },
        {
            name: 'Building Construction',
            slug: 'building-construction',
            description: 'End-to-end building construction services.',
            pricingModel: 'PER_SQM' as const,
            basePrice: 800,
            imageUrl: '/services/construction.jpg'
        }
    ]

    for (const service of services) {
        await prisma.service.upsert({
            where: { slug: service.slug },
            update: {},
            create: service,
        })
    }

    await createProducts(prisma, categories)
    await createOrders(prisma)

    console.log('Database seeded successfully!')
}

// Helper to create products
async function createProducts(prisma: PrismaClient, categories: any[]) {
    const cementCat = await prisma.category.findUnique({ where: { slug: 'cement-aggregates' } })
    const ironCat = await prisma.category.findUnique({ where: { slug: 'iron-rods-steel' } })
    const electricalCat = await prisma.category.findUnique({ where: { slug: 'electrical' } })
    const plumbingCat = await prisma.category.findUnique({ where: { slug: 'plumbing' } })
    const roofingCat = await prisma.category.findUnique({ where: { slug: 'roofing' } })

    const products = [
        {
            name: "Ghacem Super Strong 42.5R Cement",
            slug: "ghacem-super-strong-42-5r",
            sku: "GHACM-425R",
            description: "High quality cement for all structural works.",
            price: 88.50,
            stock: 100,
            categoryId: cementCat?.id,
            images: ["/assets/cement.png"]
        },
        {
            name: "12mm High Tensile Iron Rods",
            slug: "12mm-high-tensile-iron-rods",
            sku: "IRON-12MM",
            price: 95.00,
            stock: 500,
            categoryId: ironCat?.id,
            images: ["/assets/iron-rods.png"]
        },
        {
            name: "Nexans 2.5mm House Wire (100m)",
            slug: "nexans-2-5mm-house-wire",
            sku: "NEX-2.5MM",
            price: 350.00,
            stock: 50,
            categoryId: electricalCat?.id,
            images: ["/assets/cables.png"]
        },
        {
            name: "PVC Pressure Pipe 4 inch",
            slug: "pvc-pressure-pipe-4-inch",
            sku: "PVC-4IN",
            price: 45.00,
            stock: 200,
            categoryId: plumbingCat?.id,
            images: ["/products/pipe.jpg"]
        },
        {
            name: "Aluzinc Roofing Sheet (0.45mm)",
            slug: "aluzinc-roofing-sheet-0-45mm",
            sku: "ALU-045",
            price: 110.00,
            stock: 150,
            categoryId: roofingCat?.id,
            images: ["/products/roof.jpg"]
        },
        {
            name: "Generic Spade / Shovel",
            slug: "generic-spade-shovel",
            sku: "TOOL-SPADE",
            price: 35.00,
            stock: 30,
            categoryId: plumbingCat?.id, // Using plumbing/tools broadly or we need a Tools category
            images: ["/products/Shovel.jpg"]
        }
    ]

    for (const p of products) {
        if (p.categoryId) {
            await prisma.product.upsert({
                where: { slug: p.slug },
                update: {},
                create: {
                    name: p.name,
                    slug: p.slug,
                    sku: p.sku,
                    description: p.description,
                    price: p.price,
                    stock: p.stock,
                    categoryId: p.categoryId,
                    images: p.images
                }
            })
        }
    }
}

async function createOrders(prisma: PrismaClient) {
    // Create a dummy user first
    const user = await prisma.user.upsert({
        where: { email: 'customer@example.com' },
        update: {},
        create: {
            email: 'customer@example.com',
            name: 'John Doe',
            passwordHash: 'hashedpassword', // In real app, hash this
            role: 'USER'
        }
    })

    // Create some orders
    const orders = [
        {
            orderNumber: 'GEO-20231025-001',
            userId: user.id,
            totalAmount: 1250.50,
            status: 'DELIVERED',
            paymentStatus: 'PAID',
            address: '123 Main St, Accra',
            items: [
                { productName: 'Ghacem Super Strong 42.5R Cement', quantity: 10, price: 88.50 }
            ]
        },
        {
            orderNumber: 'GEO-20231026-002',
            userId: user.id,
            totalAmount: 450.00,
            status: 'PROCESSING',
            paymentStatus: 'PAID',
            address: '45 Independence Ave, Kumasi',
            items: [
                { productName: 'PVC Pressure Pipe 4 inch', quantity: 10, price: 45.00 }
            ]
        }
    ]

    for (const order of orders) {
        const createdOrder = await prisma.order.upsert({
            where: { orderNumber: order.orderNumber },
            update: {},
            create: {
                orderNumber: order.orderNumber,
                userId: order.userId,
                totalAmount: order.totalAmount,
                status: order.status as any,
                paymentStatus: order.paymentStatus as any,
                address: order.address,
            }
        })

        // Add items
        for (const item of order.items) {
            const product = await prisma.product.findFirst({ where: { name: item.productName } });
            if (product) {
                // Check if item exists to avoid duplicates on re-seed (simplified)
                const existingItem = await prisma.orderItem.findFirst({
                    where: {
                        orderId: createdOrder.id,
                        productId: product.id
                    }
                })

                if (!existingItem) {
                    await prisma.orderItem.create({
                        data: {
                            orderId: createdOrder.id,
                            productId: product.id,
                            quantity: item.quantity,
                            price: item.price
                        }
                    })
                }
            }
        }
    }
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })

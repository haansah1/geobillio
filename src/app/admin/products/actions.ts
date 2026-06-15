'use server'

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const productSchema = z.object({
    name: z.string().min(1, "Name is required"),
    price: z.coerce.number().min(0, "Price must be positive"),
    stock: z.coerce.number().int().min(0, "Stock must be non-negative"),
    categoryId: z.string().min(1, "Category is required"),
});

export async function createProduct(formData: FormData) {
    const rawData = {
        name: formData.get("name"),
        price: formData.get("price"),
        stock: formData.get("stock"),
        categoryId: formData.get("categoryId"),
    };

    const roundedPrice = Number(parseFloat(rawData.price as string).toFixed(2));

    const validatedFields = productSchema.safeParse({
        ...rawData,
        price: roundedPrice,
    });

    if (!validatedFields.success) {
        return { error: "Invalid input", details: validatedFields.error.flatten() };
    }

    const { name, price, stock, categoryId } = validatedFields.data;

    const slug = name.toLowerCase().replace(/ /g, "-").replace(/[^\w-]+/g, "") + "-" + Date.now();
    const sku = "SKU-" + Math.floor(Math.random() * 10000).toString().padStart(4, "0");

    let imageUrl = "/assets/cement.png";
    const imageFile = formData.get("image") as File;

    if (imageFile && imageFile.size > 0) {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
            console.error("Missing Supabase credentials in environment variables.");
            return { error: "Storage configuration is missing. Please check .env" };
        }

        const fileExt = imageFile.name.split('.').pop() || "png";
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from("Products")
            .upload(fileName, imageFile);

        if (uploadError) {
            console.error("Supabase upload error:", uploadError);
            return { error: `Failed to upload image: ${uploadError.message}` };
        }

        const { data: publicUrlData } = supabase.storage
            .from("Products")
            .getPublicUrl(fileName);

        imageUrl = publicUrlData.publicUrl;
    }

    try {
        await prisma.product.create({
            data: {
                name,
                slug,
                sku,
                price,
                stock,
                categoryId,
                images: [imageUrl],
            },
        });

        revalidatePath("/admin/products");
        revalidatePath("/products");
        return { success: true };
    } catch (error) {
        console.error("Failed to create product:", error);
        return { error: "Failed to create product" };
    }
}

export async function deleteProduct(id: string) {
    try {
        await prisma.product.delete({
            where: { id },
        });

        revalidatePath("/admin/products");
        revalidatePath("/products");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete product:", error);
        return { error: "Failed to delete product" };
    }
}

export async function updateProduct(id: string, formData: FormData) {
    const rawData = {
        name: formData.get("name"),
        price: formData.get("price"),
        stock: formData.get("stock"),
        categoryId: formData.get("categoryId"),
    };

    const roundedPrice = Number(parseFloat(rawData.price as string).toFixed(2));

    const validatedFields = productSchema.safeParse({
        ...rawData,
        price: roundedPrice,
    });

    if (!validatedFields.success) {
        return { error: "Invalid input", details: validatedFields.error.flatten() };
    }

    const { name, price, stock, categoryId } = validatedFields.data;

    const updateData: any = {
        name,
        price,
        stock,
        categoryId,
    };

    const imageFile = formData.get("image") as File;

    if (imageFile && imageFile.size > 0) {
        if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
            console.error("Missing Supabase credentials in environment variables.");
            return { error: "Storage configuration is missing. Please check .env" };
        }

        const fileExt = imageFile.name.split('.').pop() || "png";
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from("Products")
            .upload(fileName, imageFile);

        if (uploadError) {
            console.error("Supabase upload error:", uploadError);
            return { error: `Failed to upload image: ${uploadError.message}` };
        }

        const { data: publicUrlData } = supabase.storage
            .from("Products")
            .getPublicUrl(fileName);

        updateData.images = [publicUrlData.publicUrl];
    }

    try {
        await prisma.product.update({
            where: { id },
            data: updateData,
        });

        revalidatePath("/admin/products");
        revalidatePath("/products");
        return { success: true };
    } catch (error) {
        console.error("Failed to update product:", error);
        return { error: "Failed to update product" };
    }
}

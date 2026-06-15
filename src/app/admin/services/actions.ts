"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { PricingModel } from "@prisma/client";
import { supabase } from "@/lib/supabase";

export async function createService(formData: FormData) {
    const name = formData.get("name") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;
    const pricingModel = formData.get("pricingModel") as PricingModel;
    const basePrice = formData.get("basePrice") ? Number(formData.get("basePrice")) : null;

    let imageUrl = "/assets/architecture.jpg";
    const imageFile = formData.get("image") as File;

    if (imageFile && imageFile.size > 0) {
        const fileExt = imageFile.name.split('.').pop() || "png";
        const fileName = `service-${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from("services")
            .upload(fileName, imageFile);

        if (uploadError) {
            console.error("Supabase upload error:", uploadError);
            return { error: `Upload failed: ${uploadError.message}` };
        } else {
            const { data: publicUrlData } = supabase.storage
                .from("services")
                .getPublicUrl(fileName);
            imageUrl = publicUrlData.publicUrl;
        }
    }

    const service = await prisma.service.create({
        data: {
            name,
            slug,
            description,
            pricingModel,
            basePrice,
            imageUrl,
        },
    });

    revalidatePath("/admin/services");
    revalidatePath("/services");
    return { success: true, service };
}

export async function updateService(id: string, formData: FormData) {
    const name = formData.get("name") as string;
    const slug = formData.get("slug") as string;
    const description = formData.get("description") as string;
    const pricingModel = formData.get("pricingModel") as PricingModel;
    const basePrice = formData.get("basePrice") ? Number(formData.get("basePrice")) : null;

    const updateData: any = {
        name,
        slug,
        description,
        pricingModel,
        basePrice,
    };

    const imageFile = formData.get("image") as File;
    if (imageFile && imageFile.size > 0) {
        const fileExt = imageFile.name.split('.').pop() || "png";
        const fileName = `service-${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
            .from("services")
            .upload(fileName, imageFile);

        if (uploadError) {
            console.error("Supabase upload error:", uploadError);
            return { error: `Upload failed: ${uploadError.message}` };
        }

        const { data: publicUrlData } = supabase.storage
            .from("services")
            .getPublicUrl(fileName);
        updateData.imageUrl = publicUrlData.publicUrl;
    }

    const service = await prisma.service.update({
        where: { id },
        data: updateData,
    });

    revalidatePath("/admin/services");
    revalidatePath("/services");
    return { success: true, service };
}

export async function deleteService(id: string) {
    await prisma.service.delete({
        where: { id },
    });
    revalidatePath("/admin/services");
    revalidatePath("/services");
    return { success: true };
}

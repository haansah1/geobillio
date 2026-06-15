"use client";

import { useEffect, useState, useRef } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { createService, updateService } from "./actions";
import { PricingModel } from "@prisma/client";
import { ImagePlus, X } from "lucide-react";
import Image from "next/image";

interface ServiceModalProps {
    service: any | null;
    isOpen: boolean;
    onClose: () => void;
}

export function ServiceModal({ service, isOpen, onClose }: ServiceModalProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
        pricingModel: "FIXED_PRICE" as PricingModel,
        basePrice: "",
    });

    useEffect(() => {
        if (service) {
            setFormData({
                name: service.name,
                slug: service.slug,
                description: service.description,
                pricingModel: service.pricingModel,
                basePrice: service.basePrice?.toString() || "",
            });
            setPreviewUrl(service.imageUrl);
        } else {
            setFormData({
                name: "",
                slug: "",
                description: "",
                pricingModel: "FIXED_PRICE",
                basePrice: "",
            });
            setPreviewUrl(null);
        }
    }, [service, isOpen]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const removeImage = () => {
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const data = new FormData();
            data.append("name", formData.name);
            data.append("slug", formData.slug);
            data.append("description", formData.description);
            data.append("pricingModel", formData.pricingModel);
            if (formData.basePrice) data.append("basePrice", formData.basePrice);

            if (fileInputRef.current?.files?.[0]) {
                data.append("image", fileInputRef.current.files[0]);
            }

            let result;
            if (service) {
                result = await updateService(service.id, data);
            } else {
                result = await createService(data);
            }

            if (result?.error) {
                alert(result.error);
                return;
            }
            onClose();
        } catch (error) {
            console.error("Failed to save service:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const generateSlug = (name: string) => {
        return name
            .toLowerCase()
            .replace(/[^\w ]+/g, '')
            .replace(/ +/g, '-');
    };

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const name = e.target.value;
        setFormData(prev => ({
            ...prev,
            name,
            slug: service ? prev.slug : generateSlug(name)
        }));
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{service ? "Edit Service" : "Add New Service"}</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-6 py-4">
                    {/* Image Upload Section */}
                    <div className="space-y-2">
                        <Label>Service Image</Label>
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="relative aspect-video w-full border-2 border-dashed rounded-xl flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors overflow-hidden group"
                        >
                            {previewUrl ? (
                                <>
                                    <Image
                                        src={previewUrl}
                                        alt="Preview"
                                        fill
                                        className="object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <p className="text-white text-sm font-medium">Change Image</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            removeImage();
                                        }}
                                        className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-slate-100"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </>
                            ) : (
                                <div className="text-center">
                                    <div className="mx-auto h-12 w-12 bg-slate-100 rounded-full flex items-center justify-center mb-2">
                                        <ImagePlus className="h-6 w-6 text-slate-400" />
                                    </div>
                                    <p className="text-sm text-slate-500 font-medium">Click to upload image</p>
                                    <p className="text-xs text-slate-400 mt-1">Recommended size: 1920x1080</p>
                                </div>
                            )}
                        </div>
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </div>

                    <div className="grid gap-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="name" className="text-right">Name</Label>
                            <Input
                                id="name"
                                className="col-span-3"
                                value={formData.name}
                                onChange={handleNameChange}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="slug" className="text-right">Slug</Label>
                            <Input
                                id="slug"
                                className="col-span-3 font-mono text-sm"
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label htmlFor="description" className="text-right pt-2">Description</Label>
                            <Textarea
                                id="description"
                                className="col-span-3 min-h-[100px]"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="pricing" className="text-right">Pricing Model</Label>
                            <div className="col-span-3">
                                <Select
                                    value={formData.pricingModel}
                                    onValueChange={(value) => setFormData({ ...formData, pricingModel: value as PricingModel })}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select pricing model" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="FIXED_PRICE">Fixed Price</SelectItem>
                                        <SelectItem value="PER_SQM">Per Square Meter</SelectItem>
                                        <SelectItem value="PER_PROJECT">Per Project</SelectItem>
                                        <SelectItem value="INSPECTION_FEE">Inspection Fee</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="price" className="text-right">Base Price (GH₵)</Label>
                            <Input
                                id="price"
                                type="number"
                                step="0.01"
                                className="col-span-3"
                                value={formData.basePrice}
                                onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose} disabled={isLoading}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={isLoading} className="bg-blue-600 hover:bg-blue-700">
                            {isLoading ? "Saving..." : "Save Service"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

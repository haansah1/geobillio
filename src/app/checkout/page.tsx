"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useCartStore } from "@/lib/store";
import { Check, CreditCard, Truck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function CheckoutPage() {
    const { items, getCartTotal, clearCart } = useCartStore();
    const router = useRouter();
    const [isProcessing, setIsProcessing] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    if (items.length === 0) {
        router.push("/cart");
        return null;
    }

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate API call
        setTimeout(() => {
            clearCart();
            router.push("/checkout/success");
            setIsProcessing(false);
        }, 2000);
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <div className="grid lg:grid-cols-3 gap-8">
                {/* Checkout Form */}
                <div className="lg:col-span-2 space-y-8">
                    <form id="checkout-form" onSubmit={handlePlaceOrder}>
                        {/* Contact Info */}
                        <div className="space-y-4 border p-6 rounded-lg bg-white">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <div className="h-6 w-6 rounded-full bg-primary text-white flex items-center justify-center text-sm">1</div>
                                Contact Information
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input id="email" type="email" placeholder="you@example.com" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input id="phone" type="tel" placeholder="+233 24 123 4567" required />
                                </div>
                            </div>
                        </div>

                        {/* Shipping Info */}
                        <div className="space-y-4 border p-6 rounded-lg bg-white mt-6">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <div className="h-6 w-6 rounded-full bg-primary text-white flex items-center justify-center text-sm">2</div>
                                Delivery Details
                            </h2>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="fullname">Full Name</Label>
                                    <Input id="fullname" placeholder="John Doe" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="region">Region</Label>
                                    <select id="region" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                                        <option>Greater Accra</option>
                                        <option>Ashanti Region</option>
                                        <option>Central Region</option>
                                        <option>Eastern Region</option>
                                        <option>Western Region</option>
                                    </select>
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <Label htmlFor="address">Street Address / GPS Address</Label>
                                    <Textarea id="address" placeholder="e.g. GA-123-4567, Osu Oxford Street" required />
                                </div>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="space-y-4 border p-6 rounded-lg bg-white mt-6">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <div className="h-6 w-6 rounded-full bg-primary text-white flex items-center justify-center text-sm">3</div>
                                Payment Method
                            </h2>

                            <RadioGroup defaultValue="momo" className="space-y-3">
                                <div className="flex items-center space-x-2 border p-3 rounded-md has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                                    <RadioGroupItem value="momo" id="momo" />
                                    <Label htmlFor="momo" className="flex-1 cursor-pointer font-normal">
                                        <div className="font-semibold">Mobile Money (MTN / Telecel)</div>
                                        <div className="text-sm text-muted-foreground">Pay securely via your mobile wallet</div>
                                    </Label>
                                </div>
                                <div className="flex items-center space-x-2 border p-3 rounded-md has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                                    <RadioGroupItem value="card" id="card" />
                                    <Label htmlFor="card" className="flex-1 cursor-pointer font-normal">
                                        <div className="font-semibold">Credit / Debit Card</div>
                                        <div className="text-sm text-muted-foreground">Visa, Mastercard</div>
                                    </Label>
                                </div>
                                <div className="flex items-center space-x-2 border p-3 rounded-md has-[:checked]:border-primary has-[:checked]:bg-primary/5">
                                    <RadioGroupItem value="cod" id="cod" />
                                    <Label htmlFor="cod" className="flex-1 cursor-pointer font-normal">
                                        <div className="font-semibold">Pay on Delivery</div>
                                        <div className="text-sm text-muted-foreground">Cash enabled for Accra only</div>
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>
                    </form>
                </div>

                {/* Order Summary Sidebar */}
                <div className="lg:col-span-1">
                    <div className="bg-slate-50 p-6 rounded-lg sticky top-24 border">
                        <h2 className="text-xl font-bold mb-4">Order Review</h2>

                        <div className="space-y-4 mb-6 max-h-[300px] overflow-auto pr-2">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between gap-4 text-sm">
                                    <div className="flex gap-3">
                                        <div className="h-10 w-10 bg-white border rounded flex items-center justify-center text-[10px] text-muted-foreground shrink-0">
                                            {item.quantity}x
                                        </div>
                                        <div>
                                            <p className="font-medium line-clamp-2">{item.name}</p>
                                            <p className="text-muted-foreground">{item.category}</p>
                                        </div>
                                    </div>
                                    <div className="font-medium">
                                        GH₵ {(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Separator className="my-4" />

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium">GH₵ {getCartTotal().toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Delivery Fee</span>
                                <span className="font-medium">GH₵ 50.00</span>
                            </div>
                            <Separator />
                            <div className="flex justify-between text-lg font-bold text-primary">
                                <span>Total</span>
                                <span>GH₵ {(getCartTotal() + 50).toFixed(2)}</span>
                            </div>
                        </div>

                        <Button
                            className="w-full h-12 text-lg"
                            type="submit"
                            form="checkout-form"
                            disabled={isProcessing}
                        >
                            {isProcessing ? "Processing..." : "Place Order"}
                        </Button>

                        <p className="text-xs text-center text-muted-foreground mt-4">
                            By placing your order, you agree to our Terms of Service and Privacy Policy.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function CheckoutSuccessPage() {
    return (
        <div className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
            <div className="h-24 w-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                <CheckCircle2 className="h-12 w-12" />
            </div>

            <h1 className="text-4xl font-bold mb-4">Order Placed Successfully!</h1>
            <p className="text-xl text-muted-foreground max-w-lg mb-8">
                Thank you for shopping with GeoBillio. Your order has been received and is being processed. You will receive a confirmation email shortly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="h-12 px-8">
                    <Link href="/products">Continue Shopping</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8">
                    <Link href="/">Return to Home</Link>
                </Button>
            </div>
        </div>
    );
}

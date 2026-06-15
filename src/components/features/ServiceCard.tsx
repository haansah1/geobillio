import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Service } from "@/lib/types";

interface ServiceCardProps {
    service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
    return (
        <Card className="flex flex-col h-full hover:border-primary/50 transition-colors group/card">
            <div className="aspect-video w-full bg-slate-100 dark:bg-slate-800 relative overflow-hidden rounded-t-lg">
                <Image
                    src={service.image}
                    alt={service.name}
                    fill
                    className="object-cover group-hover/card:scale-105 transition-transform duration-500"
                />
            </div>
            <CardHeader>
                <div className="text-sm text-primary font-medium mb-1">{service.category}</div>
                <CardTitle className="text-xl">{service.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
                <CardDescription className="text-base">
                    {service.description}
                </CardDescription>
            </CardContent>
            <CardFooter>
                <Button asChild variant="outline" className="w-full group">
                    <Link href={`/services/${service.id}`}>
                        Book Consultation <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </CardFooter>
        </Card>
    );
}

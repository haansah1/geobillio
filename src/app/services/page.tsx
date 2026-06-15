import { prisma } from "@/lib/db";
import ServicesClient from "./ServicesClient";
import { Metadata } from "next";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Bespoke Architectural & Construction Services | GeoBillio",
  description: "Explore our professional construction and design services: land assessment, structural engineering, architectural blueprints, and full project management.",
};

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    select: {
      id: true,
      name: true,
      description: true,
      imageUrl: true,
    }
  });

  return <ServicesClient dbServices={services} />;
}

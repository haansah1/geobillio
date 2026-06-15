import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Package, Menu, LayoutGrid, Zap, Droplet, Warehouse } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { FeaturedMaterials } from "@/components/features/FeaturedMaterials";
import { OurExpertise } from "@/components/features/OurExpertise";
import { LandmarkProjects } from "@/components/features/LandmarkProjects";

export default function Home() {
  return (
    <div className="flex flex-col gap-6 md:gap-16 pb-12 md:pb-32 px-3 md:px-16 lg:px-24 xl:px-40 pt-3 md:pt-16 lg:pt-24">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] w-full flex items-center py-5 md:py-20 lg:py-32 px-3 md:px-12 lg:px-20 rounded-[10px] md:rounded-[100px] shadow-lg bg-white overflow-hidden">
        <div className="absolute inset-0 z-0 rounded-[10px] md:rounded-[100px] overflow-hidden">
          <Image
            src="/assets/hero-construction.png"
            alt="Modern Construction Site"
            fill
            className="object-cover block rounded-[10px] md:rounded-[100px]"
            priority
          />
          {/* Gradient Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-1" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-white">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-[10px] sm:text-sm text-blue-300 backdrop-blur-sm">
              <span className="flex h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-blue-400 mr-2"></span>
              Ghana's Trusted Construction Partner
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Homes of Comfort – <br />
              <span className="text-primary">Vision</span> Meets Reality
            </h1>
            <p className="text-[11px] text-slate-300 sm:text-lg md:text-xl max-w-lg">
              Premium construction materials and bespoke architectural services tailored for the evolving Ghanaian landscape. Quality you can trust, delivered to your site.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white text-xs sm:text-lg h-10 sm:h-12 px-6 sm:px-8">
                Buy Building Materials <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
              </Button>
              <Link href="/services">
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 text-xs sm:text-lg h-10 sm:h-12 px-6 sm:px-8">
                  Hire Our Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories Preview */}
      <section className="container mx-auto px-4 md:px-16 lg:px-24 mt-8 md:mt-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div className="border-l-4 border-blue-600 pl-6">
            <h2 className="text-[26px] font-bold text-slate-900 mb-1">Shop by Category</h2>
            <p className="text-slate-500 font-light text-[13px]">Everything you need for your foundation to finishing.</p>
          </div>
          <Link href="/products" className="text-blue-600 font-semibold text-xs hover:underline">
            View All Categories
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {[
            { name: 'Cement', icon: <Package className="h-6 w-6" /> },
            { name: 'Iron Rods', icon: <Menu className="h-6 w-6" /> },
            { name: 'Tiles', icon: <LayoutGrid className="h-6 w-6" /> },
            { name: 'Electricals', icon: <Zap className="h-6 w-6" /> },
            { name: 'Plumbing', icon: <Droplet className="h-6 w-6" /> },
            { name: 'Roofing', icon: <Warehouse className="h-6 w-6" /> },
          ].map((cat) => (
            <Link
              key={cat.name}
              href={`/products?category=${cat.name.toLowerCase()}`}
              className="flex flex-col items-center justify-center p-8 bg-white border border-slate-100 rounded-xl hover:shadow-lg hover:border-blue-100 transition-all cursor-pointer group"
            >
              <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all mb-4">
                {cat.icon}
              </div>
              <span className="font-bold text-slate-900 text-xs whitespace-nowrap">{cat.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Materials */}
      <FeaturedMaterials />

      {/* Our Expertise */}
      <OurExpertise />

      {/* Landmark Projects */}
      <LandmarkProjects />

      {/* Value Proposition */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-start space-y-3">
              <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Quality Guaranteed</h3>
              <p className="text-muted-foreground">We source only the best materials from trusted global and local brands.</p>
            </div>
            <div className="flex flex-col items-start space-y-3">
              <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Expert Services</h3>
              <p className="text-muted-foreground">Certified architects and engineers ready to bring your vision to life.</p>
            </div>
            <div className="flex flex-col items-start space-y-3">
              <div className="h-12 w-12 rounded-lg bg-blue-100 flex items-center justify-center text-primary">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold">Nationwide Delivery</h3>
              <p className="text-muted-foreground">Fast and reliable logistics to get materials to your site on time.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

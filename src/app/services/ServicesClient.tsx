"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  FileText,
  Calendar,
  Shield,
  Layers,
  Zap,
  Maximize2,
  HardHat,
  ChevronDown,
  X,
  Compass,
  FileSpreadsheet,
  Trash2,
  Settings,
  Star,
  Activity,
  Cpu,
  BookmarkCheck,
  Building,
  Hammer
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ConsultationForm from "@/components/features/ConsultationForm";

interface DatabaseService {
  id: string;
  name: string;
  description: string;
  imageUrl: string | null;
}

interface ServicesClientProps {
  dbServices: DatabaseService[];
}

export default function ServicesClient({ dbServices }: ServicesClientProps) {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const openQuoteModal = (serviceName: string = "") => {
    setSelectedService(serviceName);
    setIsModalOpen(true);
  };

  // 16 Blueprint Steps
  const blueprintSteps = [
    { num: "01", name: "Land Assessment", desc: "Evaluating land topography, boundary checks, and legal verification for safe investment." },
    { num: "02", name: "Title Registration", desc: "Securing official title deeds and land registry documentation with Ghanaian government bodies." },
    { num: "03", name: "Site Survey", desc: "Creating precise site maps, contour elevations, and boundary demarcation using GPS systems." },
    { num: "04", name: "Soil Analysis", desc: "Testing load-bearing capacity, composition, and moisture levels of the ground." },
    { num: "05", name: "Geostructural Design", desc: "Customizing foundation engineering based on soil profiles to prevent future settlement issues." },
    { num: "06", name: "Structural CAD", desc: "Generating detailed 2D/3D blueprints and structural layouts for municipal approval." },
    { num: "07", name: "Cost Estimation", desc: "Material takeoff reports and transparent pricing estimates to eliminate budget surprises." },
    { num: "08", name: "Permit Acquisition", desc: "Submitting blueprints and securing building permits from local municipal assemblies." },
    { num: "09", name: "Excavation", desc: "Ground clearing, trench digging, and earthwork operations conforming to specifications." },
    { num: "10", name: "Foundation Pouring", desc: "Casting reinforced concrete footings and ground slabs using high-grade cement." },
    { num: "11", name: "Block Work", desc: "Laying load-bearing walls and installing columns with premium local sand-cement blocks." },
    { num: "12", name: "Lintel & Slabing", desc: "Framing and pouring suspended concrete beams and slabs for multi-story durability." },
    { num: "13", name: "Roof & Walls", desc: "Constructing roof trusses, premium sheeting, and exterior wall rendering/plastering." },
    { num: "14", name: "Plumbing & Elect.", desc: "Installing internal piping, drainage channels, conduits, and electrical wiring systems." },
    { num: "15", name: "Painting & Fixtures", desc: "Finishing walls, flooring, tiling, and fixing sanitary and electrical fixtures." },
    { num: "16", name: "Project Handover", desc: "Final quality inspection, clean-up, and presenting the key to your dream sanctuary." }
  ];

  // 7 Journey Stages
  const journeyStages = [
    { num: 1, name: "Consultation", desc: "Initial brainstorming session." },
    { num: 2, name: "Site Visit", desc: "Physical evaluation of the property." },
    { num: 3, name: "Design & Planning", desc: "Creating custom modern blueprints." },
    { num: 4, name: "Budgeting", desc: "Transparent cost calculations." },
    { num: 5, name: "Contracting", desc: "Formalizing agreements & timelines." },
    { num: 6, name: "Construction", desc: "Flawless building execution." },
    { num: 7, name: "Delivery", desc: "Handing over of structural masterpiece." }
  ];

  // FAQs
  const faqs = [
    {
      q: "What is your standard project timeline?",
      a: "Project timelines depend entirely on the scale and complexity of the build. A standard residential project can take between 6 to 12 months, while commercial complexes can take longer. We establish rigid milestones during design and planning to ensure we remain on schedule."
    },
    {
      q: "What is your markup and pricing for materials?",
      a: "We work directly with manufacturers and wholesalers. Because of our scale, we provide materials at wholesale prices with minimal logistic markup, providing transparent receipts with absolutely no hidden charges."
    },
    {
      q: "Do you supply materials and engineering services outside of Accra?",
      a: "Yes! GeoBillio provides nationwide delivery and engineering supervision across Ghana, including Kumasi, Takoradi, Tamale, and Koforidua. We adapt to local geological and environmental requirements for every project."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800">
      
      {/* 1. Hero Section */}
      <section className="relative bg-slate-950 text-white min-h-[90vh] flex items-center overflow-hidden py-20">
        {/* Background Image with Dark Gradient overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/hero-construction.png"
            alt="GeoBillio Construction Site"
            fill
            className="object-cover opacity-35"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4 md:px-8 lg:px-16 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs text-amber-400 font-semibold uppercase tracking-wider backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Metric-Driven | Design-to-Delivery</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
              Comprehensive <br />
              <span className="text-blue-500">Construction</span> <br />
              Services.
            </h1>

            <p className="text-slate-300 text-lg md:text-xl max-w-xl font-light leading-relaxed">
              Professional solutions for architecture, engineering, project management, and construction services tailored to turn your dream building or project into reality.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Button 
                onClick={() => openQuoteModal("General Consultation")}
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold px-8 py-6 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-300"
              >
                Request a Quote <ArrowRight className="h-5 w-5" />
              </Button>
              <Button 
                onClick={() => openQuoteModal("Consultation")}
                variant="outline" 
                size="lg" 
                className="bg-transparent border-slate-700 text-white hover:bg-white/10 hover:border-white text-base font-medium px-8 py-6 rounded-xl transition-all duration-300"
              >
                Book Consultation
              </Button>
            </div>

            <div className="flex items-center space-x-2 text-sm text-slate-400 font-medium pt-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>Prompt reply in 3 hours. Guaranteed.</span>
            </div>
          </div>

          {/* Right Metrics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { label: "14+", sub: "Years of Expertise", desc: "Decades of engineering mastery in West Africa" },
              { label: "Govt", sub: "Licensed & Regulated", desc: "Certified and approved for large infrastructure" },
              { label: "Reg", sub: "Certified Engineers", desc: "In-house registered architectural & soil experts" },
              { label: "KSI", sub: "Local & Global", desc: "Top-tier portfolios matching international designs" }
            ].map((metric, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-slate-900/60 border border-white/10 rounded-2xl p-6 backdrop-blur-md hover:border-blue-500/40 hover:bg-slate-900/80 transition-all duration-300 group cursor-default"
              >
                <div className="text-3xl font-extrabold text-blue-400 group-hover:text-blue-300 transition-colors mb-1">
                  {metric.label}
                </div>
                <div className="text-sm font-bold text-white mb-2">
                  {metric.sub}
                </div>
                <div className="text-xs text-slate-400 leading-relaxed font-light">
                  {metric.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Engineering Superiority Through Systems */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A]">
              Engineering Superiority Through Systems
            </h2>
            <p className="text-slate-500 text-lg md:text-xl font-light">
              We design, build, and manage projects following four core pillars to deliver the best value to our clients.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Structural Systems",
                desc: "Ensuring structural stability through advanced engineering layouts, soil assessment, and quality checkups.",
                icon: Shield,
                bg: "bg-blue-50 text-blue-600"
              },
              {
                title: "Cost Control",
                desc: "Rigorous materials estimation and cost control systems to keep projects on track and within budget.",
                icon: Layers,
                bg: "bg-amber-50 text-amber-600"
              },
              {
                title: "Project Speed",
                desc: "Optimized construction timelines and supply chain integrations for timely delivery of your home.",
                icon: Zap,
                bg: "bg-emerald-50 text-emerald-600"
              },
              {
                title: "Scalability",
                desc: "Flexible designs that accommodate future expansions, adapting to evolving lifestyle or commercial needs.",
                icon: Maximize2,
                bg: "bg-purple-50 text-purple-600"
              }
            ].map((pillar, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                className="bg-white border border-slate-100 rounded-3xl p-8 shadow-md hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col items-start"
              >
                <div className={`p-4 rounded-2xl ${pillar.bg} mb-6`}>
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{pillar.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed font-light">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The 16-Step Excellence Blueprint */}
      <section className="py-24 bg-slate-50 border-t border-b border-slate-100">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A]">
                The 16-Step Excellence Blueprint
              </h2>
              <p className="text-slate-500 text-lg font-light max-w-2xl">
                Our comprehensive, structured blueprint to execute your project flawlessly, managing logistics and engineering from land to keys.
              </p>
            </div>
            <div className="flex items-center space-x-2 shrink-0 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full self-start md:self-auto">
              <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600" />
              <span className="text-blue-900 font-semibold text-sm">Process Efficiency: 100%</span>
            </div>
          </div>

          {/* Interactive Steps Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-10">
            {blueprintSteps.map((step, idx) => (
              <button
                key={idx}
                onClick={() => setActiveStep(activeStep === idx ? null : idx)}
                className={`group text-left p-4 rounded-2xl border transition-all duration-300 focus:outline-none relative overflow-hidden ${
                  activeStep === idx
                    ? "bg-[#1E3A8A] text-white border-[#1E3A8A] shadow-lg shadow-blue-900/10"
                    : "bg-white text-slate-800 border-slate-200 hover:border-blue-500/50 hover:bg-slate-50"
                }`}
              >
                <div className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
                  activeStep === idx ? "text-blue-200" : "text-slate-400 group-hover:text-blue-500"
                }`}>
                  Step {step.num}
                </div>
                <div className="font-bold text-sm leading-tight mb-2 group-hover:text-blue-900 dark:group-hover:text-white transition-colors">
                  {step.name}
                </div>
                <div className={`text-xs ${
                  activeStep === idx ? "text-blue-100" : "text-slate-500 font-light"
                } line-clamp-1`}>
                  {step.desc}
                </div>
                {activeStep === idx && (
                  <div className="absolute right-2 bottom-2 text-blue-300">
                    <ChevronDown className="h-4 w-4 transform rotate-180" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Interactive Detail Panel */}
          <AnimatePresence mode="wait">
            {activeStep !== null && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white border border-blue-100 rounded-3xl p-6 md:p-8 shadow-md"
              >
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                      Step {blueprintSteps[activeStep].num} Detail Description
                    </div>
                    <h4 className="text-2xl font-bold text-slate-900">
                      {blueprintSteps[activeStep].name}
                    </h4>
                    <p className="text-slate-600 text-base max-w-3xl font-light leading-relaxed">
                      {blueprintSteps[activeStep].desc}
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveStep(null)}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 4. The Journey to Delivery */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A]">
              The Journey to Delivery
            </h2>
            <p className="text-slate-500 text-lg font-light mt-3">
              An organized and visual pipeline that guides our projects from the initial brainstorming call to the handover of keys.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-100 -translate-y-1/2 z-0 hidden lg:block" />

            <div className="grid lg:grid-cols-7 gap-8 relative z-10">
              {journeyStages.map((stage, idx) => (
                <div key={idx} className="flex flex-col items-center text-center group">
                  <div className={`h-16 w-16 rounded-full flex items-center justify-center font-bold text-lg mb-6 shadow-md transition-all duration-300 ${
                    idx === journeyStages.length - 1 
                      ? "bg-[#D1A23A] text-white ring-4 ring-[#D1A23A]/20 scale-110" 
                      : "bg-[#1E3A8A] text-white ring-4 ring-[#1E3A8A]/20 group-hover:scale-105"
                  }`}>
                    {stage.num}
                  </div>
                  <h4 className="font-bold text-slate-900 text-lg mb-2">{stage.name}</h4>
                  <p className="text-slate-400 text-xs px-4 font-light leading-relaxed">{stage.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Why Discerning Clients Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="grid lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Image Side */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-[10px] border-white bg-white">
                <Image
                  src="/assets/blueprints_lamp.png"
                  alt="Blueprints & Lamp"
                  fill
                  className="object-cover"
                />
                
                {/* Frosted Quote Overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-white/20 shadow-lg">
                  <p className="text-slate-900 text-sm font-medium italic leading-relaxed">
                    "A home is not just a house. It's a sanctuary built to withstand generations. That's why we build with structural integrity."
                  </p>
                </div>
              </div>
            </div>

            {/* Right Content Side */}
            <div className="lg:col-span-6 space-y-8">
              <div className="space-y-4">
                <div className="text-xs font-bold text-amber-500 uppercase tracking-widest">
                  BENEFITS & VALUES
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A] leading-tight">
                  Why Discerning Clients Choose Us
                </h2>
                <p className="text-slate-500 text-lg font-light leading-relaxed">
                  We bridge the gap between premium material procurement and engineering execution, offering a frictionless service experience.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    title: "Detailed Cost Tracking",
                    desc: "Complete transparency on material costs and labor fees, avoiding hidden charges.",
                    icon: FileSpreadsheet,
                    bg: "bg-blue-50 text-blue-600"
                  },
                  {
                    title: "Fast, Reliable Delivery",
                    desc: "Projects delivered on schedule with our robust planning and materials supply chain.",
                    icon: Activity,
                    bg: "bg-amber-50 text-amber-600"
                  },
                  {
                    title: "Bespoke Engineering",
                    desc: "Architect-designed layouts customized for your lifestyle and aesthetics.",
                    icon: Cpu,
                    bg: "bg-emerald-50 text-emerald-600"
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className={`p-3 rounded-xl ${item.bg} shrink-0`}>
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 mb-1">{item.title}</h3>
                      <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Services from Database Integration (Additional section) */}
      {dbServices.length > 0 && (
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-8 lg:px-16">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <div className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                TAILORED PACKAGES
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A]">
                Dynamic Service Catalog
              </h2>
              <p className="text-slate-500 text-lg font-light">
                Request custom quotes directly for our core architectural and structural services, dynamic from our catalog.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {dbServices.map((service) => (
                <div 
                  key={service.id}
                  className="bg-slate-50 border border-slate-100 rounded-3xl p-8 hover:shadow-lg hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="inline-flex items-center space-x-2 rounded-full bg-blue-50 px-3 py-1 text-xs text-blue-600 font-semibold uppercase tracking-wider">
                      <span>Premium Plan</span>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900">{service.name}</h3>
                    <p className="text-slate-500 font-light text-sm leading-relaxed">{service.description}</p>
                  </div>

                  <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                    <div>
                      <div className="text-xs text-slate-400 uppercase font-semibold">Pricing Model</div>
                      <div className="text-sm font-bold text-slate-700">Custom / Project-based</div>
                    </div>
                    <Button 
                      onClick={() => openQuoteModal(service.name)}
                      className="bg-[#1E3A8A] hover:bg-blue-800 text-white rounded-xl px-5 py-2 text-sm font-semibold"
                    >
                      Request Quote
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. The Portfolio of Excellence */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="text-xs font-bold text-amber-400 uppercase tracking-widest">
              FEATURED DESIGNS
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              The Portfolio of Excellence
            </h2>
            <p className="text-slate-400 text-lg font-light">
              Take a look at some of our premium projects built with structural durability and aesthetic elegance.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-8 max-w-6xl mx-auto">
            {/* Left Big Landscape */}
            <div className="md:col-span-8 group relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-white/5">
              <Image
                src="/assets/villa_pool.png"
                alt="Luxury Villa Portfolio"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-8 left-8 space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">Residential</span>
                <h4 className="text-2xl font-bold text-white pt-2">The Glass Mansion</h4>
                <p className="text-slate-300 text-sm font-light">East Legon, Accra - Custom structural concrete & glass villa.</p>
              </div>
            </div>

            {/* Right Portrait */}
            <div className="md:col-span-4 group relative aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl bg-slate-900 border border-white/5">
              <Image
                src="/assets/grey_building.png"
                alt="Apartment Building Portfolio"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
              <div className="absolute bottom-8 left-8 space-y-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">Commercial</span>
                <h4 className="text-2xl font-bold text-white pt-2">Vantage Suites</h4>
                <p className="text-slate-300 text-sm font-light">Airport Residential Area - 5-story concrete block.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Significant Milestones */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A]">
              Significant Milestones
            </h2>
            <p className="text-slate-500 text-lg font-light">
              Showcasing recent project achievements across multiple sectors.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Virtual House",
                loc: "KUMASI, GHANA",
                desc: "A state-of-the-art virtual tour for a high-end client to visualize before building.",
                img: "/assets/brick_mansion.png",
                status: "COMPLETED",
                statusBg: "bg-blue-600 text-white"
              },
              {
                title: "Concrete Mansion",
                loc: "EAST LEGON",
                desc: "A multi-story residential building with complex structural engineering and modern design.",
                img: "/assets/concrete_glass_residence.png",
                status: "COMPLETED",
                statusBg: "bg-blue-600 text-white"
              },
              {
                title: "Dr. Osei Plaza",
                loc: "ACCRA, GHANA",
                desc: "A commercial hub built with high-quality steel and concrete, optimizing durability.",
                img: "/assets/glass_commercial.png",
                status: "ONGOING",
                statusBg: "border border-blue-600 text-blue-600 bg-blue-50"
              }
            ].map((milestone, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col"
              >
                <div className="relative aspect-video w-full bg-slate-100">
                  <Image
                    src={milestone.img}
                    alt={milestone.title}
                    fill
                    className="object-cover"
                  />
                  <div className={`absolute top-4 right-4 text-xs font-bold px-3 py-1 rounded-full ${milestone.statusBg}`}>
                    {milestone.status}
                  </div>
                </div>

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-amber-500 tracking-wider">
                      {milestone.loc}
                    </div>
                    <h4 className="text-xl font-bold text-slate-900">
                      {milestone.title}
                    </h4>
                    <p className="text-slate-500 text-sm font-light leading-relaxed">
                      {milestone.desc}
                    </p>
                  </div>

                  <button 
                    onClick={() => openQuoteModal(`${milestone.title} - Inquiry`)}
                    className="text-blue-600 hover:text-blue-800 text-sm font-semibold flex items-center gap-1.5 self-start hover:underline mt-4 transition-colors"
                  >
                    View Details <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Voices of Satisfaction */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-white">
              Voices of Satisfaction
            </h2>
            <p className="text-slate-400 text-lg font-light">
              Read directly from our clients about our engineering and construction delivery.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Kofi Owusu",
                role: "Home Owner",
                text: "Outstanding support from start to finish. They built our dream home on budget and on time. Their transparency is refreshing!",
                bg: "bg-blue-600 text-white"
              },
              {
                name: "Naa Shika Osei",
                role: "Developer",
                text: "We purchased all our construction materials from GeoBillio. They were reliable and delivered exactly what we ordered.",
                bg: "bg-[#D1A23A] text-white"
              },
              {
                name: "Agatha Mensah",
                role: "Architect",
                text: "High-quality engineering. They resolved our complex structural issues and delivered a safe building.",
                bg: "bg-blue-600 text-white"
              }
            ].map((voice, idx) => (
              <div 
                key={idx}
                className="bg-slate-900/50 border border-white/10 rounded-3xl p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Gold Stars */}
                  <div className="flex space-x-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-slate-300 font-light text-sm leading-relaxed italic">
                    "{voice.text}"
                  </p>
                </div>

                <div className="flex items-center space-x-4 border-t border-white/10 pt-6">
                  {/* Frosted Initials Icon */}
                  <div className={`h-12 w-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${voice.bg}`}>
                    {voice.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div className="font-bold text-white text-base">{voice.name}</div>
                    <div className="text-slate-400 text-xs font-medium">{voice.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Common Inquiries */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 lg:px-16 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#1E3A8A]">
              Common Inquiries
            </h2>
            <p className="text-slate-500 text-lg font-light">
              Clear answers to questions regarding our construction and engineering operations.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className="border border-slate-100 rounded-2xl overflow-hidden bg-slate-50 shadow-xs"
              >
                <button
                  onClick={() => setActiveFAQ(activeFAQ === idx ? null : idx)}
                  className="w-full text-left p-6 font-bold text-slate-800 flex justify-between items-center hover:bg-slate-100 transition-colors"
                >
                  <span className="text-base md:text-lg">{faq.q}</span>
                  <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-300 ${
                    activeFAQ === idx ? "transform rotate-180" : ""
                  }`} />
                </button>
                
                <AnimatePresence initial={false}>
                  {activeFAQ === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 border-t border-slate-100 text-slate-600 font-light text-sm leading-relaxed bg-white">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Request Quote Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-950"
            />
            
            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl overflow-hidden shadow-2xl w-full max-w-4xl relative z-10 border border-slate-100"
            >
              <div className="p-6 md:p-8 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#1E3A8A] tracking-tight">GEOBILLIO PROJECT CONSULTATION FORM</h3>
                    <p className="text-slate-500 text-xs font-light mt-1">Please fill out the form steps below for a tailored project quotation.</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="p-1.5 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                <ConsultationForm 
                  initialService={selectedService}
                  onClose={() => setIsModalOpen(false)}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

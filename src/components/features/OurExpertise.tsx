import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Calendar, PenTool, Users, Building2 } from "lucide-react";
import Link from "next/link";

export function OurExpertise() {
    return (
        <section className="bg-[#f8f9fa] py-16 md:py-24">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center">

                    {/* Left Side: Image with Overlay */}
                    <div className="w-full md:w-1/2 relative flex justify-center md:justify-start">
                        {/* Image Container */}
                        <div className="relative w-full aspect-square md:aspect-[4/3] lg:aspect-square rounded-2xl overflow-hidden border-[12px] border-white shadow-[0_4px_20px_rgba(0,0,0,0.05)] bg-white">
                            <Image
                                src="/assets/expertise.jpg"
                                alt="Our Expertise"
                                fill
                                style={{ objectFit: 'cover' }}
                                sizes="(max-width: 768px) 100vw, 50vw"
                                priority
                            />
                        </div>

                        {/* Blue Overlay Card */}
                        <div className="absolute -bottom-6 right-4 md:-bottom-10 md:-right-10 bg-[#2B52D8] text-white p-6 md:p-8 rounded-2xl shadow-xl w-56 md:w-64">
                            <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
                            <div className="text-sm border-t border-white/20 pt-4 font-medium leading-tight">
                                Years of Engineering<br />Excellence in Ghana
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Content */}
                    <div className="w-full md:w-1/2 flex flex-col pt-10 md:pt-0">
                        <div className="text-xs font-bold tracking-[0.15em] text-[#D1A23A] uppercase mb-4">
                            OUR EXPERTISE
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-[#111827] leading-[1.15] mb-6">
                            Elite Architectural & <br className="hidden md:block" /> Engineering Services
                        </h2>

                        <p className="text-slate-500 text-lg mb-10 leading-relaxed font-light">
                            We don't just sell materials; we build dreams. Our professional services arm provides end-to-end solutions from conceptual design to structural integrity audits.
                        </p>

                        <div className="space-y-6 mb-10">
                            {/* Feature 1 */}
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 h-12 w-12 shrink-0 rounded-xl bg-[#FBF5E5] flex items-center justify-center text-[#D1A23A]">
                                    <PenTool className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-[#111827] mb-1">Architectural Design</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed font-light">
                                        Modern, functional blueprints that maximize space and local environmental factors.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 2 */}
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 h-12 w-12 shrink-0 rounded-xl bg-[#FBF5E5] flex items-center justify-center text-[#D1A23A]">
                                    <Users className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-[#111827] mb-1">Structural Engineering</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed font-light">
                                        Rigorous analysis ensuring your building stands strong for generations.
                                    </p>
                                </div>
                            </div>

                            {/* Feature 3 */}
                            <div className="flex gap-4 items-start">
                                <div className="mt-1 h-12 w-12 shrink-0 rounded-xl bg-[#FBF5E5] flex items-center justify-center text-[#D1A23A]">
                                    <Building2 className="h-5 w-5" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-[#111827] mb-1">Full Construction Management</h3>
                                    <p className="text-slate-500 text-sm leading-relaxed font-light">
                                        Hassle-free oversight from land clearing to the final coat of paint.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <Link href="/services">
                                <Button size="lg" className="bg-[#0f172a] hover:bg-[#1e293b] text-white rounded-lg px-6 h-12 font-medium transition-all shadow-md">
                                    Book a Consultation
                                    <Calendar className="ml-2 h-4 w-4" />
                                </Button>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-200">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white">GeoBillio</h3>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Ghana's trusted partner for premium building materials and architectural services.
                            From foundation to finish, we build with purpose.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <Link href="#" className="hover:text-white transition-colors"><Facebook className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Instagram className="h-5 w-5" /></Link>
                            <Link href="#" className="hover:text-white transition-colors"><Twitter className="h-5 w-5" /></Link>
                        </div>
                    </div>

                    {/* Cleaning / Categories (Assuming "Shopping" column) */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Materials</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/products/cement" className="hover:text-white transition-colors">Cement & Aggregates</Link></li>
                            <li><Link href="/products/iron-rods" className="hover:text-white transition-colors">Iron Rods & Steel</Link></li>
                            <li><Link href="/products/electrical" className="hover:text-white transition-colors">Electrical</Link></li>
                            <li><Link href="/products/plumbing" className="hover:text-white transition-colors">Plumbing</Link></li>
                            <li><Link href="/products/roofing" className="hover:text-white transition-colors">Roofing</Link></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Services</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/services/architectural" className="hover:text-white transition-colors">Architectural Design</Link></li>
                            <li><Link href="/services/construction" className="hover:text-white transition-colors">Building Construction</Link></li>
                            <li><Link href="/services/renovation" className="hover:text-white transition-colors">Renovation</Link></li>
                            <li><Link href="/services/project-management" className="hover:text-white transition-colors">Project Management</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-white">Contact Us</h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-primary shrink-0" />
                                <span>Maxima, Kumasi, Ghana</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Phone className="h-5 w-5 text-primary shrink-0" />
                                <div className="flex flex-col">
                                    <span>+233 246 820 566</span>
                                    <span>+233 240 176 441</span>
                                </div>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-primary shrink-0" />
                                <span>geobillioamoako@gmail.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Geobillio-Amoako Company Limited. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Services" },
    { href: "/resources", label: "Resources" },
    { href: "/investors", label: "Investors" },
];

export default function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 8);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className={`w-full skillkwiz-logo-text fixed top-0 left-0 z-50 bg-white transition-shadow duration-300 ${
                isScrolled ? "shadow-sm" : "shadow-none"
            }`}
        >
            <nav className="flex items-center justify-between w-full max-w-6xl mx-auto px-4">
                <div className="flex items-center justify-between gap-24 w-full">
                    {/* Logo */}
                    <Link
                        href="/"
                        className={`relative group py-2 px-2 text-sm lg:text-base transition-all ${
                            pathname === "/"
                                ? "text-pink-400 font-semibold"
                                : "text-white"
                        }`}
                    >
                        <div className="relative flex items-center">
                            <Image
                                src="/images/logo.png"
                                alt="SkillKwiz Logo"
                                width={200}
                                height={80}
                                priority
                                className="w-[200px] h-[80px] object-contain"
                            />
                        </div>
                    </Link>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700 focus:outline-none z-20"
                        onClick={toggleMenu}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex md:items-center gap-5">
                        {NAV_LINKS.map(({ href, label }) => {
                            const isActive = pathname === href;
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`relative group py-2 px-2 text-sm md:px-4 lg:text-base transition-all ${
                                        isActive
                                            ? "text-pink-400 font-semibold"
                                            : "text-gray-700"
                                    }`}
                                >
                                    <span>{label}</span>
                                    <span className="absolute left-0 bottom-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-pink-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <div className="md:hidden flex flex-col items-center py-4 bg-white rounded-b-3xl absolute top-0 left-0 w-full pt-16 shadow-lg transition-all duration-300 ease-in-out">
                        {NAV_LINKS.map(({ href, label }) => {
                            const isActive = pathname === href;
                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`relative group py-3 text-lg w-full text-center transition-all ${
                                        isActive
                                            ? "text-pink-400 font-semibold"
                                            : "text-gray-700"
                                    }`}
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <span>{label}</span>
                                    <span className="absolute left-1/4 right-1/4 bottom-0 w-1/2 h-0.5 bg-gradient-to-r from-blue-600 to-pink-400 transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
                                </Link>
                            );
                        })}
                    </div>
                )}
            </nav>
        </div>
    );
}
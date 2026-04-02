"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? "backdrop-blur-md bg-background/80 border-b border-border-subtle" 
        : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="font-heading text-xl font-bold hover:text-electric-blue transition-colors duration-200">
          SpyBrief
        </Link>
        
        {/* Nav links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm text-muted-text hover:text-foreground transition-colors duration-200">
            Features
          </a>
          <a href="#" className="text-sm text-muted-text hover:text-foreground transition-colors duration-200">
            Pricing
          </a>
          <a href="#" className="text-sm text-muted-text hover:text-foreground transition-colors duration-200">
            Blog
          </a>
        </div>
        
        {/* CTA */}
        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:block text-sm text-muted-text hover:text-foreground transition-colors duration-200">
            Sign in
          </a>
          <Link
            href="/onboarding"
            className="px-4 py-2 bg-electric-blue hover:bg-blue-500 text-white text-sm font-semibold rounded-lg transition-all duration-200 hover:shadow-blue-glow"
          >
            Start Free Trial
          </Link>
        </div>
      </div>
    </nav>
  );
}

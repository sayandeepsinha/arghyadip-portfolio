"use client";

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar({ name = "Arghyadip Sinha" }: { name?: string }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="w-full sticky md:relative top-0 z-50">
      <div className="w-full bg-[#FFFCFE]/90 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 border-b border-dotted border-black flex items-center justify-between relative z-50">
          <Link href="/" className="flex items-center gap-2 group" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="w-6 h-6 bg-black rounded-full relative overflow-hidden group-hover:scale-110 transition-transform">
              <div className="absolute inset-0 m-auto w-2 h-2 bg-white rounded-full"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white transform -translate-y-1/2"></div>
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-white transform -translate-x-1/2"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white transform -translate-y-1/2 rotate-45"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white transform -translate-y-1/2 -rotate-45"></div>
            </div>
            <span className="text-xl font-medium tracking-tight">{name}</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              <Link href="/" className="hover:font-medium transition-all text-sm uppercase tracking-widest font-semibold">
                [ Home ]
              </Link>
              <Link href="/portfolio" className="hover:font-medium transition-all text-sm uppercase tracking-widest font-semibold">
                [ Portfolio ]
              </Link>
              <Link href="/blog" className="hover:font-medium transition-all text-sm uppercase tracking-widest font-semibold">
                [ Blog ]
              </Link>
            </nav>

            <Link 
              href="/#contact" 
              className="px-6 py-2 border border-black rounded-xl text-sm font-bold bg-[#FFFCFE] shadow-offset hover:shadow-none hover:translate-y-1 hover:translate-x-1 transition-all"
            >
              Contact
            </Link>
          </div>

          <button 
            className="md:hidden p-2 border border-black rounded-xl bg-[#FFFCFE] shadow-offset hover:shadow-none active:translate-y-1 active:translate-x-1 transition-all"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 w-full bg-[#FFFCFE]/90 backdrop-blur-sm border-b border-black shadow-lg py-6 px-4 md:hidden z-40 flex flex-col items-center gap-6"
          >
            <nav className="flex flex-col items-center gap-4">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-semibold transition-all uppercase tracking-widest">
                [ Home ]
              </Link>
              <Link href="/portfolio" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-semibold transition-all uppercase tracking-widest">
                [ Portfolio ]
              </Link>
              <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)} className="text-base font-semibold transition-all uppercase tracking-widest">
                [ Blog ]
              </Link>
            </nav>
            <div className="w-16 h-[1px] bg-gray-200"></div>
            <Link 
              href="/#contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-10 py-3 border border-black rounded-xl text-base font-bold bg-[#FFFCFE] shadow-offset hover:shadow-none hover:translate-y-1 hover:translate-x-1 transition-all"
            >
              Contact
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

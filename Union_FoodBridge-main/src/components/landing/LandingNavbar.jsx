import React, { useState } from 'react';
import { Utensils, LogIn, Menu, X } from 'lucide-react';

export default function LandingNavbar({ onNavigate, activeSection = 'home' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home', key: 'home' },
    { label: 'About Us', href: '#mission', key: 'about' },
    { label: 'How It Works', href: '#how-it-works', key: 'how' },
    { label: 'Impact', href: '#impact', key: 'impact' },
  ];

  return (
    <header className="fixed top-3 inset-x-0 z-50 px-4 sm:px-6 pointer-events-none">
      <div className="max-w-6xl mx-auto">
        <nav className="pointer-events-auto bg-[#0d0d11]/95 backdrop-blur-md text-white rounded-2xl sm:rounded-full px-5 py-3 sm:py-2.5 shadow-2xl border border-white/10 flex items-center justify-between transition-all">
          
          {/* Brand Logo (Uber Eats styled: Union in white, Food Bridge in Orange) */}
          <a
            href="#home"
            className="flex items-center space-x-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF5722] to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/30 group-hover:scale-105 transition-transform">
              <Utensils className="w-5 h-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white">
                Union <span className="text-[#FF5722]">Food Bridge</span>
              </span>
              <span className="text-[9px] uppercase tracking-widest text-zinc-400 font-semibold mt-0.5">
                Surplus Redistribution
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.key;
              return (
                <a
                  key={link.key}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    isActive ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#FF5722] rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Action: Login Pill Button */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigate('login')}
              className="bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-orange-500/25 flex items-center space-x-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-zinc-300 hover:text-white rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="pointer-events-auto md:hidden mt-2 bg-[#0d0d11]/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl text-white space-y-3 animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-xl text-sm font-medium text-zinc-200 hover:bg-white/10 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigate('login'); }}
                className="w-full bg-[#FF5722] hover:bg-[#E64A19] text-white py-2.5 rounded-xl font-semibold text-sm transition-all flex items-center justify-center space-x-2"
              >
                <LogIn className="w-4 h-4" />
                <span>Go to Login / Sign In</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

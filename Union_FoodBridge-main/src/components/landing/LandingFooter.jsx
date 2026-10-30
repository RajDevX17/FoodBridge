import React from 'react';
import { Utensils, Heart, ArrowUp, Github, ExternalLink } from 'lucide-react';

export default function LandingFooter({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0e0e12] text-zinc-400 pt-16 pb-12 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-800">
          
          {/* Brand & Mission Statement */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#FF5722] to-amber-500 flex items-center justify-center text-white shadow-md">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                Union <span className="text-[#FF5722]">Food Bridge</span>
              </span>
            </div>

            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Empowering food businesses and local communities to bridge the gap between excess surplus and hunger through instant proximity routing, AI freshness verification, and zero food waste logistics.
            </p>

            <div className="text-[11px] text-zinc-500 flex items-center space-x-1.5 pt-1">
              <span>Built with pride for Build With Bharat Hackathon</span>
              <span>•</span>
              <span>Team UNION</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#mission" className="hover:text-white transition-colors">Our Mission</a></li>
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#impact" className="hover:text-white transition-colors">Live Impact</a></li>
            </ul>
          </div>

          {/* Portals */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Access Portals</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('login', { role: 'SURPLUS_PARTNER' })}
                  className="hover:text-[#FF5722] transition-colors text-left"
                >
                  Surplus Partner Dashboard
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('login', { role: 'RECIPIENT' })}
                  className="hover:text-emerald-400 transition-colors text-left"
                >
                  Verified Recipient Food Feed
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('login')}
                  className="hover:text-white transition-colors text-left"
                >
                  Sign In / Register
                </button>
              </li>
            </ul>
          </div>

          {/* Action / Back to top */}
          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-zinc-800 hover:bg-[#FF5722] hover:text-white text-zinc-300 transition-all flex items-center justify-center shadow-lg"
              title="Back to top"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
            <div className="text-[11px] text-zinc-500 mt-6 md:mt-0 text-left md:text-right">
              <div>NSUT Main Campus</div>
              <div>Sector 3, Dwarka, New Delhi</div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-4">
          <div>
            © 2026 Union Food Bridge • Universal Surplus Food Redistribution Network. All rights reserved.
          </div>
          <div className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>for Zero Hunger</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

import React, { useState } from 'react';
import LandingNavbar from './LandingNavbar';
import HeroSection from './HeroSection';
import TrustedPartners from './TrustedPartners';
import MissionSection from './MissionSection';
import HowItWorksSection from './HowItWorksSection';
import ImpactSection from './ImpactSection';
import LandingFooter from './LandingFooter';
import { X, Play, Sparkles, CheckCircle2 } from 'lucide-react';

export default function LandingPage({ onNavigate, liveMetrics }) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-[#FF5722] selection:text-white">
      
      {/* Floating Dark Pill Navbar directly matching reference design */}
      <LandingNavbar onNavigate={onNavigate} />

      {/* Main Single Page Content */}
      <main>
        {/* 1. Hero Section */}
        <HeroSection
          onNavigate={onNavigate}
          onOpenVideoModal={() => setShowVideoModal(true)}
        />

        {/* 2. Trusted Partners Ribbon */}
        <TrustedPartners />

        {/* 3. Our Mission / "Discover Who We Are" warm container card */}
        <MissionSection onNavigate={onNavigate} />

        {/* 4. How It Works Section */}
        <HowItWorksSection onNavigate={onNavigate} />

        {/* 5. Impact Metrics Section */}
        <ImpactSection liveMetrics={liveMetrics} />
      </main>

      {/* 6. Footer */}
      <LandingFooter onNavigate={onNavigate} />

      {/* Video Demonstration Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-zinc-900 border border-zinc-700 text-white rounded-3xl p-6 max-w-2xl w-full shadow-2xl relative space-y-4">
            
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full bg-zinc-800/80 hover:bg-zinc-700 transition-colors"
              aria-label="Close video preview"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-[#FF5722]">
              <Sparkles className="w-4 h-4" />
              <span>Platform Interactive Walkthrough</span>
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
              Union Food Bridge: Zero Waste Ecosystem
            </h3>

            {/* Video player placeholder card */}
            <div className="relative aspect-video rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-[#FF5722] text-white flex items-center justify-center shadow-lg shadow-orange-500/30 mb-3 animate-pulse">
                <Play className="w-7 h-7 fill-current ml-1" />
              </div>
              <h4 className="font-bold text-sm text-zinc-200">Interactive Redistribution Simulation</h4>
              <p className="text-xs text-zinc-500 max-w-md mt-1">
                From restaurant kitchen surplus logging to AI freshness score and NGO QR handshake pickup.
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                  ⚡ 12-Min Proximity Match
                </span>
                <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                  🤖 Gemini AI Freshness
                </span>
                <span className="px-2.5 py-1 rounded-full bg-zinc-800 text-[10px] text-zinc-300 font-medium">
                  🔐 Offline QR Handshake
                </span>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => { setShowVideoModal(false); onNavigate('login'); }}
                className="px-6 py-2.5 rounded-full bg-[#FF5722] hover:bg-[#E64A19] text-white font-bold text-xs transition-colors"
              >
                Experience Live App Now
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

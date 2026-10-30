import React from 'react';
import { ArrowRight, Play, Zap, ShieldCheck, MapPin, Star, Clock, CheckCircle2, Utensils, HeartHandshake } from 'lucide-react';

export default function HeroSection({ onNavigate, onOpenVideoModal }) {
  return (
    <section id="home" className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#FFFBF7] via-[#FFFFFF] to-[#FBFBFC]">
      {/* Decorative background culinary splashes */}
      <div className="absolute top-12 left-4 w-48 h-48 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-8 left-1/3 w-64 h-64 bg-emerald-400/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating culinary graphic accents */}
      <div className="absolute top-24 left-8 text-2xl select-none opacity-40 animate-floatSlow pointer-events-none hidden sm:block">
        🌿
      </div>
      <div className="absolute top-48 left-1/4 text-xl select-none opacity-30 pointer-events-none hidden sm:block" style={{ animationDelay: '1.5s' }}>
        ✨
      </div>
      <div className="absolute bottom-20 right-12 text-2xl select-none opacity-40 animate-floatSlow pointer-events-none hidden sm:block" style={{ animationDelay: '2s' }}>
        🍲
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, subtext, CTAs, badges */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Tag pill */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#FF5722] text-xs font-bold uppercase tracking-wider shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#FF5722] animate-pulse" />
              <span>Zero Food Waste • Direct Community Handoff</span>
            </div>

            {/* Main Headline with organic circle outline on key word */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-[#111827] tracking-tight leading-[1.12]">
              Get Surplus Meals{' '}
              <span className="relative inline-block whitespace-nowrap">
                <span className="relative z-10 text-[#FF5722]">Rescued</span>
                {/* SVG Organic Loop Ring directly inspired by reference design */}
                <svg
                  className="absolute -inset-x-3 -inset-y-1.5 w-[calc(100%+24px)] h-[calc(100%+12px)] -z-0 pointer-events-none stroke-[#FF5722] fill-none opacity-90"
                  viewBox="0 0 200 65"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M 12,32 C 10,12 80,4 165,12 C 195,16 198,42 165,54 C 110,66 22,60 14,42 C 10,32 30,18 70,16"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="400"
                    strokeDashoffset="0"
                  />
                </svg>
              </span>{' '}
              & Delivered Anywhere Today
            </h1>

            {/* Subtitle */}
            <p className="text-zinc-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Connecting surplus food from restaurants, banquet halls, hostels, and grocery stores with verified shelters and community kitchens in real time. Fast, reliable, and verified.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={() => onNavigate('login')}
                className="bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white px-7 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all shadow-xl shadow-orange-500/30 flex items-center space-x-2 group"
              >
                <span>List Food / Join Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenVideoModal}
                className="inline-flex items-center space-x-3 px-5 py-3.5 rounded-full text-zinc-800 hover:text-black font-semibold text-sm transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-orange-100 text-[#FF5722] flex items-center justify-center group-hover:bg-[#FF5722] group-hover:text-white transition-all shadow-sm">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </div>
                <span>Watch Video</span>
              </button>
            </div>

            {/* Bottom 2 Feature Badges directly matching reference design */}
            <div className="pt-6 sm:pt-8 border-t border-zinc-200/80 grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 text-left">
              
              {/* Badge 1 */}
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full bg-zinc-900 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <Zap className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 leading-tight">Fastest Service</h4>
                  <p className="text-xs text-zinc-500 font-medium">12 Mins Avg Match</p>
                </div>
              </div>

              {/* Badge 2 */}
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-full bg-zinc-900 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 leading-tight">100% Quality Safe</h4>
                  <p className="text-xs text-zinc-500 font-medium">Maintains Freshness</p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Mobile App Mockup + Volunteer Delivery Image */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Background container glow */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-orange-200/40 via-amber-100/30 to-transparent rounded-3xl blur-2xl -z-10" />

            {/* Courier / Delivery Visual Frame */}
            <div className="relative w-full max-w-md">
              
              {/* Courier Hero Image Cutout Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-zinc-200/60 bg-zinc-900">
                <img
                  src="https://images.unsplash.com/photo-1617347454431-f49d7ff5c3b1?q=80&w=900&auto=format&fit=crop"
                  alt="Delivery hero delivering fresh surplus food on bicycle"
                  className="w-full h-80 sm:h-96 object-cover object-center filter brightness-95"
                  loading="lazy"
                />
                
                {/* Gradient overlay for high contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-white/40 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center font-bold">
                      <HeartHandshake className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-zinc-900">Volunteer Dispatch</div>
                      <div className="text-[11px] text-zinc-500">Taj Palace → Akshaya Patra</div>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    Active Pickup
                  </span>
                </div>
              </div>

              {/* Floating Mobile Phone Mockup (overlapping right corner like reference design) */}
              <div className="absolute -bottom-10 -left-6 sm:-left-12 w-64 sm:w-72 bg-white rounded-3xl p-3 shadow-2xl border-4 border-zinc-900 animate-fadeIn hidden sm:block">
                
                {/* Phone Notch / Speaker */}
                <div className="w-20 h-3 bg-zinc-900 rounded-full mx-auto mb-2" />

                {/* Phone Screen Header */}
                <div className="px-2 pb-2 flex items-center justify-between border-b border-zinc-100">
                  <span className="text-[11px] font-bold text-zinc-900">My Surplus Cart</span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-orange-100 text-[#FF5722]">
                    Free Food
                  </span>
                </div>

                {/* Listing item 1 */}
                <div className="p-2 mt-2 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center space-x-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop"
                    alt="Dal Makhani and Rice"
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-bold text-zinc-900 truncate">Dal Makhani & Rice</div>
                    <div className="text-[9px] text-zinc-500 flex items-center space-x-1">
                      <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                      <span>4.9 (180 servings)</span>
                    </div>
                    <div className="text-[10px] font-bold text-[#FF5722] mt-0.5">Free Handoff</div>
                  </div>
                </div>

                {/* Listing item 2 */}
                <div className="p-2 mt-1.5 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center space-x-2.5">
                  <img
                    src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=200&auto=format&fit=crop"
                    alt="Artisan Loaves"
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-bold text-zinc-900 truncate">Artisan Loaves & Buns</div>
                    <div className="text-[9px] text-zinc-500 flex items-center space-x-1">
                      <Star className="w-2.5 h-2.5 text-amber-500 fill-amber-500" />
                      <span>4.8 (120 servings)</span>
                    </div>
                    <div className="text-[10px] font-bold text-[#FF5722] mt-0.5">Free Handoff</div>
                  </div>
                </div>

                {/* Pickup Address info */}
                <div className="mt-2 p-2 rounded-xl bg-orange-50/60 border border-orange-100 text-[10px] flex items-center space-x-1.5 text-zinc-700">
                  <MapPin className="w-3 h-3 text-[#FF5722] flex-shrink-0" />
                  <span className="truncate">Sardar Patel Marg, New Delhi</span>
                </div>

                {/* Action button in phone */}
                <div className="mt-2.5">
                  <button
                    onClick={() => onNavigate('login')}
                    className="w-full py-2 bg-[#FF5722] text-white rounded-xl font-bold text-[11px] shadow-sm hover:bg-[#E64A19] transition-colors"
                  >
                    Confirm Food Claim
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

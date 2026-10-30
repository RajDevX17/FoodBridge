import React from 'react';
import { ArrowRight, Star, ShieldCheck, Heart, Sparkles, CheckCircle2 } from 'lucide-react';

export default function MissionSection({ onNavigate }) {
  return (
    <section id="mission" className="py-16 sm:py-24 bg-[#FAFAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Large Rounded Warm Container directly from Reference Design */}
        <div className="relative rounded-3xl sm:rounded-[2.5rem] bg-[#F4F5F8] border border-zinc-200/80 p-6 sm:p-12 lg:p-16 overflow-hidden shadow-sm">
          
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-orange-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-300/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            
            {/* Left Column: Smartphone Mockup with Food Item & Freshness Splash */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[290px] sm:max-w-[310px] bg-white rounded-[2.5rem] p-4 shadow-2xl border-4 border-zinc-900 relative">
                
                {/* Phone Speaker Notch */}
                <div className="w-24 h-4 bg-zinc-900 rounded-full mx-auto mb-3" />

                {/* Top bar inside mockup */}
                <div className="flex items-center justify-between text-xs text-zinc-500 pb-2 px-1">
                  <span className="font-semibold text-zinc-800">Surplus Item Details</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    Safe & Fresh
                  </span>
                </div>

                {/* Hero Dish Image with Splash Effect */}
                <div className="relative rounded-2xl overflow-hidden mt-1 bg-gradient-to-tr from-amber-50 to-orange-100 p-2 text-center">
                  <img
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop"
                    alt="Wholesome Mediterranean Warm Meal"
                    className="w-full h-44 object-cover rounded-xl shadow-md"
                  />
                  
                  {/* Floating AI Score badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full shadow-lg border border-emerald-500/30 flex items-center space-x-1 text-[10px] font-bold text-emerald-700">
                    <Sparkles className="w-3 h-3 text-emerald-500" />
                    <span>AI Score: 94.5%</span>
                  </div>
                </div>

                {/* Title & Price */}
                <div className="mt-3 px-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-bold text-sm text-zinc-900">Assorted Grain & Dal Bowl</h4>
                      <p className="text-[10px] text-zinc-500">Taj Palace Banquet • Hot Cooked</p>
                    </div>
                    <span className="text-xs font-bold text-[#FF5722] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200">
                      FREE
                    </span>
                  </div>

                  {/* Rating & Distance */}
                  <div className="flex items-center space-x-2 mt-2 text-[10px] text-zinc-600">
                    <div className="flex items-center space-x-0.5 text-amber-500">
                      <Star className="w-3 h-3 fill-amber-500" />
                      <span className="font-bold">4.9</span>
                      <span className="text-zinc-400">(150+ reviews)</span>
                    </div>
                    <span>•</span>
                    <span className="font-semibold text-zinc-700">2.1 km away</span>
                  </div>

                  {/* Nutritional & Servings pills */}
                  <div className="grid grid-cols-3 gap-1.5 mt-3 text-center">
                    <div className="bg-zinc-50 p-1.5 rounded-lg border border-zinc-100">
                      <div className="text-[9px] text-zinc-400 uppercase font-semibold">Servings</div>
                      <div className="text-xs font-bold text-zinc-800">180</div>
                    </div>
                    <div className="bg-zinc-50 p-1.5 rounded-lg border border-zinc-100">
                      <div className="text-[9px] text-zinc-400 uppercase font-semibold">Weight</div>
                      <div className="text-xs font-bold text-zinc-800">54 kg</div>
                    </div>
                    <div className="bg-zinc-50 p-1.5 rounded-lg border border-zinc-100">
                      <div className="text-[9px] text-zinc-400 uppercase font-semibold">Shelf Life</div>
                      <div className="text-xs font-bold text-emerald-600">5.2 hrs</div>
                    </div>
                  </div>

                  {/* Description snippet */}
                  <p className="text-[10px] text-zinc-500 mt-2.5 line-clamp-2 leading-relaxed">
                    Freshly prepared banquet dal with steamed rice. Maintained in heated containers, sealed food-grade packaging.
                  </p>

                  {/* Orange button */}
                  <button
                    onClick={() => onNavigate('login')}
                    className="w-full mt-3 py-2.5 bg-[#FF5722] hover:bg-[#E64A19] text-white rounded-xl font-bold text-xs shadow-md transition-colors flex items-center justify-center space-x-1.5"
                  >
                    <span>Reserve for Shelter</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

            {/* Right Column: Mission Content, Learn More, Stats Pill */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-100/70 text-[#FF5722] text-xs font-bold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5" />
                <span>Our Core Purpose</span>
              </div>

              <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#111827] tracking-tight leading-tight">
                Discover Who We Are And Why Food Heroes Trust Us
              </h2>

              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                At Union Food Bridge, we are passionate about eliminating food waste while solving hunger in our cities. Every day, tons of fresh, high-quality edible meals are discarded simply due to logistics gaps.
              </p>

              <p className="text-zinc-600 text-sm sm:text-base leading-relaxed">
                We empower restaurants, banquet halls, university canteens, and supermarkets to dispatch surplus food in seconds, automatically matching them with verified NGOs, orphanages, and community shelters.
              </p>

              {/* Checklist bullets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-left">
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm font-semibold text-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Real-time proximity routing</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm font-semibold text-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Gemini AI freshness verification</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm font-semibold text-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Cryptographic QR pickup verification</span>
                </div>
                <div className="flex items-center space-x-2.5 text-xs sm:text-sm font-semibold text-zinc-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <span>Transparent public trust ledger</span>
                </div>
              </div>

              {/* Orange Pill Button matching Reference Design */}
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('login')}
                  className="bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white px-7 py-3 rounded-full font-bold text-sm transition-all shadow-lg shadow-orange-500/25 inline-flex items-center space-x-2"
                >
                  <span>Learn more & Join</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Bottom Metrics Pill Card directly mirroring reference design */}
              <div className="mt-8 p-4 rounded-2xl bg-white shadow-md border border-zinc-200/70 flex flex-wrap items-center justify-around sm:justify-between gap-4 max-w-lg mx-auto lg:mx-0">
                
                {/* Visual Thumbnail / Icon */}
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 rounded-xl bg-orange-100 text-[#FF5722] flex items-center justify-center font-bold">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold text-zinc-900">Zero Waste</div>
                    <div className="text-[10px] text-zinc-500">Verified Mission</div>
                  </div>
                </div>

                <div className="h-8 w-px bg-zinc-200 hidden sm:block" />

                {/* Stat 1 */}
                <div className="text-center sm:text-left">
                  <div className="text-xl sm:text-2xl font-display font-extrabold text-zinc-900">
                    15k+
                  </div>
                  <div className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                    Meals Rescued
                  </div>
                </div>

                <div className="h-8 w-px bg-zinc-200 hidden sm:block" />

                {/* Stat 2 */}
                <div className="text-center sm:text-left">
                  <div className="text-xl sm:text-2xl font-display font-extrabold text-[#FF5722]">
                    98%
                  </div>
                  <div className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider">
                    Handoff Success
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

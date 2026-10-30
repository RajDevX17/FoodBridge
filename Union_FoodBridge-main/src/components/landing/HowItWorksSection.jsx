import React from 'react';
import { PlusCircle, Cpu, QrCode, ArrowRight } from 'lucide-react';

export default function HowItWorksSection({ onNavigate }) {
  const steps = [
    {
      step: '01',
      title: 'Partner Lists Surplus',
      desc: 'Restaurants, cafés, canteens, and caterers submit available edible food with quantity, category, and preparation time in under 60 seconds.',
      icon: PlusCircle,
      badge: 'Step 1 • Partner',
      tagColor: 'text-[#FF5722] bg-orange-50 border-orange-200',
    },
    {
      step: '02',
      title: 'AI Proximity Matching',
      desc: 'Our engine computes freshness decay curves, finds verified recipient shelters within a 15-minute radius, and triggers instant dispatch notifications.',
      icon: Cpu,
      badge: 'Step 2 • Matching Engine',
      tagColor: 'text-amber-600 bg-amber-50 border-amber-200',
    },
    {
      step: '03',
      title: 'QR Handshake & Handoff',
      desc: 'Recipients arrive for pickup and complete an offline-resilient QR scan. Both parties exchange trust ratings, and impact stats update live.',
      icon: QrCode,
      badge: 'Step 3 • Verified Handoff',
      tagColor: 'text-emerald-600 bg-emerald-50 border-emerald-200',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-white border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-orange-50 text-[#FF5722] text-xs font-bold uppercase tracking-wider mb-3">
            <span>Seamless Workflow</span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-900 tracking-tight">
            How Union Food Bridge Works
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-3">
            A lightning-fast, verified 3-step loop turning potential food waste into nourishing community meals.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative bg-[#F9FAFB] hover:bg-white rounded-3xl p-8 border border-zinc-200/80 hover:border-orange-300 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Step watermarked number */}
                <div className="absolute top-6 right-6 font-display font-black text-4xl text-zinc-200/80 group-hover:text-orange-200 transition-colors">
                  {item.step}
                </div>

                <div>
                  {/* Icon badge */}
                  <div className="w-14 h-14 rounded-2xl bg-white shadow-md border border-zinc-200/60 text-[#FF5722] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#FF5722] group-hover:text-white transition-all mb-6">
                    <Icon className="w-7 h-7" />
                  </div>

                  <span className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${item.tagColor}`}>
                    {item.badge}
                  </span>

                  <h3 className="font-display font-bold text-xl text-zinc-900 group-hover:text-[#FF5722] transition-colors mb-3">
                    {item.title}
                  </h3>

                  <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-200/60 flex items-center justify-between text-xs text-zinc-500 font-semibold group-hover:text-[#FF5722]">
                  <span>Explore Workflow</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

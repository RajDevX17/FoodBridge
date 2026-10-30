import React from 'react';
import { Utensils, Leaf, Scale, Building2, TrendingUp, Info } from 'lucide-react';

export default function ImpactSection({ liveMetrics }) {
  const metrics = [
    {
      title: 'Meals Rescued',
      value: liveMetrics?.total_meals_rescued ? liveMetrics.total_meals_rescued.toLocaleString() : '15,420',
      change: '+18% this month',
      subtext: 'Nourishing local communities',
      icon: Utensils,
      color: 'text-[#FF5722]',
      bg: 'bg-orange-50 border-orange-200/80',
    },
    {
      title: 'Edible Food Diverted',
      value: liveMetrics?.total_food_saved_tonnes ? `${liveMetrics.total_food_saved_tonnes} T` : '4.6 Tonnes',
      change: 'Zero food to landfill',
      subtext: 'Redirected to hungry mouths',
      icon: Scale,
      color: 'text-amber-600',
      bg: 'bg-amber-50 border-amber-200/80',
    },
    {
      title: 'Atmospheric CO₂ Avoided',
      value: liveMetrics?.total_co2_avoided_kg ? `${(liveMetrics.total_co2_avoided_kg / 1000).toFixed(1)}t` : '38.5 Tonnes',
      change: '2.5 kg CO₂ per meal',
      subtext: 'Methane emissions prevented',
      icon: Leaf,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50 border-emerald-200/80',
    },
    {
      title: 'Verified NGO Shelters',
      value: liveMetrics?.active_ngo_partners || 54,
      change: 'Delhi NCR Network',
      subtext: 'Orphanages, shelters & kitchens',
      icon: Building2,
      color: 'text-blue-600',
      bg: 'bg-blue-50 border-blue-200/80',
    },
  ];

  return (
    <section id="impact" className="py-16 sm:py-24 bg-[#FBFBFC] border-t border-zinc-200/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-3">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Measurable Community Impact</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-900 tracking-tight">
              Real Numbers, Real Change
            </h2>
            <p className="text-zinc-600 text-sm sm:text-base mt-2 max-w-xl">
              Track our collective environmental and civic footprint as surplus meals are saved from landfills every hour.
            </p>
          </div>

          {/* Clear Demo Data Notice */}
          <div className="mt-4 md:mt-0 flex items-center space-x-2 text-xs text-zinc-500 bg-white px-3.5 py-2 rounded-xl border border-zinc-200 shadow-sm">
            <Info className="w-4 h-4 text-[#FF5722] flex-shrink-0" />
            <span>*Demonstration figures for the hackathon prototype</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    {item.title}
                  </span>
                  <div className={`w-11 h-11 rounded-2xl border flex items-center justify-center ${item.bg}`}>
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                </div>

                <div className="my-6">
                  <div className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-900 tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold text-emerald-600 mt-1 flex items-center space-x-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>{item.change}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-zinc-100 text-[11px] text-zinc-500 font-medium">
                  {item.subtext}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { Building2, Landmark, Store, UtensilsCrossed, ShieldCheck, Heart } from 'lucide-react';

export default function TrustedPartners() {
  const partners = [
    { name: 'Akshaya Patra', type: 'NGO Food Foundation', icon: Heart },
    { name: 'Taj Palace Kitchens', type: 'Hospitality Partner', icon: UtensilsCrossed },
    { name: 'Robin Hood Army', type: 'Community Volunteers', icon: ShieldCheck },
    { name: 'NSUT Dining Hall', type: 'University Canteen', icon: Landmark },
    { name: 'Feeding India', type: 'Civic Food Bank', icon: Building2 },
    { name: "Haldiram's Kitchen", type: 'Food Partner', icon: Store },
  ];

  return (
    <section className="py-12 bg-white border-y border-zinc-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        
        <p className="text-sm font-bold uppercase tracking-wider text-zinc-500 mb-8">
          Trusted by 1000+ Partners & Verified Community Shelters
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-center">
          {partners.map((partner, idx) => {
            const Icon = partner.icon;
            return (
              <div
                key={idx}
                className="group flex flex-col items-center justify-center p-3 rounded-2xl border border-transparent hover:border-zinc-200 hover:bg-zinc-50 transition-all cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-100 group-hover:bg-orange-50 text-zinc-500 group-hover:text-[#FF5722] flex items-center justify-center transition-colors mb-2">
                  <Icon className="w-6 h-6" />
                </div>
                <span className="font-bold text-xs text-zinc-800 tracking-tight text-center">
                  {partner.name}
                </span>
                <span className="text-[10px] text-zinc-400 mt-0.5">
                  {partner.type}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

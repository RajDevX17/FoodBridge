import React, { useState } from 'react';
import { Trophy, Medal, Award, Star, Flame, Utensils, TrendingUp, Info, ShieldCheck } from 'lucide-react';

export default function PartnerLeaderboard({ user }) {
  const [timeframe, setTimeframe] = useState('ALL_TIME'); // 'MONTH' | 'ALL_TIME' | 'WEEK'

  // Leaderboard data with clear metrics and current partner highlighted
  const leaderboardData = [
    {
      rank: 1,
      name: 'NSUT Campus Dining Hall',
      category: 'University Canteen',
      listings_donated: 84,
      quantity_kg: 2850,
      meals_supported: 9500,
      avg_rating: 4.97,
      co2_saved_tonnes: 7.1,
      isCurrentUser: false,
    },
    {
      rank: 2,
      name: user?.name || 'Taj Palace Banquet Kitchen',
      category: 'Banquet & Hospitality',
      listings_donated: 62,
      quantity_kg: 2180,
      meals_supported: 7260,
      avg_rating: 4.92,
      co2_saved_tonnes: 5.4,
      isCurrentUser: true, // HIGHLIGHT CURRENT PARTNER
    },
    {
      rank: 3,
      name: "Haldiram's Sweets & Kitchen",
      category: 'Restaurant & Sweets',
      listings_donated: 48,
      quantity_kg: 1650,
      meals_supported: 5500,
      avg_rating: 4.89,
      co2_saved_tonnes: 4.1,
      isCurrentUser: false,
    },
    {
      rank: 4,
      name: 'Bikanervala Sweets Dwarka',
      category: 'Bakery & Quick Service',
      listings_donated: 41,
      quantity_kg: 1240,
      meals_supported: 4130,
      avg_rating: 4.88,
      co2_saved_tonnes: 3.1,
      isCurrentUser: false,
    },
    {
      rank: 5,
      name: 'The Oberoi Gourmet Bakery',
      category: 'Hospitality Partner',
      listings_donated: 34,
      quantity_kg: 980,
      meals_supported: 3260,
      avg_rating: 4.86,
      co2_saved_tonnes: 2.4,
      isCurrentUser: false,
    },
    {
      rank: 6,
      name: 'Dominos Pizza Dwarka Hub',
      category: 'Cloud Kitchen',
      listings_donated: 28,
      quantity_kg: 790,
      meals_supported: 2630,
      avg_rating: 4.84,
      co2_saved_tonnes: 1.9,
      isCurrentUser: false,
    },
  ];

  const top3 = [leaderboardData[0], leaderboardData[1], leaderboardData[2]];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
              Surplus Donor Leaderboard
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200">
              Rank #2 Overall
            </span>
          </div>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Honoring restaurants, dining halls, and caterers leading the zero food waste movement
          </p>
        </div>

        {/* Demo Notice */}
        <div className="flex items-center space-x-1.5 text-xs text-zinc-500 bg-white px-3.5 py-1.5 rounded-xl border border-zinc-200 shadow-sm self-start sm:self-auto">
          <Info className="w-3.5 h-3.5 text-[#FF5722]" />
          <span>Demo figures for hackathon prototype</span>
        </div>
      </div>

      {/* Top 3 Attractive Podium Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
        
        {/* Rank 2 (Silver) */}
        <div className="order-2 md:order-1 bg-gradient-to-b from-zinc-50 to-white rounded-3xl p-6 border-2 border-zinc-300 shadow-md relative text-center">
          <div className="w-12 h-12 rounded-2xl bg-zinc-200 text-zinc-700 flex items-center justify-center font-bold text-lg mx-auto mb-3 shadow-inner">
            🥈 2nd
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FF5722] text-white text-[10px] font-bold uppercase tracking-wider">
            Your Kitchen
          </span>
          <h3 className="font-display font-bold text-base text-zinc-900 mt-2">
            {top3[1].name}
          </h3>
          <p className="text-xs text-zinc-500">{top3[1].category}</p>

          <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className="font-extrabold text-zinc-900">{top3[1].meals_supported.toLocaleString()}</div>
              <div className="text-[10px] text-zinc-400">Meals Rescued</div>
            </div>
            <div>
              <div className="font-extrabold text-emerald-600">{top3[1].avg_rating} ★</div>
              <div className="text-[10px] text-zinc-400">Trust Score</div>
            </div>
          </div>
        </div>

        {/* Rank 1 (Gold - Center & Elevated) */}
        <div className="order-1 md:order-2 bg-gradient-to-b from-amber-50 to-white rounded-3xl p-7 border-2 border-amber-400 shadow-xl relative text-center -translate-y-2">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-400 text-zinc-900 font-extrabold text-[10px] uppercase tracking-wider rounded-full shadow-md flex items-center space-x-1">
            <Trophy className="w-3 h-3" />
            <span>Grand Champion</span>
          </div>
          
          <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-2xl mx-auto mb-3 mt-2 shadow-inner">
            🥇 1st
          </div>
          <h3 className="font-display font-extrabold text-lg text-zinc-900">
            {top3[0].name}
          </h3>
          <p className="text-xs text-zinc-500">{top3[0].category}</p>

          <div className="mt-5 pt-4 border-t border-amber-100 grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className="font-black text-xl text-zinc-900">{top3[0].meals_supported.toLocaleString()}</div>
              <div className="text-[10px] text-zinc-500 font-semibold uppercase">Meals Rescued</div>
            </div>
            <div>
              <div className="font-black text-xl text-amber-600">{top3[0].avg_rating} ★</div>
              <div className="text-[10px] text-zinc-500 font-semibold uppercase">Trust Score</div>
            </div>
          </div>
        </div>

        {/* Rank 3 (Bronze) */}
        <div className="order-3 md:order-3 bg-gradient-to-b from-amber-50/40 to-white rounded-3xl p-6 border-2 border-amber-700/30 shadow-md relative text-center">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-lg mx-auto mb-3 shadow-inner">
            🥉 3rd
          </div>
          <h3 className="font-display font-bold text-base text-zinc-900 mt-2">
            {top3[2].name}
          </h3>
          <p className="text-xs text-zinc-500">{top3[2].category}</p>

          <div className="mt-4 pt-4 border-t border-zinc-100 grid grid-cols-2 gap-2 text-xs">
            <div>
              <div className="font-extrabold text-zinc-900">{top3[2].meals_supported.toLocaleString()}</div>
              <div className="text-[10px] text-zinc-400">Meals Rescued</div>
            </div>
            <div>
              <div className="font-extrabold text-amber-600">{top3[2].avg_rating} ★</div>
              <div className="text-[10px] text-zinc-400">Trust Score</div>
            </div>
          </div>
        </div>

      </div>

      {/* Complete Rankings Table */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100">
          <div>
            <h2 className="font-display font-extrabold text-xl text-zinc-900">
              Complete Partner Rankings
            </h2>
            <p className="text-xs text-zinc-500">
              Rankings updated daily based on verified QR handoffs and recipient ratings
            </p>
          </div>

          {/* Timeframe Filter */}
          <div className="flex bg-zinc-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
            {['ALL_TIME', 'MONTH', 'WEEK'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  timeframe === tf ? 'bg-white text-zinc-900 shadow-sm font-bold' : 'text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {tf === 'ALL_TIME' ? 'All-Time' : tf === 'MONTH' ? 'This Month' : 'This Week'}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-zinc-100 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="pb-3 pl-2">Rank</th>
                <th className="pb-3">Partner Name</th>
                <th className="pb-3 text-center">Batches Listed</th>
                <th className="pb-3 text-center">Food Donated (kg)</th>
                <th className="pb-3 text-center">Meals Supported</th>
                <th className="pb-3 pr-2 text-right">Trust Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {leaderboardData.map((row) => (
                <tr
                  key={row.rank}
                  className={`transition-colors ${
                    row.isCurrentUser
                      ? 'bg-orange-50/70 hover:bg-orange-50 font-semibold border-l-4 border-[#FF5722]'
                      : 'hover:bg-zinc-50/70'
                  }`}
                >
                  <td className="py-4 pl-3">
                    <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full font-bold text-xs ${
                      row.rank === 1 ? 'bg-amber-400 text-black' :
                      row.rank === 2 ? 'bg-zinc-300 text-black' :
                      row.rank === 3 ? 'bg-amber-700 text-white' :
                      'bg-zinc-100 text-zinc-600'
                    }`}>
                      {row.rank}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-zinc-900 text-sm">{row.name}</span>
                      {row.isCurrentUser && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FF5722] text-white text-[9px] font-bold uppercase tracking-wider">
                          You
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] text-zinc-500">{row.category}</span>
                  </td>
                  <td className="py-4 text-center font-semibold text-zinc-700">
                    {row.listings_donated}
                  </td>
                  <td className="py-4 text-center font-semibold text-zinc-700">
                    {row.quantity_kg.toLocaleString()} kg
                  </td>
                  <td className="py-4 text-center">
                    <span className="font-extrabold text-[#FF5722] text-xs">
                      {row.meals_supported.toLocaleString()}
                    </span>
                  </td>
                  <td className="py-4 pr-3 text-right">
                    <span className="inline-flex items-center space-x-1 font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                      <span>{row.avg_rating}</span>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

    </div>
  );
}

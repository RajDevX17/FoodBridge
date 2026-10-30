import React from 'react';
import { Star, ShieldCheck, Heart, MessageSquare, ThumbsUp, Calendar, Info, Award } from 'lucide-react';

export default function PartnerRating({ user }) {
  // Demo ratings data prepared for backend API retrieval
  const overallRating = 4.9;
  const totalReviewsCount = 48;

  const starBreakdown = [
    { stars: 5, percentage: 88, count: 42 },
    { stars: 4, percentage: 10, count: 5 },
    { stars: 3, percentage: 2, count: 1 },
    { stars: 2, percentage: 0, count: 0 },
    { stars: 1, percentage: 0, count: 0 },
  ];

  const criteriaRatings = [
    { label: 'Food Hygiene & Sealed Packaging', score: 4.95, icon: '🧼' },
    { label: 'Storage Temperature Compliance', score: 4.92, icon: '🌡️' },
    { label: 'Pickup Handoff Punctuality', score: 4.88, icon: '⏰' },
    { label: 'Accurate Quantity Disclosures', score: 4.98, icon: '⚖️' },
  ];

  const recentReviews = [
    {
      id: 'rev-01',
      reviewer_org: 'Akshaya Patra Foundation',
      reviewer_type: 'Verified NGO Shelter',
      rating: 5,
      date: 'Yesterday, 6:45 PM',
      comment: 'Exceptional food quality! Dal Makhani and rice were steaming hot and sealed in food-grade industrial containers. Fed over 180 children seamlessly.',
      badge: 'Gold Donor Partner'
    },
    {
      id: 'rev-02',
      reviewer_org: 'Robin Hood Army Janakpuri',
      reviewer_type: 'Community Volunteers',
      rating: 5,
      date: '3 days ago',
      comment: 'Very polite kitchen staff and immediate QR code scan at the service entrance. Food was preserved exactly as described in the app.',
      badge: 'Verified Handoff'
    },
    {
      id: 'rev-03',
      reviewer_org: 'Sunrise Children Orphanage',
      reviewer_type: 'Children Home Shelter',
      rating: 5,
      date: '1 week ago',
      comment: 'Delicious paneer dishes and freshly packed breads. The children enjoyed a wonderful dinner. Thank you for bridging hunger!',
      badge: 'Verified Handoff'
    },
    {
      id: 'rev-04',
      reviewer_org: 'Roti Bank Community Kitchen',
      reviewer_type: 'Community Kitchen',
      rating: 4,
      date: '2 weeks ago',
      comment: 'Great quality surplus, packed very neatly. Arrived 5 minutes early for pickup and dispatch was smooth.',
      badge: 'Verified Handoff'
    }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
            Partner Trust & Rating Ledger
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Ratings and reviews submitted by recipient NGOs and community shelters upon QR pickup
          </p>
        </div>

        {/* Demo Tag */}
        <div className="flex items-center space-x-1.5 text-xs text-zinc-500 bg-white px-3.5 py-1.5 rounded-xl border border-zinc-200 shadow-sm self-start sm:self-auto">
          <Info className="w-3.5 h-3.5 text-[#FF5722]" />
          <span>Demonstration feedback data</span>
        </div>
      </div>

      {/* Rating Overview Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Overall Rating Card (col 5) */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-7 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Overall Trust Score</span>
            
            <div className="flex items-baseline space-x-3 mt-4">
              <div className="font-display font-black text-6xl text-zinc-900 tracking-tight">
                {overallRating}
              </div>
              <div className="text-zinc-400 font-bold text-lg">/ 5.0</div>
            </div>

            {/* Star Visual */}
            <div className="flex items-center space-x-1 mt-2 text-amber-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} className="w-6 h-6 fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-xs text-zinc-500 mt-2 font-medium">
              Based on <strong className="text-zinc-900 font-bold">{totalReviewsCount} verified reviews</strong> from Delhi NCR shelters
            </p>
          </div>

          {/* Criteria mini list */}
          <div className="mt-6 pt-6 border-t border-zinc-100 space-y-3">
            {criteriaRatings.map((crit, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs">
                <span className="text-zinc-600 flex items-center space-x-1.5">
                  <span>{crit.icon}</span>
                  <span>{crit.label}</span>
                </span>
                <span className="font-bold text-zinc-900">{crit.score} / 5</span>
              </div>
            ))}
          </div>
        </div>

        {/* Star Breakdown Card (col 7) */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-7 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-lg text-zinc-900 mb-1">
              Rating Distribution
            </h3>
            <p className="text-xs text-zinc-500 mb-5">
              Consistent top-tier hygiene and reliability scores across all donations
            </p>

            <div className="space-y-3">
              {starBreakdown.map((item) => (
                <div key={item.stars} className="flex items-center space-x-3 text-xs">
                  <div className="flex items-center space-x-1 w-12 text-zinc-700 font-bold">
                    <span>{item.stars}</span>
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  </div>

                  <div className="flex-1 h-3 bg-zinc-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-400 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>

                  <div className="w-16 text-right text-zinc-500 font-medium">
                    {item.percentage}% ({item.count})
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-zinc-100 p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/60 flex items-center space-x-3 text-xs text-amber-900">
            <Award className="w-6 h-6 text-amber-600 flex-shrink-0" />
            <span>
              <strong>Top 5% Partner in Delhi NCR:</strong> Eligible for municipal CSR environmental commendation.
            </span>
          </div>
        </div>

      </div>

      {/* Recent Reviews Feed */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-6">
        
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
          <div>
            <h2 className="font-display font-extrabold text-xl text-zinc-900">
              Verified Shelter Feedback ({recentReviews.length})
            </h2>
            <p className="text-xs text-zinc-500">
              Direct reviews logged upon cryptographic QR code scan
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {recentReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-5 rounded-2xl bg-zinc-50/80 border border-zinc-200/80 hover:border-orange-200 transition-all space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-zinc-900 text-sm">{rev.reviewer_org}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {rev.reviewer_type}
                    </span>
                  </div>
                  <span className="text-[11px] text-zinc-400 flex items-center space-x-1 mt-0.5">
                    <Calendar className="w-3 h-3" />
                    <span>{rev.date}</span>
                  </span>
                </div>

                <div className="flex items-center space-x-1 text-amber-400 self-start sm:self-auto">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
              </div>

              <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

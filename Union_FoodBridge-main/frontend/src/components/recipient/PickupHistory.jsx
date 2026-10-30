import React, { useState } from 'react';
import { 
  History, 
  Search, 
  CheckCircle2, 
  XCircle, 
  Star, 
  Calendar, 
  Utensils, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  Scale
} from 'lucide-react';

export default function PickupHistory({
  requests = [],
  reviews = [],
  user,
  onRatePartner,
  onBrowseFood,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterFinalStatus, setFilterFinalStatus] = useState('ALL'); // 'ALL' | 'COLLECTED' | 'CANCELLED'

  // Filter only completed, cancelled, or finalized requests for this recipient
  const finalizedRequests = requests.filter(r => {
    const isMine = !r.recipient_id || r.recipient_id === user?.id || r.recipient_name === user?.name;
    const isFinal = r.status === 'COLLECTED' || r.status === 'CANCELLED' || r.status === 'REJECTED';
    return isMine && isFinal;
  });

  const filteredHistory = finalizedRequests.filter(item => {
    if (filterFinalStatus !== 'ALL' && item.status !== filterFinalStatus) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.food_title?.toLowerCase().includes(q);
      const matchDonor = item.donor_name?.toLowerCase().includes(q);
      if (!matchTitle && !matchDonor) return false;
    }
    return true;
  });

  // Check if a request has already been rated by this recipient
  const isRequestRated = (reqId) => {
    return reviews.some(rev => rev.request_id === reqId);
  };

  const getRequestReview = (reqId) => {
    return reviews.find(rev => rev.request_id === reqId);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
            Pickup History & Audit Log
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Historical records of collected food batches, diverted landfill waste, and partner reviews
          </p>
        </div>

        <span className="text-xs font-bold text-zinc-700 bg-white px-3.5 py-1.5 rounded-full border border-zinc-200 shadow-sm self-start sm:self-auto">
          {finalizedRequests.length} Total Records
        </span>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-zinc-200/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:max-w-xs">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by food or donor name..."
            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
          />
        </div>

        <div className="flex bg-zinc-100 p-1 rounded-xl text-xs font-semibold self-stretch sm:self-auto">
          {[
            { id: 'ALL', label: 'All History' },
            { id: 'COLLECTED', label: 'Completed Only' },
            { id: 'CANCELLED', label: 'Cancelled / Rejected' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setFilterFinalStatus(tab.id)}
              className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg transition-all ${
                filterFinalStatus === tab.id ? 'bg-white text-zinc-900 shadow-sm font-bold' : 'text-zinc-500 hover:text-zinc-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* History Cards */}
      {filteredHistory.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-zinc-200/80 shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-zinc-100 text-zinc-500 flex items-center justify-center mx-auto">
            <History className="w-7 h-7" />
          </div>
          <h3 className="font-display font-extrabold text-lg text-zinc-900">
            No historical records found
          </h3>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            Completed, collected, and finalized pickup handshakes will be permanently logged here for CSR and audit verification.
          </p>
          <button
            onClick={onBrowseFood}
            className="px-6 py-2.5 rounded-full bg-[#FF5722] text-white font-bold text-xs shadow-md shadow-orange-500/20"
          >
            Browse Available Surplus
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((item) => {
            const isCompleted = item.status === 'COLLECTED';
            const rated = isRequestRated(item.id);
            const existingReview = getRequestReview(item.id);

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-zinc-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                {/* Left side: Food thumbnail & details */}
                <div className="flex items-start space-x-4">
                  <img
                    src={item.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop'}
                    alt={item.food_title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-zinc-200 flex-shrink-0"
                  />
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-zinc-900 text-base">{item.food_title}</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isCompleted 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-zinc-100 text-zinc-600 border border-zinc-200'
                      }`}>
                        {isCompleted ? '✓ Successfully Collected' : (item.status === 'CANCELLED' ? 'Cancelled' : 'Rejected')}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-zinc-700">
                      Partner Donor: <strong className="text-zinc-900">{item.donor_name}</strong>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                      <span className="font-bold text-zinc-800">
                        Received: {item.requested_servings} Servings ({item.est_weight_kg || 25} kg)
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 text-zinc-600">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        <span>
                          {item.created_at ? new Date(item.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent'}
                        </span>
                      </span>
                      <span>•</span>
                      <span className="text-zinc-500">
                        Location: {item.pickup_address}
                      </span>
                    </div>

                    {/* Show existing review snippet if already rated */}
                    {rated && existingReview && (
                      <div className="mt-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200 text-xs text-amber-900 flex items-center space-x-2">
                        <div className="flex items-center space-x-0.5 text-amber-500 font-bold">
                          <span>{existingReview.rating}</span>
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                        </div>
                        <span className="text-zinc-300">|</span>
                        <span className="italic truncate">"{existingReview.feedback_text}"</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right side: Actions */}
                <div className="flex items-center justify-end gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-zinc-100 flex-shrink-0">
                  {isCompleted && !rated ? (
                    <button
                      onClick={() => onRatePartner(item)}
                      className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-black font-bold text-xs transition-all shadow-md shadow-amber-500/20 flex items-center space-x-1.5"
                    >
                      <Star className="w-4 h-4 fill-black" />
                      <span>Rate Partner</span>
                    </button>
                  ) : isCompleted && rated ? (
                    <span className="px-3.5 py-1.5 rounded-xl bg-zinc-100 text-zinc-600 font-bold text-xs flex items-center space-x-1 border border-zinc-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Feedback Submitted</span>
                    </span>
                  ) : null}
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}

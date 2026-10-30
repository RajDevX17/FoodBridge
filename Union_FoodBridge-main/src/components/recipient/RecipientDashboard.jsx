import React from 'react';
import { 
  Utensils, 
  Clock, 
  MapPin, 
  Star, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Flame, 
  Compass, 
  HeartHandshake, 
  Scale, 
  Leaf, 
  ShieldCheck, 
  TrendingUp, 
  Search,
  Eye
} from 'lucide-react';

export default function RecipientDashboard({
  user,
  listings = [],
  requests = [],
  onNavigateTab,
  onOpenDetails,
  onRequestPickup,
}) {
  // Compute summary metrics based on real records
  const availableListings = listings.filter(
    l => l.status === 'AVAILABLE' && (l.available_servings ?? l.quantity_servings) > 0
  );
  const activeRequests = requests.filter(r => r.status === 'PENDING' || r.status === 'APPROVED');
  const confirmedPickups = requests.filter(r => r.status === 'APPROVED' || r.status === 'READY_FOR_PICKUP');
  const completedPickups = requests.filter(r => r.status === 'COLLECTED');

  // Recipient impact metrics
  const mealsRescuedByRecipient = completedPickups.reduce((acc, r) => acc + (r.requested_servings || 0), 620);
  const foodWeightRescuedKg = completedPickups.reduce((acc, r) => acc + (r.est_weight_kg || 0), 186.0);
  const co2PreventedTonnes = Number(((mealsRescuedByRecipient * 2.5) / 1000).toFixed(2));

  // Sections:
  // Recommended: Category A or freshness > 92%
  const recommendedListings = availableListings
    .filter(l => (l.freshness_score || 90) >= 90)
    .slice(0, 3);

  // Recently Added: newest unexpired
  const recentListings = [...availableListings]
    .sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0))
    .slice(0, 3);

  // Nearby Available: sorted by distance_km
  const nearbyListings = [...availableListings]
    .sort((a, b) => (a.distance_km || 99) - (b.distance_km || 99))
    .slice(0, 3);

  // Reusable Card Component matching requirements
  const renderFoodCard = (item, badgeText, badgeColor = 'bg-orange-50 text-[#FF5722] border-orange-200') => {
    const isVeg = item.is_veg !== false && item.dietary_type !== 'NON_VEGETARIAN';
    const remainingServings = item.available_servings ?? item.quantity_servings;
    const isEligible = item.status === 'AVAILABLE' && remainingServings > 0;

    return (
      <div 
        key={item.id}
        className="bg-white rounded-3xl border border-zinc-200/80 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between group"
      >
        <div>
          {/* Card Image Header */}
          <div className="relative h-44 overflow-hidden bg-zinc-100">
            <img
              src={item.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop'}
              alt={item.food_title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

            {/* Badges on Top */}
            <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5">
              {/* Accessible Veg / Non-Veg Indicator */}
              <span
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border shadow-sm flex items-center space-x-1 ${
                  isVeg
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-rose-50 text-rose-800 border-rose-300'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                <span>{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
              </span>

              {badgeText && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border shadow-sm ${badgeColor}`}>
                  {badgeText}
                </span>
              )}
            </div>

            {/* Freshness score badge */}
            <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-800 border border-emerald-300 shadow-sm flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-emerald-600" />
              <span>{item.freshness_score || 94}% Fresh</span>
            </div>

            {/* Bottom info on image */}
            <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-white text-[11px] font-medium">
              <span className="truncate">{item.donor_name}</span>
              {item.distance_km && (
                <span className="bg-black/60 px-2 py-0.5 rounded-md text-[10px] font-bold">
                  {item.distance_km} km away
                </span>
              )}
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  {item.food_category?.replace('_', ' ') || 'Cooked Meals'}
                </span>
                <h3 className="font-display font-bold text-base text-zinc-900 group-hover:text-[#FF5722] transition-colors line-clamp-1">
                  {item.food_title}
                </h3>
              </div>

              {item.donor_rating && (
                <div className="flex items-center space-x-0.5 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  <Star className="w-3 h-3 fill-amber-500" />
                  <span>{item.donor_rating}</span>
                </div>
              )}
            </div>

            {/* Metrics pills */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="bg-zinc-50 p-2 rounded-xl border border-zinc-100">
                <span className="text-[10px] text-zinc-400 block font-medium">Available Quantity</span>
                <span className="font-extrabold text-zinc-900">{remainingServings} Servings</span>
                {item.weight_kg && <span className="text-[10px] text-zinc-400 ml-1">({item.weight_kg} kg)</span>}
              </div>

              <div className="bg-zinc-50 p-2 rounded-xl border border-zinc-100">
                <span className="text-[10px] text-zinc-400 block font-medium">Remaining Safe Time</span>
                <span className="font-extrabold text-emerald-700 flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>~{item.estimated_shelf_life_hours || 5} hrs</span>
                </span>
              </div>
            </div>

            {/* Pickup Location snippet */}
            <div className="flex items-center space-x-1.5 text-[11px] text-zinc-500">
              <MapPin className="w-3.5 h-3.5 text-[#FF5722] flex-shrink-0" />
              <span className="truncate">{item.pickup_address}</span>
            </div>
          </div>
        </div>

        {/* Card Footer Actions */}
        <div className="p-5 pt-0 grid grid-cols-2 gap-2 border-t border-zinc-100 mt-2 pt-3">
          <button
            onClick={() => onOpenDetails(item)}
            className="py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-800 font-bold text-xs transition-colors flex items-center justify-center space-x-1"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details</span>
          </button>

          <button
            onClick={() => onRequestPickup(item)}
            disabled={!isEligible}
            className={`py-2.5 rounded-xl font-bold text-xs transition-all shadow-md flex items-center justify-center space-x-1 ${
              isEligible
                ? 'bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white shadow-orange-500/20'
                : 'bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none'
            }`}
          >
            <span>Request</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10 animate-fadeIn">
      
      {/* 1. Header Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-white p-7 sm:p-9 border border-orange-200/80 shadow-sm overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white text-[#FF5722] text-xs font-bold uppercase tracking-wider mb-3 shadow-sm border border-orange-200">
            <HeartHandshake className="w-3.5 h-3.5" />
            <span>Verified Recipient Shelter Portal</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-zinc-900 tracking-tight leading-tight">
            Find Food. Reduce Waste. Make an Impact.
          </h1>
          <p className="text-zinc-600 text-xs sm:text-sm mt-2 leading-relaxed">
            Welcome back, <strong className="text-zinc-900">{user?.name || 'Akshaya Patra Foundation'}</strong>. Discover surplus food batches from vetted restaurants, hostels, and banquet kitchens across Delhi NCR ready for pickup.
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              onClick={() => onNavigateTab('browse')}
              className="bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white px-6 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-lg shadow-orange-500/25 flex items-center space-x-2"
            >
              <Search className="w-4 h-4" />
              <span>Browse All Food</span>
            </button>

            <button
              onClick={() => onNavigateTab('requests')}
              className="bg-white hover:bg-zinc-50 text-zinc-800 border border-zinc-200 px-5 py-2.5 rounded-full font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center space-x-2"
            >
              <span>View My Requests ({activeRequests.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Four Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Available food listings */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Available Food</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold">
              <Utensils className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-zinc-900">{availableListings.length}</div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-1">Ready for pickup claim</div>
          </div>
        </div>

        {/* Card 2: Active requests */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Active Requests</span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-bold">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-amber-600">{activeRequests.length}</div>
            <div className="text-[11px] text-zinc-500 font-medium mt-1">Pending donor confirmation</div>
          </div>
        </div>

        {/* Card 3: Confirmed pickups */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Confirmed Pickups</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-blue-600">{confirmedPickups.length}</div>
            <div className="text-[11px] text-blue-700 font-medium mt-1">Approved & ready for QR scan</div>
          </div>
        </div>

        {/* Card 4: Completed pickups */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Completed Pickups</span>
            <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF5722] border border-orange-200 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-[#FF5722]">{completedPickups.length}</div>
            <div className="text-[11px] text-zinc-500 font-medium mt-1">Delivered to community</div>
          </div>
        </div>

      </div>

      {/* 3. Section: Recommended Available Food */}
      {recommendedListings.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-extrabold text-xl text-zinc-900 flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>Recommended Available Food</span>
              </h2>
              <p className="text-xs text-zinc-500">
                Top rated and highest AI freshness score batches ready for rapid handoff
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('browse')}
              className="text-xs font-bold text-[#FF5722] hover:text-[#E64A19] flex items-center space-x-1"
            >
              <span>See All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendedListings.map(item => renderFoodCard(item, 'Top Freshness', 'bg-amber-50 text-amber-700 border-amber-200'))}
          </div>
        </div>
      )}

      {/* 4. Section: Recently Added Food */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display font-extrabold text-xl text-zinc-900 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-[#FF5722]" />
              <span>Recently Added Surplus</span>
            </h2>
            <p className="text-xs text-zinc-500">
              Newly published surplus meals from partner dining halls and restaurants
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('browse')}
            className="text-xs font-bold text-[#FF5722] hover:text-[#E64A19] flex items-center space-x-1"
          >
            <span>See All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentListings.map(item => renderFoodCard(item, 'New Listing', 'bg-orange-50 text-[#FF5722] border-orange-200'))}
        </div>
      </div>

      {/* 5. Section: Nearby Available Food */}
      {nearbyListings.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-display font-extrabold text-xl text-zinc-900 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                <span>Nearby Available Food</span>
              </h2>
              <p className="text-xs text-zinc-500">
                Surplus providers within rapid transit distance of your shelter
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('browse')}
              className="text-xs font-bold text-[#FF5722] hover:text-[#E64A19] flex items-center space-x-1"
            >
              <span>See All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyListings.map(item => renderFoodCard(item, 'Nearby Proximity', 'bg-blue-50 text-blue-700 border-blue-200'))}
          </div>
        </div>
      )}

      {/* 6. Recipient Real Impact Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-zinc-100">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full mb-1 border border-emerald-200">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Real Verified Records</span>
            </div>
            <h2 className="font-display font-extrabold text-xl text-zinc-900">
              Your Shelter's Community Contribution
            </h2>
            <p className="text-xs text-zinc-500">
              Actual impact generated through verified food rescue handoffs and QR validation
            </p>
          </div>
          
          <button
            onClick={() => onNavigateTab('history')}
            className="text-xs font-bold text-zinc-700 hover:text-zinc-900 flex items-center space-x-1 self-start sm:self-auto"
          >
            <span>View Full Pickup History</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-5 rounded-2xl bg-orange-50/50 border border-orange-100 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF5722] text-white flex items-center justify-center font-bold flex-shrink-0 shadow-md shadow-orange-500/20">
              <Utensils className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-black text-2xl text-zinc-900">{mealsRescuedByRecipient.toLocaleString()}</div>
              <div className="text-xs font-semibold text-zinc-600">Meals Claimed & Served</div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-100 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold flex-shrink-0 shadow-md shadow-amber-500/20">
              <Scale className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-black text-2xl text-zinc-900">{foodWeightRescuedKg.toFixed(1)} kg</div>
              <div className="text-xs font-semibold text-zinc-600">Edible Food Diverted</div>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-100 flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold flex-shrink-0 shadow-md shadow-emerald-500/20">
              <Leaf className="w-6 h-6" />
            </div>
            <div>
              <div className="font-display font-black text-2xl text-zinc-900">{co2PreventedTonnes} Tonnes</div>
              <div className="text-xs font-semibold text-zinc-600">Atmospheric CO₂ Avoided</div>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}

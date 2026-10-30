import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  RotateCcw, 
  Utensils, 
  MapPin, 
  Clock, 
  Star, 
  Sparkles, 
  ArrowRight, 
  Eye, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function BrowseFood({
  listings = [],
  onOpenDetails,
  onRequestPickup,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedDietary, setSelectedDietary] = useState('ALL'); // 'ALL' | 'VEG' | 'NON_VEG'
  const [selectedQuantity, setSelectedQuantity] = useState('ALL'); // 'ALL' | 'SMALL' (<50) | 'MEDIUM' (50-150) | 'LARGE' (>150)
  const [selectedDistance, setSelectedDistance] = useState('ALL'); // 'ALL' | 'NEAR' (<3km) | 'MID' (<5km) | 'FAR' (<10km)
  const [sortBy, setSortBy] = useState('NEWEST'); // 'NEWEST' | 'NEAREST' | 'EXPIRY' | 'FRESHNESS'

  const categories = [
    { value: 'ALL', label: 'All Categories' },
    { value: 'COOKED_MEALS', label: 'Cooked Meals' },
    { value: 'BAKERY', label: 'Bakery & Bread' },
    { value: 'PRODUCE', label: 'Fresh Produce' },
    { value: 'DAIRY', label: 'Dairy & Milk' },
    { value: 'PACKAGED', label: 'Packaged Goods' },
  ];

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setSelectedDietary('ALL');
    setSelectedQuantity('ALL');
    setSelectedDistance('ALL');
    setSortBy('NEWEST');
  };

  const isFilterActive = 
    searchQuery.trim() !== '' || 
    selectedCategory !== 'ALL' || 
    selectedDietary !== 'ALL' || 
    selectedQuantity !== 'ALL' || 
    selectedDistance !== 'ALL' || 
    sortBy !== 'NEWEST';

  // Active unexpired listings with quantity > 0
  const activeUnexpiredListings = useMemo(() => {
    return listings.filter(l => 
      l.status === 'AVAILABLE' && (l.available_servings ?? l.quantity_servings) > 0
    );
  }, [listings]);

  // Apply filters and sorting dynamically
  const filteredListings = useMemo(() => {
    return activeUnexpiredListings
      .filter((item) => {
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = item.food_title?.toLowerCase().includes(q);
          const matchDonor = item.donor_name?.toLowerCase().includes(q);
          const matchAddress = item.pickup_address?.toLowerCase().includes(q);
          if (!matchTitle && !matchDonor && !matchAddress) return false;
        }

        // Category filter
        if (selectedCategory !== 'ALL') {
          if (item.food_category !== selectedCategory) return false;
        }

        // Dietary filter (veg / non-veg)
        const isVeg = item.is_veg !== false && item.dietary_type !== 'NON_VEGETARIAN';
        if (selectedDietary === 'VEG' && !isVeg) return false;
        if (selectedDietary === 'NON_VEG' && isVeg) return false;

        // Quantity filter
        const servings = item.available_servings ?? item.quantity_servings ?? 0;
        if (selectedQuantity === 'SMALL' && servings >= 50) return false;
        if (selectedQuantity === 'MEDIUM' && (servings < 50 || servings > 150)) return false;
        if (selectedQuantity === 'LARGE' && servings <= 150) return false;

        // Distance filter
        const dist = item.distance_km || 3.0;
        if (selectedDistance === 'NEAR' && dist > 3.0) return false;
        if (selectedDistance === 'MID' && dist > 5.0) return false;
        if (selectedDistance === 'FAR' && dist > 10.0) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'NEAREST') {
          return (a.distance_km || 99) - (b.distance_km || 99);
        }
        if (sortBy === 'EXPIRY') {
          return (a.estimated_shelf_life_hours || 99) - (b.estimated_shelf_life_hours || 99);
        }
        if (sortBy === 'FRESHNESS') {
          return (b.freshness_score || 0) - (a.freshness_score || 0);
        }
        // Default NEWEST
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
      });
  }, [activeUnexpiredListings, searchQuery, selectedCategory, selectedDietary, selectedQuantity, selectedDistance, sortBy]);

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
            Browse Available Surplus Food
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Discover edible food batches, inspect dietary parameters, and request pickup for your shelter
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs font-bold text-zinc-700 bg-white px-3.5 py-1.5 rounded-full border border-zinc-200 shadow-sm">
            {filteredListings.length} Active Listings Found
          </span>
        </div>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-zinc-200/80 shadow-sm space-y-4">
        
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by food name, partner restaurant, or pickup locality..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-xs sm:text-sm text-zinc-800 placeholder:text-zinc-400"
          />
        </div>

        {/* Filter Rows */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-1 text-xs">
          
          {/* Category */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1 uppercase tracking-wider">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#FF5722] bg-white text-zinc-800"
            >
              {categories.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>

          {/* Dietary Veg / Non-Veg */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1 uppercase tracking-wider">
              Dietary Type
            </label>
            <select
              value={selectedDietary}
              onChange={(e) => setSelectedDietary(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#FF5722] bg-white text-zinc-800"
            >
              <option value="ALL">All Dietary Types</option>
              <option value="VEG">🟢 Vegetarian Only</option>
              <option value="NON_VEG">🔴 Non-Vegetarian Only</option>
            </select>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1 uppercase tracking-wider">
              Servings Scale
            </label>
            <select
              value={selectedQuantity}
              onChange={(e) => setSelectedQuantity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#FF5722] bg-white text-zinc-800"
            >
              <option value="ALL">Any Servings Count</option>
              <option value="SMALL">&lt; 50 Servings</option>
              <option value="MEDIUM">50 – 150 Servings</option>
              <option value="LARGE">&gt; 150 Servings</option>
            </select>
          </div>

          {/* Distance */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1 uppercase tracking-wider">
              Proximity Radius
            </label>
            <select
              value={selectedDistance}
              onChange={(e) => setSelectedDistance(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#FF5722] bg-white text-zinc-800"
            >
              <option value="ALL">Any Distance</option>
              <option value="NEAR">&lt; 3 km (Immediate Walk/Bike)</option>
              <option value="MID">&lt; 5 km (Short Van Transit)</option>
              <option value="FAR">&lt; 10 km (City Wide)</option>
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[11px] font-bold text-zinc-500 mb-1 uppercase tracking-wider">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#FF5722] bg-white text-zinc-800"
            >
              <option value="NEWEST">Newest Listed</option>
              <option value="NEAREST">Nearest Distance</option>
              <option value="EXPIRY">Earliest Expiry</option>
              <option value="FRESHNESS">Highest AI Freshness</option>
            </select>
          </div>

        </div>

        {/* Clear Filters Action */}
        {isFilterActive && (
          <div className="flex justify-end pt-2 border-t border-zinc-100">
            <button
              onClick={handleClearFilters}
              className="text-xs font-bold text-zinc-500 hover:text-zinc-800 flex items-center space-x-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset & Clear All Filters</span>
            </button>
          </div>
        )}

      </div>

      {/* Grid: 3 columns on large, 2 on medium, 1 on mobile */}
      {filteredListings.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-zinc-200/80 shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#FF5722] border border-orange-200 flex items-center justify-center mx-auto">
            <Utensils className="w-7 h-7" />
          </div>
          <h3 className="font-display font-extrabold text-lg text-zinc-900">
            No matching food listings found
          </h3>
          <p className="text-xs text-zinc-500 max-w-md mx-auto">
            We couldn't find any available surplus meals matching your selected search or filter criteria. Try expanding your distance radius or clearing filters.
          </p>
          <button
            onClick={handleClearFilters}
            className="px-5 py-2.5 rounded-full bg-[#FF5722] text-white font-bold text-xs shadow-md shadow-orange-500/20"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((item) => {
            const isVeg = item.is_veg !== false && item.dietary_type !== 'NON_VEGETARIAN';
            const remainingServings = item.available_servings ?? item.quantity_servings;
            const isEligible = item.status === 'AVAILABLE' && remainingServings > 0;

            return (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-zinc-200/80 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative h-48 overflow-hidden bg-zinc-100">
                    <img
                      src={item.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop'}
                      alt={item.food_title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                    {/* Top Badges */}
                    <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5">
                      {/* Accessible Veg / Non-Veg Indicator */}
                      <span
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold border shadow-sm flex items-center space-x-1.5 ${
                          isVeg
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                            : 'bg-rose-50 text-rose-800 border-rose-300'
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                        <span>{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
                      </span>

                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-zinc-700 shadow-sm border border-zinc-200">
                        {item.food_category?.replace('_', ' ')}
                      </span>
                    </div>

                    {/* Freshness Badge */}
                    <div className="absolute top-2.5 right-2.5 bg-white/95 backdrop-blur-md px-2 py-0.5 rounded-full text-[10px] font-bold text-emerald-800 border border-emerald-300 shadow-sm flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-emerald-600" />
                      <span>{item.freshness_score || 94}% Fresh</span>
                    </div>

                    {/* Bottom distance info on image */}
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px]">
                      <span className="font-semibold truncate">{item.donor_name}</span>
                      <span className="bg-black/60 px-2.5 py-0.5 rounded-full text-[10px] font-bold flex-shrink-0">
                        {item.distance_km || 2.4} km away
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-base text-zinc-900 group-hover:text-[#FF5722] transition-colors line-clamp-1">
                        {item.food_title}
                      </h3>
                      {item.donor_rating && (
                        <div className="flex items-center space-x-0.5 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 flex-shrink-0">
                          <Star className="w-3 h-3 fill-amber-500" />
                          <span>{item.donor_rating}</span>
                        </div>
                      )}
                    </div>

                    {/* Quantities & Expiry */}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                        <span className="text-[10px] text-zinc-400 block font-medium">Available</span>
                        <span className="font-extrabold text-zinc-900">{remainingServings} Servings</span>
                        {item.weight_kg && <span className="text-[10px] text-zinc-400 ml-1">({item.weight_kg} kg)</span>}
                      </div>

                      <div className="bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                        <span className="text-[10px] text-zinc-400 block font-medium">Safe Time</span>
                        <span className="font-extrabold text-emerald-700 flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>~{item.estimated_shelf_life_hours || 5} hrs</span>
                        </span>
                      </div>
                    </div>

                    {/* Pickup Address */}
                    <div className="flex items-center space-x-1.5 text-[11px] text-zinc-500">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5722] flex-shrink-0" />
                      <span className="truncate">{item.pickup_address}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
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
          })}
        </div>
      )}

    </div>
  );
}

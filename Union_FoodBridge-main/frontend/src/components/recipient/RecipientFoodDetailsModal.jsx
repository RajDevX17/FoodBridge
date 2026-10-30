import React, { useEffect } from 'react';
import { X, MapPin, Clock, Calendar, Utensils, ShieldCheck, Star, Phone, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

export default function RecipientFoodDetailsModal({ listing, onClose, onRequestPickup }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!listing) return null;

  const isVeg = listing.is_veg !== false && listing.dietary_type !== 'NON_VEGETARIAN';
  const isAvailable = listing.status === 'AVAILABLE' && (listing.available_servings ?? listing.quantity_servings) > 0;
  const remainingServings = listing.available_servings ?? listing.quantity_servings;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-zinc-200 shadow-2xl relative max-h-[92vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="food-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-100 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative rounded-2xl overflow-hidden mb-6 border border-zinc-200 bg-zinc-100">
          <img
            src={listing.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=600&auto=format&fit=crop'}
            alt={listing.food_title}
            className="w-full h-56 sm:h-64 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

          {/* Badges on Image */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-2">
            {/* Accessible Veg / Non-Veg badge */}
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold border shadow-md flex items-center space-x-1.5 ${
                isVeg
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-rose-50 text-rose-800 border-rose-300'
              }`}
            >
              <span className={`w-2.5 h-2.5 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
              <span>{isVeg ? 'Vegetarian' : 'Non-Vegetarian'}</span>
            </span>

            {/* AI Freshness Score */}
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 text-emerald-800 border border-emerald-300 shadow-md flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Freshness: {listing.freshness_score || 94}%</span>
            </span>
          </div>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
            <span className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full font-semibold">
              Category: {listing.food_category?.replace('_', ' ') || 'Cooked Meals'}
            </span>
            <span className={`px-3 py-1 rounded-full font-bold uppercase tracking-wider ${
              isAvailable ? 'bg-emerald-500 text-white' : 'bg-zinc-700 text-zinc-200'
            }`}>
              {isAvailable ? 'Available for Pickup' : (listing.status || 'Unavailable')}
            </span>
          </div>
        </div>

        {/* Title & Partner Summary */}
        <div className="space-y-2 mb-6">
          <h2 id="food-modal-title" className="font-display font-extrabold text-2xl text-zinc-900 tracking-tight">
            {listing.food_title}
          </h2>

          <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600">
            <span className="font-bold text-zinc-800 flex items-center space-x-1">
              <Utensils className="w-3.5 h-3.5 text-[#FF5722]" />
              <span>{listing.donor_name}</span>
            </span>
            <span>•</span>
            <div className="flex items-center space-x-1 text-amber-500 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <span>{listing.donor_rating || 4.9}</span>
              <span className="text-zinc-400 font-normal">({listing.donor_reviews_count || 48} reviews)</span>
            </div>
            <span>•</span>
            <span className="text-emerald-700 font-semibold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Food Provider</span>
            </span>
          </div>
        </div>

        {/* Quantities & Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="bg-zinc-50 p-3.5 rounded-2xl border border-zinc-100">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Available Quantity</span>
            <div className="text-sm font-extrabold text-zinc-900 mt-0.5">
              {remainingServings} Servings
            </div>
          </div>

          <div className="bg-zinc-50 p-3.5 rounded-2xl border border-zinc-100">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Est. Weight</span>
            <div className="text-sm font-extrabold text-zinc-900 mt-0.5">
              {listing.weight_kg ? `${listing.weight_kg} kg` : '35 kg'}
            </div>
          </div>

          <div className="bg-zinc-50 p-3.5 rounded-2xl border border-zinc-100">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Storage</span>
            <div className="text-sm font-extrabold text-zinc-900 mt-0.5 capitalize">
              {listing.storage_condition ? listing.storage_condition.toLowerCase().replace('_', ' ') : 'Refrigerated'}
            </div>
          </div>

          <div className="bg-zinc-50 p-3.5 rounded-2xl border border-zinc-100">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Safe Shelf-Life</span>
            <div className="text-sm font-extrabold text-emerald-600 mt-0.5 flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5" />
              <span>~{listing.estimated_shelf_life_hours || 5} hrs</span>
            </div>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="space-y-3.5 text-xs border-t border-zinc-100 pt-5 text-zinc-700">
          
          <div className="flex items-start space-x-3">
            <MapPin className="w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-zinc-900">Pickup Address: </span>
              <span>{listing.pickup_address}</span>
              {listing.distance_km && (
                <span className="text-zinc-500 ml-1">({listing.distance_km} km away from your shelter)</span>
              )}
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Clock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-zinc-900">Available Pickup Window: </span>
              <span>{listing.pickup_window || 'Immediate – within 3 hours'}</span>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Calendar className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-zinc-900">Preparation Time: </span>
              <span>
                {listing.created_at ? new Date(listing.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : 'Recently prepared today'}
              </span>
            </div>
          </div>

          {listing.donor_phone && (
            <div className="flex items-start space-x-3">
              <Phone className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-zinc-900">Donor Contact Line: </span>
                <span className="font-mono">{listing.donor_phone}</span>
              </div>
            </div>
          )}

          {listing.description && (
            <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-100 mt-3">
              <span className="font-bold text-zinc-900 block mb-1">Donor Food Description & Allergen Notes:</span>
              <p className="leading-relaxed text-zinc-700">{listing.description}</p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-8 pt-5 border-t border-zinc-100 flex items-center justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-bold text-xs transition-colors"
          >
            Close
          </button>

          <button
            onClick={() => {
              onClose();
              onRequestPickup(listing);
            }}
            disabled={!isAvailable}
            className={`px-7 py-2.5 rounded-xl font-bold text-xs transition-all shadow-lg flex items-center space-x-2 ${
              isAvailable
                ? 'bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white shadow-orange-500/25'
                : 'bg-zinc-200 text-zinc-400 cursor-not-allowed shadow-none'
            }`}
          >
            <span>{isAvailable ? 'Request Pickup' : 'Currently Unavailable'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
}

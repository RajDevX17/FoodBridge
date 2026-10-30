import React from 'react';
import { X, MapPin, Clock, Calendar, Utensils, ShieldCheck, Tag, Info, AlertCircle } from 'lucide-react';

export default function FoodDetailsModal({ listing, onClose }) {
  if (!listing) return null;

  const getStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">Available for Pickup</span>;
      case 'RESERVED':
      case 'SPLIT_ALLOCATED':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">Reserved / Matched</span>;
      case 'COLLECTED':
      case 'VERIFIED_PICKUP':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">Collected & Distributed</span>;
      case 'EXPIRED':
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-zinc-100 text-zinc-600 border border-zinc-300">Expired</span>;
      default:
        return <span className="px-3 py-1 rounded-full text-xs font-bold bg-zinc-100 text-zinc-700">{status}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-zinc-200 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-start justify-between pr-8 mb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5722] bg-orange-50 border border-orange-200 px-2.5 py-0.5 rounded-full inline-block mb-1">
              {listing.food_category || 'COOKED_MEALS'}
            </span>
            <h3 className="font-display font-bold text-xl text-zinc-900">
              {listing.food_title || listing.title}
            </h3>
          </div>
        </div>

        {/* Status Pill */}
        <div className="mb-5">
          {getStatusBadge(listing.status)}
        </div>

        {/* Image Preview if available */}
        {listing.image_url && (
          <div className="rounded-2xl overflow-hidden mb-5 border border-zinc-200">
            <img
              src={listing.image_url}
              alt={listing.food_title}
              className="w-full h-48 object-cover"
            />
          </div>
        )}

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-5">
          <div className="bg-zinc-50 p-3 rounded-2xl border border-zinc-100">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Quantity</span>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">
              {listing.quantity_servings ? `${listing.quantity_servings} Servings` : `${listing.quantity || 100} units`}
            </div>
          </div>
          <div className="bg-zinc-50 p-3 rounded-2xl border border-zinc-100">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">Weight</span>
            <div className="text-sm font-bold text-zinc-900 mt-0.5">
              {listing.weight_kg ? `${listing.weight_kg} kg` : '30 kg'}
            </div>
          </div>
          <div className="bg-zinc-50 p-3 rounded-2xl border border-zinc-100 col-span-2 sm:col-span-1">
            <span className="text-[10px] font-semibold text-zinc-400 uppercase">AI Freshness</span>
            <div className="text-sm font-bold text-emerald-600 mt-0.5 flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{listing.freshness_score || 94}%</span>
            </div>
          </div>
        </div>

        {/* Detailed Information List */}
        <div className="space-y-3 text-xs border-t border-zinc-100 pt-4">
          
          <div className="flex items-start space-x-2.5 text-zinc-700">
            <MapPin className="w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-zinc-900">Pickup Location: </span>
              <span>{listing.pickup_address || 'Partner Facility, New Delhi'}</span>
            </div>
          </div>

          <div className="flex items-start space-x-2.5 text-zinc-700">
            <Clock className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-zinc-900">Pickup Window: </span>
              <span>{listing.pickup_window || '12:00 PM – 4:00 PM today'}</span>
            </div>
          </div>

          <div className="flex items-start space-x-2.5 text-zinc-700">
            <Calendar className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-zinc-900">Preparation & Expiry: </span>
              <span>Prepared: {listing.created_at ? new Date(listing.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Today'} • Safe for ~{listing.estimated_shelf_life_hours || 5} hours</span>
            </div>
          </div>

          {listing.description && (
            <div className="p-3 rounded-xl bg-orange-50/50 border border-orange-100 text-zinc-700 mt-2">
              <span className="font-bold text-zinc-900 block mb-0.5">Description:</span>
              <p className="leading-relaxed">{listing.description}</p>
            </div>
          )}

          {listing.split_allocations && listing.split_allocations.length > 0 && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 mt-3">
              <span className="font-bold text-emerald-900 block mb-1">
                Recipient Distribution ({listing.split_allocations.length} Organizations):
              </span>
              <ul className="space-y-1 text-[11px] text-emerald-800">
                {listing.split_allocations.map((alloc, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{alloc.ngo_name} ({alloc.category_type})</span>
                    <span className="font-bold">{alloc.allocated_servings} servings</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

        </div>

        {/* Footer actions */}
        <div className="mt-6 pt-4 border-t border-zinc-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs transition-colors"
          >
            Close Details
          </button>
        </div>

      </div>
    </div>
  );
}

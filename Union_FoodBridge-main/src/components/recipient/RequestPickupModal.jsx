import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, Clock, MapPin, Sparkles, Utensils, ShieldCheck, Truck, ArrowRight } from 'lucide-react';

export default function RequestPickupModal({ listing, user, isOpen, onClose, onConfirmRequest }) {
  const [requestedServings, setRequestedServings] = useState('');
  const [transportNotes, setTransportNotes] = useState('Standard NGO transport vehicle with insulated warm boxes');
  const [estimatedArrival, setEstimatedArrival] = useState('Within 45 minutes');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const remainingAvailable = listing ? (listing.available_servings ?? listing.quantity_servings) : 0;

  useEffect(() => {
    if (listing) {
      setRequestedServings(remainingAvailable > 0 ? remainingAvailable.toString() : '');
      setErrorMsg('');
      setLoading(false);
    }
  }, [listing, remainingAvailable]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, loading]);

  if (!isOpen || !listing) return null;

  const isVeg = listing.is_veg !== false && listing.dietary_type !== 'NON_VEGETARIAN';

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    // 1. Authenticated check
    if (!user) {
      setErrorMsg('You must be signed in as an authorized recipient to request food.');
      return;
    }

    // 2. Listing availability check
    if (listing.status !== 'AVAILABLE' || remainingAvailable <= 0) {
      setErrorMsg('This food listing has already been claimed or expired.');
      return;
    }

    // 3. Requested quantity validation & inventory protection
    const quantityNum = parseInt(requestedServings, 10);
    if (isNaN(quantityNum) || quantityNum <= 0) {
      setErrorMsg('Please specify a valid number of servings (minimum 1).');
      return;
    }

    if (quantityNum > remainingAvailable) {
      setErrorMsg(`Request exceeds available inventory (${remainingAvailable} servings remaining).`);
      return;
    }

    setLoading(true);

    // Prevent repeated double-clicks
    setTimeout(() => {
      const requestPayload = {
        id: `req-${Date.now().toString().slice(-6)}`,
        listing_id: listing.id,
        food_title: listing.food_title,
        food_category: listing.food_category,
        image_url: listing.image_url,
        is_veg: isVeg,
        donor_name: listing.donor_name,
        donor_phone: listing.donor_phone,
        pickup_address: listing.pickup_address,
        pickup_window: listing.pickup_window || 'Immediate – within 3 hours',
        requested_servings: quantityNum,
        est_weight_kg: Number(((quantityNum / (listing.quantity_servings || quantityNum)) * (listing.weight_kg || 30)).toFixed(1)),
        recipient_id: user.id || 'usr-ngo-101',
        recipient_name: user.name || 'Akshaya Patra Foundation',
        recipient_phone: user.phone || '+91 98101 23456',
        transport_notes: transportNotes,
        estimated_arrival: estimatedArrival,
        status: 'PENDING', // PENDING -> APPROVED -> READY_FOR_PICKUP -> COLLECTED
        created_at: new Date().toISOString(),
      };

      onConfirmRequest(requestPayload, quantityNum);
      setLoading(false);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-zinc-200 shadow-2xl relative max-h-[92vh] overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-modal-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={loading}
          className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center space-x-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-orange-100 text-[#FF5722] flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <h2 id="request-modal-title" className="font-display font-extrabold text-xl text-zinc-900">
              Request Food Pickup
            </h2>
            <p className="text-xs text-zinc-500">
              Reserve servings for your organization and initiate pickup coordination
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Listing Summary Card */}
        <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 mb-5 flex items-center space-x-3">
          <img
            src={listing.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop'}
            alt={listing.food_title}
            className="w-14 h-14 rounded-xl object-cover border border-zinc-200 flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-1.5">
              <span className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-rose-600'}`} />
              <span className="text-[10px] font-bold text-zinc-500 uppercase">{isVeg ? 'Veg' : 'Non-Veg'}</span>
              <span className="text-zinc-300">•</span>
              <span className="text-[10px] text-zinc-500 font-semibold">{listing.food_category?.replace('_', ' ')}</span>
            </div>
            <h4 className="font-bold text-sm text-zinc-900 truncate mt-0.5">{listing.food_title}</h4>
            <div className="text-[11px] text-zinc-500 truncate">Donor: {listing.donor_name}</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Quantity Selector with inventory protection */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-zinc-700">
                Requested Quantity (Servings) <span className="text-[#FF5722]">*</span>
              </label>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                {remainingAvailable} available
              </span>
            </div>
            <div className="relative">
              <input
                type="number"
                min="1"
                max={remainingAvailable}
                value={requestedServings}
                onChange={(e) => setRequestedServings(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-900 font-bold"
                required
              />
              <button
                type="button"
                onClick={() => setRequestedServings(remainingAvailable.toString())}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 text-[10px] font-bold text-[#FF5722] bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors"
              >
                Claim All ({remainingAvailable})
              </button>
            </div>
            <p className="text-[10px] text-zinc-400 mt-1">
              Select only the servings your shelter can safely distribute before expiry.
            </p>
          </div>

          {/* Pickup Window and Instructions */}
          <div className="p-3.5 rounded-2xl bg-orange-50/60 border border-orange-100 text-xs space-y-2">
            <div className="flex items-start space-x-2 text-zinc-800">
              <Clock className="w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Pickup Time Window: </span>
                <span>{listing.pickup_window || 'Immediate – within 3 hours'}</span>
              </div>
            </div>

            <div className="flex items-start space-x-2 text-zinc-800">
              <MapPin className="w-4 h-4 text-[#FF5722] flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Pickup Location: </span>
                <span>{listing.pickup_address}</span>
              </div>
            </div>
          </div>

          {/* Estimated Arrival */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">
              Estimated Recipient Arrival Window
            </label>
            <select
              value={estimatedArrival}
              onChange={(e) => setEstimatedArrival(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 bg-white"
            >
              <option value="Within 30 minutes">Within 30 minutes (Immediate dispatch)</option>
              <option value="Within 45 minutes">Within 45 minutes</option>
              <option value="Within 1.5 hours">Within 1.5 hours</option>
              <option value="Within 2-3 hours">Within 2–3 hours</option>
            </select>
          </div>

          {/* Transport / Equipment Notes */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">
              Vehicle & Safe Transport Notes
            </label>
            <input
              type="text"
              value={transportNotes}
              onChange={(e) => setTransportNotes(e.target.value)}
              placeholder="e.g. Temperature insulated van with food containers"
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
            />
          </div>

          {/* Confirmation Checklist */}
          <div className="pt-2 text-[11px] text-zinc-500 space-y-1">
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>We confirm food will be distributed free of charge to recipients in need.</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
              <span>Safe food handling and clean transport protocols will be maintained.</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="pt-4 border-t border-zinc-100 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-bold text-xs transition-colors"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || remainingAvailable <= 0}
              className="px-7 py-2.5 rounded-xl bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white font-bold text-xs transition-all shadow-lg shadow-orange-500/25 flex items-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Request...</span>
                </>
              ) : (
                <>
                  <span>Confirm & Send Request</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

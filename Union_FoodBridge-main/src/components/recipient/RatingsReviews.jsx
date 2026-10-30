import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  Calendar, 
  ShieldCheck, 
  Utensils, 
  CheckCircle2, 
  Plus, 
  X, 
  AlertCircle 
} from 'lucide-react';

export default function RatingsReviews({
  reviews = [],
  completedRequests = [],
  user,
  onSubmitReview,
  onBrowseFood,
}) {
  const [showRateModal, setShowRateModal] = useState(false);
  const [selectedPickup, setSelectedPickup] = useState(null);
  const [ratingStars, setRatingStars] = useState(5);
  const [hygieneScore, setHygieneScore] = useState(5);
  const [punctualityScore, setPunctualityScore] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Eligible unreviewed pickups
  const unreviewedPickups = completedRequests.filter(req => 
    req.status === 'COLLECTED' && !reviews.some(r => r.request_id === req.id)
  );

  const handleOpenRateModal = (req = null) => {
    setSelectedPickup(req || unreviewedPickups[0] || null);
    setRatingStars(5);
    setHygieneScore(5);
    setPunctualityScore(5);
    setReviewComment('');
    setErrorMsg('');
    setShowRateModal(true);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!selectedPickup) {
      setErrorMsg('Please select an eligible completed pickup to review.');
      return;
    }

    // Check duplicate
    if (reviews.some(r => r.request_id === selectedPickup.id)) {
      setErrorMsg('You have already submitted a rating for this completed pickup.');
      return;
    }

    if (ratingStars < 1 || ratingStars > 5) {
      setErrorMsg('Please select a star rating between 1 and 5.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const newReview = {
        id: `rev-${Date.now().toString().slice(-6)}`,
        request_id: selectedPickup.id,
        listing_id: selectedPickup.listing_id,
        food_title: selectedPickup.food_title,
        donor_name: selectedPickup.donor_name,
        reviewer_id: user?.id || 'usr-ngo-101',
        reviewer_name: user?.name || 'Akshaya Patra Foundation',
        rating: ratingStars,
        hygiene_rating: hygieneScore,
        punctuality_rating: punctualityScore,
        feedback_text: reviewComment.trim() || 'Prompt pickup handoff and high food hygiene quality.',
        created_at: new Date().toISOString(),
      };

      onSubmitReview(newReview);
      setLoading(false);
      setShowRateModal(false);
    }, 600);
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
            Ratings & Reviews Ledger
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Feedback and trust scores submitted for verified surplus partner kitchens
          </p>
        </div>

        {unreviewedPickups.length > 0 && (
          <button
            onClick={() => handleOpenRateModal(unreviewedPickups[0])}
            className="bg-amber-500 hover:bg-amber-600 active:scale-95 text-black px-5 py-2.5 rounded-full font-bold text-xs transition-all shadow-md shadow-amber-500/20 flex items-center space-x-1.5 self-start sm:self-auto"
          >
            <Star className="w-4 h-4 fill-black" />
            <span>Rate Pending Pickup ({unreviewedPickups.length})</span>
          </button>
        )}
      </div>

      {/* Unreviewed Pickups Banner (if any) */}
      {unreviewedPickups.length > 0 && (
        <div className="p-4 rounded-3xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-3 text-xs text-amber-900">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-black flex items-center justify-center font-bold flex-shrink-0">
              <Star className="w-4 h-4 fill-black" />
            </div>
            <div>
              <span className="font-bold">You have {unreviewedPickups.length} completed pickup(s) awaiting your review!</span>
              <p className="text-amber-800 text-[11px] mt-0.5">
                Your ratings help maintain safety standards and recognize top surplus donors across Delhi NCR.
              </p>
            </div>
          </div>

          <button
            onClick={() => handleOpenRateModal(unreviewedPickups[0])}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-xl whitespace-nowrap shadow-sm"
          >
            Leave Review Now
          </button>
        </div>
      )}

      {/* Submitted Reviews Feed */}
      {reviews.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-zinc-200/80 shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center mx-auto">
            <MessageSquare className="w-7 h-7" />
          </div>
          <h3 className="font-display font-extrabold text-lg text-zinc-900">
            No reviews submitted yet
          </h3>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            Once you complete a food pickup from a partner restaurant or canteen, you can submit trust ratings and reviews here.
          </p>
          <button
            onClick={onBrowseFood}
            className="px-6 py-2.5 rounded-full bg-[#FF5722] text-white font-bold text-xs shadow-md shadow-orange-500/20"
          >
            Browse Available Food
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-zinc-900 text-base">{rev.donor_name}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                      Verified Handoff
                    </span>
                  </div>
                  <span className="text-xs text-zinc-500 block mt-0.5">
                    Food Item: <strong className="text-zinc-700">{rev.food_title}</strong>
                  </span>
                </div>

                <div className="flex items-center space-x-3 self-start sm:self-auto">
                  <div className="flex items-center space-x-1 text-amber-500 font-bold text-sm bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                    <Star className="w-4 h-4 fill-amber-500" />
                    <span>{rev.rating} / 5</span>
                  </div>
                  <span className="text-zinc-400 text-xs flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(rev.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                  </span>
                </div>
              </div>

              {/* Criteria pill badges */}
              <div className="flex flex-wrap gap-2 text-[11px] pt-1">
                <span className="bg-zinc-50 text-zinc-700 px-2.5 py-1 rounded-lg border border-zinc-200">
                  🧼 Food Hygiene: <strong>{rev.hygiene_rating || 5}/5</strong>
                </span>
                <span className="bg-zinc-50 text-zinc-700 px-2.5 py-1 rounded-lg border border-zinc-200">
                  ⏰ Punctuality: <strong>{rev.punctuality_rating || 5}/5</strong>
                </span>
              </div>

              {/* Written review comment */}
              <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed pt-1 italic bg-zinc-50/50 p-3 rounded-2xl border border-zinc-100">
                "{rev.feedback_text}"
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Rate Partner Modal */}
      {showRateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-zinc-200 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            
            <button
              onClick={() => setShowRateModal(false)}
              disabled={loading}
              className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-100"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
                <Star className="w-5 h-5 fill-amber-500" />
              </div>
              <div>
                <h3 className="font-display font-extrabold text-lg text-zinc-900">
                  Rate Surplus Partner
                </h3>
                <p className="text-xs text-zinc-500">
                  Submit transparent trust ratings for food safety and handoff
                </p>
              </div>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleReviewSubmit} className="space-y-4">
              
              {/* Pickup selection if multiple */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Select Completed Pickup Batch
                </label>
                <select
                  value={selectedPickup?.id || ''}
                  onChange={(e) => {
                    const found = unreviewedPickups.find(p => p.id === e.target.value);
                    if (found) setSelectedPickup(found);
                  }}
                  className="w-full px-3 py-2.5 rounded-xl border border-zinc-200 text-xs font-semibold text-zinc-800 bg-white"
                  required
                >
                  {unreviewedPickups.map(p => (
                    <option key={p.id} value={p.id}>
                      {p.food_title} — {p.donor_name} ({p.requested_servings} servings)
                    </option>
                  ))}
                </select>
              </div>

              {/* Overall Star Rating (1 to 5) */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                  Overall Rating (1–5 Stars)
                </label>
                <div className="flex items-center space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRatingStars(star)}
                      className="p-1 hover:scale-110 transition-transform focus:outline-none"
                    >
                      <Star
                        className={`w-7 h-7 ${
                          star <= ratingStars
                            ? 'text-amber-400 fill-amber-400'
                            : 'text-zinc-200'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-bold text-zinc-700 ml-2">
                    {ratingStars} / 5 Stars
                  </span>
                </div>
              </div>

              {/* Hygiene Score */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Food Hygiene & Packaging (1–5)
                </label>
                <select
                  value={hygieneScore}
                  onChange={(e) => setHygieneScore(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-800 bg-white"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5) Perfectly sealed & hot/cold compliant</option>
                  <option value={4}>⭐⭐⭐⭐ (4) Well packed and safe</option>
                  <option value={3}>⭐⭐⭐ (3) Acceptable packaging</option>
                  <option value={2}>⭐⭐ (2) Packaging was slightly damaged</option>
                  <option value={1}>⭐ (1) Poor hygiene</option>
                </select>
              </div>

              {/* Punctuality Score */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Pickup Handoff Punctuality (1–5)
                </label>
                <select
                  value={punctualityScore}
                  onChange={(e) => setPunctualityScore(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-800 bg-white"
                >
                  <option value={5}>⭐⭐⭐⭐⭐ (5) Immediate handoff upon arrival</option>
                  <option value={4}>⭐⭐⭐⭐ (4) Waited less than 5 minutes</option>
                  <option value={3}>⭐⭐⭐ (3) Normal wait time</option>
                  <option value={2}>⭐⭐ (2) Waited more than 15 minutes</option>
                  <option value={1}>⭐ (1) Major delay</option>
                </select>
              </div>

              {/* Written Review */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-1">
                  Written Feedback / Testimonial
                </label>
                <textarea
                  rows="3"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share details on food condition, recipient shelter reception, and donor coordination..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 text-zinc-800"
                />
              </div>

              <div className="pt-3 border-t border-zinc-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowRateModal(false)}
                  disabled={loading}
                  className="px-5 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-700 font-bold text-xs"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-95 text-black font-bold text-xs shadow-md shadow-amber-500/20"
                >
                  {loading ? 'Submitting...' : 'Submit Rating'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

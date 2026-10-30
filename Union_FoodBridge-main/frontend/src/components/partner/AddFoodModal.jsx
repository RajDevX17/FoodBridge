import React, { useState } from 'react';
import { X, PlusCircle, Sparkles, CheckCircle2, AlertCircle, Camera, Clock, MapPin, Calendar, Scale, Tag } from 'lucide-react';

export default function AddFoodModal({ isOpen, onClose, onAddListing, partnerProfile }) {
  const [formData, setFormData] = useState({
    food_title: '',
    food_category: 'COOKED_MEALS',
    quantity_servings: '',
    unit: 'servings',
    weight_kg: '',
    preparation_datetime: new Date().toISOString().slice(0, 16),
    expiry_datetime: new Date(Date.now() + 6 * 3600 * 1000).toISOString().slice(0, 16),
    pickup_address: partnerProfile?.location || 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
    pickup_window: 'Immediate – within 3 hours',
    description: '',
    image_url: '',
    storage_condition: 'REFRIGERATED',
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [validationErrors, setValidationErrors] = useState({});

  if (!isOpen) return null;

  const categories = [
    { value: 'COOKED_MEALS', label: '🍱 Cooked Meals / Banquet' },
    { value: 'BAKERY', label: '🍞 Bakery & Bread' },
    { value: 'PRODUCE', label: '🥬 Fresh Fruits & Vegetables' },
    { value: 'DAIRY', label: '🥛 Dairy Products & Milk' },
    { value: 'PACKAGED', label: '📦 Packaged / Canned Goods' },
  ];

  const sampleImages = [
    { label: 'Cooked Curry & Rice', url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop' },
    { label: 'Artisan Loaves', url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&auto=format&fit=crop' },
    { label: 'Healthy Grain Bowl', url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const errors = {};
    if (!formData.food_title.trim()) errors.food_title = 'Food item name is required';
    if (!formData.quantity_servings || Number(formData.quantity_servings) <= 0) errors.quantity_servings = 'Valid quantity is required';
    if (!formData.pickup_address.trim()) errors.pickup_address = 'Pickup address is required';
    if (!formData.pickup_window.trim()) errors.pickup_window = 'Pickup window is required';
    if (!formData.preparation_datetime) errors.preparation_datetime = 'Preparation time is required';
    if (!formData.expiry_datetime) errors.expiry_datetime = 'Expiry / best-before time is required';

    // Verify expiry is after preparation
    if (formData.preparation_datetime && formData.expiry_datetime) {
      if (new Date(formData.expiry_datetime) <= new Date(formData.preparation_datetime)) {
        errors.expiry_datetime = 'Expiry must be after preparation date/time';
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!validate()) {
      setErrorMsg('Please correct the highlighted fields before submitting.');
      return;
    }

    setLoading(true);

    // Compute estimated shelf life in hours
    const prepDate = new Date(formData.preparation_datetime);
    const expDate = new Date(formData.expiry_datetime);
    const diffHours = Math.max(1, Math.round((expDate - prepDate) / (1000 * 3600)));

    // Simulated network latency & AI freshness calculation
    setTimeout(() => {
      const newListing = {
        id: `list-${Date.now().toString().slice(-4)}`,
        donor_name: partnerProfile?.name || 'Taj Palace Banquet Kitchen',
        donor_phone: partnerProfile?.phone || '+91 98999 11223',
        food_title: formData.food_title.trim(),
        food_category: formData.food_category,
        classification: formData.food_category === 'COOKED_MEALS' ? 'CATEGORY_A' : 'CATEGORY_B',
        quantity_servings: Number(formData.quantity_servings),
        unit: formData.unit,
        weight_kg: Number(formData.weight_kg) || Number((Number(formData.quantity_servings) * 0.3).toFixed(1)),
        freshness_score: Math.floor(88 + Math.random() * 11), // 88% - 98%
        risk_level: 'LOW',
        storage_condition: formData.storage_condition,
        pickup_address: formData.pickup_address.trim(),
        pickup_window: formData.pickup_window.trim(),
        description: formData.description.trim(),
        image_url: formData.image_url || sampleImages[0].url,
        status: 'AVAILABLE',
        estimated_shelf_life_hours: diffHours,
        created_at: new Date().toISOString(),
      };

      onAddListing(newListing);
      setLoading(false);
      onClose();
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full border border-zinc-200 shadow-2xl relative max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-zinc-400 hover:text-zinc-700 rounded-xl hover:bg-zinc-100 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-orange-100 text-[#FF5722] flex items-center justify-center">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-xl text-zinc-900">
              List Surplus Food
            </h3>
            <p className="text-xs text-zinc-500">
              Publish excess edible food to verified shelters and community kitchens
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-5 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Row 1: Food Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Food Item Name <span className="text-[#FF5722]">*</span>
              </label>
              <input
                type="text"
                name="food_title"
                value={formData.food_title}
                onChange={handleChange}
                placeholder="e.g. Steamed Rice & Dal Makhani"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 ${
                  validationErrors.food_title ? 'border-rose-400 bg-rose-50/30' : 'border-zinc-200'
                }`}
              />
              {validationErrors.food_title && (
                <span className="text-[10px] text-rose-600 mt-1 block">{validationErrors.food_title}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Food Category <span className="text-[#FF5722]">*</span>
              </label>
              <select
                name="food_category"
                value={formData.food_category}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 bg-white"
              >
                {categories.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 2: Quantity, Unit, Weight */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Quantity <span className="text-[#FF5722]">*</span>
              </label>
              <input
                type="number"
                min="1"
                name="quantity_servings"
                value={formData.quantity_servings}
                onChange={handleChange}
                placeholder="e.g. 150"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 ${
                  validationErrors.quantity_servings ? 'border-rose-400 bg-rose-50/30' : 'border-zinc-200'
                }`}
              />
              {validationErrors.quantity_servings && (
                <span className="text-[10px] text-rose-600 mt-1 block">{validationErrors.quantity_servings}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Unit
              </label>
              <select
                name="unit"
                value={formData.unit}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 bg-white"
              >
                <option value="servings">Servings / Meals</option>
                <option value="kg">Kilograms (kg)</option>
                <option value="trays">Catering Trays</option>
                <option value="packets">Packets / Boxes</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Est. Weight (kg)
              </label>
              <input
                type="number"
                step="0.5"
                min="0.5"
                name="weight_kg"
                value={formData.weight_kg}
                onChange={handleChange}
                placeholder="e.g. 45"
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
              />
            </div>
          </div>

          {/* Row 3: Preparation Datetime & Expiry Datetime */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Preparation Date & Time <span className="text-[#FF5722]">*</span>
              </label>
              <input
                type="datetime-local"
                name="preparation_datetime"
                value={formData.preparation_datetime}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 ${
                  validationErrors.preparation_datetime ? 'border-rose-400 bg-rose-50/30' : 'border-zinc-200'
                }`}
              />
              {validationErrors.preparation_datetime && (
                <span className="text-[10px] text-rose-600 mt-1 block">{validationErrors.preparation_datetime}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Expiry / Best-Before Date & Time <span className="text-[#FF5722]">*</span>
              </label>
              <input
                type="datetime-local"
                name="expiry_datetime"
                value={formData.expiry_datetime}
                onChange={handleChange}
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 ${
                  validationErrors.expiry_datetime ? 'border-rose-400 bg-rose-50/30' : 'border-zinc-200'
                }`}
              />
              {validationErrors.expiry_datetime && (
                <span className="text-[10px] text-rose-600 mt-1 block">{validationErrors.expiry_datetime}</span>
              )}
            </div>
          </div>

          {/* Row 4: Pickup Address & Window */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Pickup Address / Location <span className="text-[#FF5722]">*</span>
              </label>
              <input
                type="text"
                name="pickup_address"
                value={formData.pickup_address}
                onChange={handleChange}
                placeholder="Building, street, landmark, city"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 ${
                  validationErrors.pickup_address ? 'border-rose-400 bg-rose-50/30' : 'border-zinc-200'
                }`}
              />
              {validationErrors.pickup_address && (
                <span className="text-[10px] text-rose-600 mt-1 block">{validationErrors.pickup_address}</span>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Available Pickup Window <span className="text-[#FF5722]">*</span>
              </label>
              <input
                type="text"
                name="pickup_window"
                value={formData.pickup_window}
                onChange={handleChange}
                placeholder="e.g. 2:00 PM – 5:00 PM today"
                className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 ${
                  validationErrors.pickup_window ? 'border-rose-400 bg-rose-50/30' : 'border-zinc-200'
                }`}
              />
              {validationErrors.pickup_window && (
                <span className="text-[10px] text-rose-600 mt-1 block">{validationErrors.pickup_window}</span>
              )}
            </div>
          </div>

          {/* Row 5: Food Description */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">
              Food Description & Dietary Details
            </label>
            <textarea
              name="description"
              rows="2"
              value={formData.description}
              onChange={handleChange}
              placeholder="e.g. Freshly cooked vegetarian dal and basmati rice. Stored in hot containers. Allergens: Dairy."
              className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
            />
          </div>

          {/* Row 6: Food Image (Optional) */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">
              Optional Food Image URL or Quick Select
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                name="image_url"
                value={formData.image_url}
                onChange={handleChange}
                placeholder="https://images.unsplash.com/..."
                className="flex-1 px-3.5 py-2 rounded-xl border border-zinc-200 text-xs text-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#FF5722]"
              />
            </div>
            {/* Quick Presets for Image */}
            <div className="flex flex-wrap gap-2 mt-2">
              {sampleImages.map((img, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => setFormData(prev => ({ ...prev, image_url: img.url }))}
                  className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all ${
                    formData.image_url === img.url
                      ? 'bg-orange-100 text-[#FF5722] border-orange-300 font-bold'
                      : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                  }`}
                >
                  📷 {img.label}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Actions */}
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
              disabled={loading}
              className="px-7 py-2.5 rounded-xl bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white font-bold text-xs transition-all shadow-lg shadow-orange-500/25 flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Publishing Listing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Publish Food Listing</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

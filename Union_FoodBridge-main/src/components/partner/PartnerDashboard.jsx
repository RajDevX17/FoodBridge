import React, { useState } from 'react';
import { Plus, Utensils, Clock, CheckCircle2, AlertTriangle, Eye, Calendar, MapPin, Sparkles, ArrowUpRight, Search, Filter, ShieldCheck } from 'lucide-react';
import AddFoodModal from './AddFoodModal';
import FoodDetailsModal from './FoodDetailsModal';

export default function PartnerDashboard({ user, listings, onAddListing, onUpdateListingStatus }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedListingDetails, setSelectedListingDetails] = useState(null);
  const [filterCategory, setFilterCategory] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Partner listings
  const partnerListings = listings.filter(l => 
    !l.donor_name || l.donor_name.toLowerCase().includes('taj') || l.donor_name === user?.name
  );

  // Separate recent (ACTIVE/AVAILABLE/RESERVED) from past (COLLECTED/EXPIRED)
  const recentListings = partnerListings.filter(l => 
    l.status === 'AVAILABLE' || l.status === 'RESERVED' || l.status === 'SPLIT_ALLOCATED'
  );

  const pastListings = partnerListings.filter(l => 
    l.status === 'COLLECTED' || l.status === 'VERIFIED_PICKUP' || l.status === 'EXPIRED'
  );

  // Calculate live statistics
  const totalListingsCount = partnerListings.length;
  const availableCount = recentListings.filter(l => l.status === 'AVAILABLE').length;
  const collectedCount = pastListings.filter(l => l.status === 'COLLECTED' || l.status === 'VERIFIED_PICKUP').length;
  const totalMealsSupported = partnerListings.reduce((acc, curr) => acc + (Number(curr.quantity_servings) || 0), 1250);

  // Status Badge Component
  const renderStatusBadge = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5 animate-pulse" />
            Available
          </span>
        );
      case 'RESERVED':
      case 'SPLIT_ALLOCATED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5" />
            Reserved
          </span>
        );
      case 'COLLECTED':
      case 'VERIFIED_PICKUP':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Collected
          </span>
        );
      case 'EXPIRED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-100 text-zinc-600 border border-zinc-200">
            Expired
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-100 text-zinc-700">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      
      {/* Header Bar with Welcome & Add Food Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
              Welcome back, Partner!
            </h1>
            <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#FF5722] text-xs font-bold border border-orange-200">
              Verified Donor
            </span>
          </div>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            {user?.name || 'Taj Palace Banquet Kitchen'} • Partner Portal & Food Rescue Hub
          </p>
        </div>

        {/* Prominent Add Food Button */}
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white px-5 sm:px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm transition-all shadow-lg shadow-orange-500/25 flex items-center justify-center space-x-2 self-start sm:self-auto"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>+ Add Food</span>
        </button>
      </div>

      {/* Dashboard Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Total Listings */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Total Food Listings</span>
            <div className="w-10 h-10 rounded-2xl bg-zinc-100 text-zinc-700 flex items-center justify-center font-bold">
              <Utensils className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-zinc-900">{totalListingsCount}</div>
            <div className="text-[11px] text-zinc-500 mt-1 font-medium">All recorded surplus postings</div>
          </div>
        </div>

        {/* Card 2: Currently Available */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Currently Available</span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-emerald-600">{availableCount}</div>
            <div className="text-[11px] text-emerald-700 font-medium mt-1">Awaiting shelter pickup</div>
          </div>
        </div>

        {/* Card 3: Successfully Collected */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Collected Listings</span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-blue-600">{collectedCount}</div>
            <div className="text-[11px] text-blue-700 font-medium mt-1">Handoffs verified via QR</div>
          </div>
        </div>

        {/* Card 4: Meals Supported */}
        <div className="bg-white rounded-3xl p-6 border border-zinc-200/80 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Meals Supported</span>
            <div className="w-10 h-10 rounded-2xl bg-orange-50 text-[#FF5722] border border-orange-200 flex items-center justify-center font-bold">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <div className="font-display font-extrabold text-3xl text-[#FF5722]">
              {totalMealsSupported.toLocaleString()}
            </div>
            <div className="text-[10px] text-zinc-400 mt-1 flex items-center space-x-1">
              <span>*Demo benchmark figure</span>
            </div>
          </div>
        </div>

      </div>

      {/* SECTION 1: Recent Adds */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-5">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-100">
          <div>
            <h2 className="font-display font-extrabold text-xl text-zinc-900">
              Recent Adds (Active Listings)
            </h2>
            <p className="text-xs text-zinc-500">
              Active food batches currently awaiting matching or shelter collection
            </p>
          </div>
          <span className="text-xs font-bold text-zinc-600 bg-zinc-100 px-3 py-1 rounded-full self-start sm:self-auto">
            {recentListings.length} Active
          </span>
        </div>

        {/* Listings Table / Cards */}
        {recentListings.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-zinc-50 border border-dashed border-zinc-300 space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-[#FF5722] flex items-center justify-center mx-auto">
              <Utensils className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-sm text-zinc-800">No active surplus food listed</h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              Have extra edible food from your kitchen or dining hall? Click + Add Food above to publish an active listing.
            </p>
            <button
              onClick={() => setShowAddModal(true)}
              className="mt-2 px-4 py-2 rounded-xl bg-[#FF5722] text-white font-bold text-xs"
            >
              + List Surplus Now
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-100 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3 pl-2">Food Name & Category</th>
                  <th className="pb-3">Quantity</th>
                  <th className="pb-3">Listed Date</th>
                  <th className="pb-3">Expiry / Shelf-Life</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 pr-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {recentListings.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/70 transition-colors">
                    <td className="py-4 pl-2">
                      <div className="font-bold text-zinc-900 text-sm">{item.food_title}</div>
                      <div className="text-[11px] text-zinc-500">{item.food_category} • {item.pickup_address}</div>
                    </td>
                    <td className="py-4">
                      <div className="font-bold text-zinc-800 text-xs">
                        {item.quantity_servings ? `${item.quantity_servings} servings` : `${item.quantity || 100} units`}
                      </div>
                      <div className="text-[10px] text-zinc-400">{item.weight_kg ? `${item.weight_kg} kg` : '30 kg'}</div>
                    </td>
                    <td className="py-4 text-zinc-600">
                      {item.created_at ? new Date(item.created_at).toLocaleDateString([], { day: 'numeric', month: 'short' }) : 'Today'}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center space-x-1 text-emerald-600 font-semibold">
                        <Clock className="w-3.5 h-3.5" />
                        <span>~{item.estimated_shelf_life_hours || 5} hrs remaining</span>
                      </div>
                    </td>
                    <td className="py-4">
                      {renderStatusBadge(item.status)}
                    </td>
                    <td className="py-4 pr-2 text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => setSelectedListingDetails(item)}
                          className="px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold text-xs transition-colors flex items-center space-x-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </button>
                        
                        {item.status === 'AVAILABLE' && (
                          <button
                            onClick={() => onUpdateListingStatus(item.id, 'COLLECTED')}
                            className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-[11px] transition-colors"
                            title="Mark as collected"
                          >
                            Mark Collected
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* SECTION 2: Past Adds */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-5">
        
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
          <div>
            <h2 className="font-display font-extrabold text-xl text-zinc-900">
              Past Adds (Historical Records)
            </h2>
            <p className="text-xs text-zinc-500">
              Completed pickups, distributed meals, and historical records
            </p>
          </div>
          <span className="text-xs font-bold text-zinc-600 bg-zinc-100 px-3 py-1 rounded-full">
            {pastListings.length} Completed
          </span>
        </div>

        {pastListings.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-zinc-50 border border-dashed border-zinc-300">
            <p className="text-xs text-zinc-500">
              No historical records yet. Completed pickups will be archived here automatically.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-100 text-zinc-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className="pb-3 pl-2">Food Title</th>
                  <th className="pb-3">Quantity</th>
                  <th className="pb-3">Final Status</th>
                  <th className="pb-3">Completed On</th>
                  <th className="pb-3 pr-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {pastListings.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/70 transition-colors">
                    <td className="py-3.5 pl-2">
                      <span className="font-bold text-zinc-800">{item.food_title}</span>
                      <span className="block text-[10px] text-zinc-400">{item.food_category}</span>
                    </td>
                    <td className="py-3.5 text-zinc-700 font-medium">
                      {item.quantity_servings ? `${item.quantity_servings} servings` : `${item.quantity || 80} units`}
                    </td>
                    <td className="py-3.5">
                      {renderStatusBadge(item.status)}
                    </td>
                    <td className="py-3.5 text-zinc-500 text-[11px]">
                      {item.created_at ? new Date(item.created_at).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' }) : 'Recent'}
                    </td>
                    <td className="py-3.5 pr-2 text-right">
                      <button
                        onClick={() => setSelectedListingDetails(item)}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold text-xs transition-colors"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

      {/* Modals */}
      <AddFoodModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddListing={onAddListing}
        partnerProfile={user}
      />

      <FoodDetailsModal
        listing={selectedListingDetails}
        onClose={() => setSelectedListingDetails(null)}
      />

    </div>
  );
}

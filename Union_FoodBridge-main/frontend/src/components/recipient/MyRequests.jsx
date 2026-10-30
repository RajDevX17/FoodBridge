import React, { useState } from 'react';
import { 
  ClipboardList, 
  Clock, 
  MapPin, 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Eye, 
  Calendar, 
  Phone, 
  ArrowRight, 
  Truck 
} from 'lucide-react';

export default function MyRequests({
  requests = [],
  user,
  onCancelRequest,
  onOpenQRHandshake,
  onCompletePickup,
  onBrowseFood,
}) {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [selectedRequestDetails, setSelectedRequestDetails] = useState(null);

  // Recipient sees only their own requests
  const myRequests = requests.filter(r => 
    !r.recipient_id || r.recipient_id === user?.id || r.recipient_name === user?.name
  );

  const filteredRequests = myRequests.filter(r => {
    if (filterStatus === 'ALL') return true;
    return r.status === filterStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5 animate-pulse" />
            Pending Approval
          </span>
        );
      case 'APPROVED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Approved
          </span>
        );
      case 'READY_FOR_PICKUP':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
            <Truck className="w-3 h-3 mr-1" />
            Ready for Pickup
          </span>
        );
      case 'COLLECTED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3 mr-1" />
            Collected & Delivered
          </span>
        );
      case 'REJECTED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
            <XCircle className="w-3 h-3 mr-1" />
            Rejected
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-zinc-100 text-zinc-600 border border-zinc-200">
            Cancelled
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
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
            My Food Requests
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Track active surplus claims, verify pickup windows, and access offline-ready QR handshakes
          </p>
        </div>

        <button
          onClick={onBrowseFood}
          className="bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white px-5 py-2.5 rounded-full font-bold text-xs transition-all shadow-md shadow-orange-500/20 flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <span>+ Request More Food</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-2xl p-2 border border-zinc-200/80 shadow-sm flex flex-wrap gap-1 text-xs font-semibold">
        {[
          { id: 'ALL', label: 'All Requests' },
          { id: 'PENDING', label: 'Pending' },
          { id: 'APPROVED', label: 'Approved' },
          { id: 'READY_FOR_PICKUP', label: 'Ready for Pickup' },
          { id: 'COLLECTED', label: 'Collected' },
          { id: 'CANCELLED', label: 'Cancelled' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilterStatus(tab.id)}
            className={`px-3.5 py-2 rounded-xl transition-all ${
              filterStatus === tab.id
                ? 'bg-zinc-900 text-white shadow-sm'
                : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-zinc-200/80 shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 text-[#FF5722] border border-orange-200 flex items-center justify-center mx-auto">
            <ClipboardList className="w-7 h-7" />
          </div>
          <h3 className="font-display font-extrabold text-lg text-zinc-900">
            No requests found in this category
          </h3>
          <p className="text-xs text-zinc-500 max-w-sm mx-auto">
            You do not currently have any food requests matching this status filter. Browse available surplus batches to reserve meals for your shelter.
          </p>
          <button
            onClick={onBrowseFood}
            className="px-6 py-2.5 rounded-full bg-[#FF5722] text-white font-bold text-xs shadow-md shadow-orange-500/20"
          >
            Browse Available Food Now
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRequests.map((req) => {
            const canCancel = req.status === 'PENDING' || req.status === 'APPROVED';
            const canShowQR = req.status === 'APPROVED' || req.status === 'READY_FOR_PICKUP';
            const canConfirmPickup = req.status === 'APPROVED' || req.status === 'READY_FOR_PICKUP';

            return (
              <div
                key={req.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-zinc-200/80 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
              >
                {/* Left side: Food thumbnail & details */}
                <div className="flex items-start space-x-4">
                  <img
                    src={req.image_url || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=200&auto=format&fit=crop'}
                    alt={req.food_title}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-zinc-200 flex-shrink-0"
                  />
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-zinc-900 text-base">{req.food_title}</span>
                      {getStatusBadge(req.status)}
                    </div>

                    <div className="text-xs font-semibold text-zinc-700">
                      Donor Kitchen: <strong className="text-zinc-900">{req.donor_name}</strong>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 pt-1">
                      <span className="bg-orange-50 text-[#FF5722] font-bold px-2 py-0.5 rounded-md border border-orange-200">
                        Requested: {req.requested_servings} Servings ({req.est_weight_kg || 25} kg)
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 text-zinc-600">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        <span>Pickup: {req.pickup_window}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center space-x-1 text-zinc-600">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        <span>
                          {req.created_at ? new Date(req.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Today'}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center space-x-1 text-[11px] text-zinc-500 pt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-[#FF5722] flex-shrink-0" />
                      <span className="truncate">{req.pickup_address}</span>
                    </div>
                  </div>
                </div>

                {/* Right side: Action Buttons */}
                <div className="flex flex-wrap md:flex-col items-center md:items-end justify-end gap-2.5 border-t md:border-t-0 pt-3 md:pt-0 border-zinc-100 flex-shrink-0">
                  
                  {/* Show QR Code button */}
                  {canShowQR && (
                    <button
                      onClick={() => onOpenQRHandshake(req)}
                      className="px-4 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-colors"
                    >
                      <QrCode className="w-4 h-4 text-emerald-400" />
                      <span>Show Pickup QR</span>
                    </button>
                  )}

                  {/* Confirm Pickup Complete */}
                  {canConfirmPickup && (
                    <button
                      onClick={() => onCompletePickup(req)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center space-x-1.5 shadow-sm transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm Collected</span>
                    </button>
                  )}

                  {/* Cancel Button (allowed only on pending/approved) */}
                  {canCancel && (
                    <button
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to cancel the request for ${req.food_title}?`)) {
                          onCancelRequest(req.id, req.listing_id, req.requested_servings);
                        }
                      }}
                      className="px-3.5 py-1.5 rounded-xl border border-zinc-200 text-zinc-600 hover:text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors"
                    >
                      Cancel Request
                    </button>
                  )}

                  <button
                    onClick={() => setSelectedRequestDetails(req)}
                    className="text-xs font-bold text-[#FF5722] hover:text-[#E64A19] flex items-center space-x-1 py-1"
                  >
                    <span>View Request Log</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Details Log Modal */}
      {selectedRequestDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full border border-zinc-200 shadow-2xl relative space-y-4">
            <button
              onClick={() => setSelectedRequestDetails(null)}
              className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-zinc-700 rounded-lg hover:bg-zinc-100"
            >
              <XCircle className="w-5 h-5" />
            </button>

            <h3 className="font-display font-extrabold text-lg text-zinc-900">
              Request Order #{selectedRequestDetails.id}
            </h3>

            <div className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200 text-xs space-y-2 text-zinc-700">
              <div><strong className="text-zinc-900">Food:</strong> {selectedRequestDetails.food_title}</div>
              <div><strong className="text-zinc-900">Quantity Claimed:</strong> {selectedRequestDetails.requested_servings} Servings</div>
              <div><strong className="text-zinc-900">Status:</strong> {selectedRequestDetails.status}</div>
              <div><strong className="text-zinc-900">Donor Facility:</strong> {selectedRequestDetails.donor_name}</div>
              <div><strong className="text-zinc-900">Donor Phone:</strong> {selectedRequestDetails.donor_phone || '+91 98999 11223'}</div>
              <div><strong className="text-zinc-900">Pickup Address:</strong> {selectedRequestDetails.pickup_address}</div>
              <div><strong className="text-zinc-900">Vehicle Notes:</strong> {selectedRequestDetails.transport_notes || 'Standard transport'}</div>
              <div><strong className="text-zinc-900">Submitted:</strong> {new Date(selectedRequestDetails.created_at).toLocaleString()}</div>
            </div>

            <button
              onClick={() => setSelectedRequestDetails(null)}
              className="w-full py-2.5 bg-zinc-900 text-white rounded-xl font-bold text-xs"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

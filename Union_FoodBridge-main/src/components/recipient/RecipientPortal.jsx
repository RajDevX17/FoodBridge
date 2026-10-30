import React, { useState } from 'react';
import RecipientLayout from './RecipientLayout';
import RecipientDashboard from './RecipientDashboard';
import BrowseFood from './BrowseFood';
import MyRequests from './MyRequests';
import PickupHistory from './PickupHistory';
import RatingsReviews from './RatingsReviews';
import RecipientSettings from './RecipientSettings';
import RecipientFoodDetailsModal from './RecipientFoodDetailsModal';
import RequestPickupModal from './RequestPickupModal';
import RecipientQRModal from './RecipientQRModal';
import LiveFoodRescueMap from '../map/LiveFoodRescueMap';

export default function RecipientPortal({
  user,
  listings = [],
  requests = [],
  reviews = [],
  activeTab = 'dashboard',
  onTabChange,
  onLogout,
  onRequestCreated,
  onCancelRequest,
  onCompletePickup,
  onSubmitReview,
  onUpdateProfile,
}) {
  // Modal states
  const [selectedListingDetails, setSelectedListingDetails] = useState(null);
  const [selectedListingForRequest, setSelectedListingForRequest] = useState(null);
  const [selectedRequestForQR, setSelectedRequestForQR] = useState(null);

  const activeRequestsCount = requests.filter(
    r => r.status === 'PENDING' || r.status === 'APPROVED' || r.status === 'READY_FOR_PICKUP'
  ).length;

  const handleOpenDetails = (listing) => {
    setSelectedListingDetails(listing);
  };

  const handleStartRequestPickup = (listing) => {
    setSelectedListingForRequest(listing);
  };

  const handleConfirmRequest = (requestPayload, requestedCount) => {
    onRequestCreated(requestPayload, requestedCount);
  };

  const handleRatePartnerFromHistory = (historyItem) => {
    onTabChange('ratings');
  };

  return (
    <RecipientLayout
      activeTab={activeTab}
      onTabChange={onTabChange}
      user={user}
      onLogout={onLogout}
      requestsCount={activeRequestsCount}
    >
      {/* 1. Dashboard */}
      {activeTab === 'dashboard' && (
        <RecipientDashboard
          user={user}
          listings={listings}
          requests={requests}
          onNavigateTab={onTabChange}
          onOpenDetails={handleOpenDetails}
          onRequestPickup={handleStartRequestPickup}
        />
      )}

      {/* 2. Live Map */}
      {activeTab === 'map' && (
        <LiveFoodRescueMap
          role="RECIPIENT"
          user={user}
          listings={listings}
          requests={requests}
          onOpenDetails={handleOpenDetails}
          onRequestPickup={handleStartRequestPickup}
          onNavigateTab={onTabChange}
        />
      )}

      {/* 3. Browse Food */}
      {activeTab === 'browse' && (
        <BrowseFood
          listings={listings}
          onOpenDetails={handleOpenDetails}
          onRequestPickup={handleStartRequestPickup}
        />
      )}

      {/* 3. My Requests */}
      {activeTab === 'requests' && (
        <MyRequests
          requests={requests}
          user={user}
          onCancelRequest={onCancelRequest}
          onOpenQRHandshake={(req) => setSelectedRequestForQR(req)}
          onCompletePickup={onCompletePickup}
          onBrowseFood={() => onTabChange('browse')}
        />
      )}

      {/* 4. Pickup History */}
      {activeTab === 'history' && (
        <PickupHistory
          requests={requests}
          reviews={reviews}
          user={user}
          onRatePartner={handleRatePartnerFromHistory}
          onBrowseFood={() => onTabChange('browse')}
        />
      )}

      {/* 5. Ratings & Reviews */}
      {activeTab === 'ratings' && (
        <RatingsReviews
          reviews={reviews}
          completedRequests={requests.filter(r => r.status === 'COLLECTED')}
          user={user}
          onSubmitReview={onSubmitReview}
          onBrowseFood={() => onTabChange('browse')}
        />
      )}

      {/* 6. Settings */}
      {activeTab === 'settings' && (
        <RecipientSettings
          user={user}
          onUpdateProfile={onUpdateProfile}
        />
      )}

      {/* Food Details Modal */}
      <RecipientFoodDetailsModal
        listing={selectedListingDetails}
        onClose={() => setSelectedListingDetails(null)}
        onRequestPickup={(listing) => {
          setSelectedListingDetails(null);
          setSelectedListingForRequest(listing);
        }}
      />

      {/* Request Pickup Modal */}
      <RequestPickupModal
        listing={selectedListingForRequest}
        user={user}
        isOpen={Boolean(selectedListingForRequest)}
        onClose={() => setSelectedListingForRequest(null)}
        onConfirmRequest={handleConfirmRequest}
      />

      {/* QR Pickup Modal */}
      <RecipientQRModal
        request={selectedRequestForQR}
        onClose={() => setSelectedRequestForQR(null)}
        onVerified={() => {
          if (selectedRequestForQR) onCompletePickup(selectedRequestForQR);
          setSelectedRequestForQR(null);
        }}
      />

    </RecipientLayout>
  );
}

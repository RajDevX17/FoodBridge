import React, { useState, useEffect } from 'react';
import LandingPage from './components/landing/LandingPage';
import LoginPage from './components/auth/LoginPage';
import PartnerLayout from './components/partner/PartnerLayout';
import PartnerDashboard from './components/partner/PartnerDashboard';
import PartnerRating from './components/partner/PartnerRating';
import PartnerLeaderboard from './components/partner/PartnerLeaderboard';
import PartnerSettings from './components/partner/PartnerSettings';
import RecipientPortal from './components/recipient/RecipientPortal';
import LiveFoodRescueMap from './components/map/LiveFoodRescueMap';
import ContactSharingModal from './components/ContactSharingModal';
import QRModal from './components/QRModal';
import RatingModal from './components/RatingModal';
import { Split, X, Sparkles, CheckCircle2, Send, MapPin, Clock, PhoneCall, AlertCircle } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const INITIAL_LISTINGS = [
  {
    id: 'list-001',
    donor_name: 'NSUT Campus Dining Hall',
    donor_phone: '+91 98765 43210',
    food_title: 'Fresh Cooked Dal Makhani & Rice',
    food_category: 'COOKED_MEALS',
    classification: 'CATEGORY_A',
    quantity_servings: 180,
    available_servings: 180,
    weight_kg: 54.0,
    is_veg: true,
    dietary_type: 'VEGETARIAN',
    freshness_score: 94.5,
    risk_level: 'LOW',
    allergens: ['Dairy', 'Gluten'],
    validation_hash: 'e3b0c44298fc1c149afbf4c8996fb924',
    estimated_shelf_life_hours: 5.2,
    status: 'AVAILABLE',
    pickup_address: 'NSUT Main Campus, Sector 3, Dwarka, New Delhi',
    pickup_window: '12:30 PM – 3:30 PM today',
    distance_km: 2.1,
    donor_rating: 4.95,
    donor_reviews_count: 52,
    latitude: 28.6100,
    longitude: 77.0380,
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop',
    created_at: new Date().toISOString()
  },
  {
    id: 'list-002',
    donor_name: 'Taj Palace Banquet Kitchen',
    donor_phone: '+91 98999 11223',
    food_title: 'Assorted Paneer Gravy & Rotis',
    food_category: 'COOKED_MEALS',
    classification: 'CATEGORY_B',
    quantity_servings: 350,
    available_servings: 350,
    weight_kg: 105.0,
    is_veg: true,
    dietary_type: 'VEGETARIAN',
    freshness_score: 88.0,
    risk_level: 'LOW',
    allergens: ['Dairy', 'Gluten'],
    validation_hash: '8f434346648f6b96df89dda901c5176b',
    estimated_shelf_life_hours: 4.5,
    status: 'AVAILABLE',
    pickup_address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
    pickup_window: '2:00 PM – 5:00 PM today',
    distance_km: 4.8,
    donor_rating: 4.98,
    donor_reviews_count: 48,
    latitude: 28.5975,
    longitude: 77.1724,
    image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop',
    created_at: new Date().toISOString()
  },
  {
    id: 'list-003',
    donor_name: 'Bikanervala Sweets Dwarka',
    donor_phone: '+91 98222 33445',
    food_title: 'Assorted Bread Loaves & Vegetable Cutlets',
    food_category: 'BAKERY',
    classification: 'CATEGORY_A',
    quantity_servings: 120,
    available_servings: 60,
    weight_kg: 36.0,
    is_veg: true,
    dietary_type: 'VEGETARIAN',
    freshness_score: 96.0,
    risk_level: 'LOW',
    allergens: ['Gluten'],
    validation_hash: '3f211c4b7890aef481239c01289fe421',
    estimated_shelf_life_hours: 8.0,
    status: 'AVAILABLE',
    pickup_address: 'Sector 6 Dwarka, New Delhi',
    pickup_window: '1:00 PM – 6:00 PM today',
    distance_km: 1.8,
    donor_rating: 4.89,
    donor_reviews_count: 36,
    latitude: 28.5861,
    longitude: 77.0789,
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&auto=format&fit=crop',
    created_at: new Date().toISOString()
  },
  {
    id: 'list-004',
    donor_name: 'The Grand Imperial Caterers',
    donor_phone: '+91 98111 55667',
    food_title: 'Tandoori Chicken Bowls & Jeera Pulao',
    food_category: 'COOKED_MEALS',
    classification: 'CATEGORY_B',
    quantity_servings: 160,
    available_servings: 160,
    weight_kg: 50.0,
    is_veg: false,
    dietary_type: 'NON_VEGETARIAN',
    freshness_score: 91.0,
    risk_level: 'LOW',
    allergens: ['Dairy'],
    validation_hash: '4a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d',
    estimated_shelf_life_hours: 3.5,
    status: 'AVAILABLE',
    pickup_address: 'Janakpuri West, New Delhi',
    pickup_window: '3:00 PM – 6:00 PM today',
    distance_km: 3.2,
    donor_rating: 4.85,
    donor_reviews_count: 29,
    latitude: 28.6219,
    longitude: 77.0878,
    image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400&auto=format&fit=crop',
    created_at: new Date().toISOString()
  },
  {
    id: 'list-005',
    donor_name: 'Taj Palace Banquet Kitchen',
    donor_phone: '+91 98999 11223',
    food_title: 'Steamed Rice & Dal Tadka Trays',
    food_category: 'COOKED_MEALS',
    classification: 'CATEGORY_A',
    quantity_servings: 200,
    available_servings: 0,
    weight_kg: 60.0,
    is_veg: true,
    dietary_type: 'VEGETARIAN',
    freshness_score: 95.0,
    status: 'COLLECTED',
    pickup_address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
    pickup_window: 'Yesterday',
    distance_km: 4.8,
    donor_rating: 4.98,
    donor_reviews_count: 48,
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'list-006',
    donor_name: 'Taj Palace Banquet Kitchen',
    donor_phone: '+91 98999 11223',
    food_title: 'Fresh Milk & Paneer Tubs',
    food_category: 'DAIRY',
    classification: 'CATEGORY_B',
    quantity_servings: 150,
    available_servings: 0,
    weight_kg: 45.0,
    is_veg: true,
    dietary_type: 'VEGETARIAN',
    freshness_score: 92.0,
    status: 'COLLECTED',
    pickup_address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
    pickup_window: '3 days ago',
    distance_km: 4.8,
    donor_rating: 4.98,
    donor_reviews_count: 48,
    created_at: new Date(Date.now() - 3 * 86400000).toISOString()
  }
];

const INITIAL_REQUESTS = [
  {
    id: 'req-101',
    listing_id: 'list-005',
    food_title: 'Steamed Rice & Dal Tadka Trays',
    food_category: 'COOKED_MEALS',
    image_url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=400&auto=format&fit=crop',
    is_veg: true,
    donor_name: 'Taj Palace Banquet Kitchen',
    donor_phone: '+91 98999 11223',
    pickup_address: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
    pickup_window: 'Completed Yesterday',
    requested_servings: 200,
    est_weight_kg: 60.0,
    recipient_id: 'usr-ngo-101',
    recipient_name: 'Akshaya Patra Foundation',
    recipient_phone: '+91 98101 23456',
    transport_notes: 'Temperature controlled food transport van',
    status: 'COLLECTED',
    created_at: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: 'req-102',
    listing_id: 'list-003',
    food_title: 'Assorted Bread Loaves & Vegetable Cutlets',
    food_category: 'BAKERY',
    image_url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&auto=format&fit=crop',
    is_veg: true,
    donor_name: 'Bikanervala Sweets Dwarka',
    donor_phone: '+91 98222 33445',
    pickup_address: 'Sector 6 Dwarka, New Delhi',
    pickup_window: '1:00 PM – 6:00 PM today',
    requested_servings: 60,
    est_weight_kg: 18.0,
    recipient_id: 'usr-ngo-101',
    recipient_name: 'Akshaya Patra Foundation',
    recipient_phone: '+91 98101 23456',
    transport_notes: 'Pickup van with 4 crates',
    status: 'APPROVED',
    created_at: new Date().toISOString()
  }
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-101',
    request_id: 'req-101',
    listing_id: 'list-005',
    food_title: 'Steamed Rice & Dal Tadka Trays',
    donor_name: 'Taj Palace Banquet Kitchen',
    reviewer_id: 'usr-ngo-101',
    reviewer_name: 'Akshaya Patra Foundation',
    rating: 5,
    hygiene_rating: 5,
    punctuality_rating: 5,
    feedback_text: 'Exceptional food quality! Steaming hot and sealed in food-grade containers. Fed over 200 people seamlessly.',
    created_at: new Date(Date.now() - 86400000).toISOString()
  }
];

const INITIAL_METRICS = {
  total_meals_rescued: 15420,
  total_co2_avoided_kg: 38550.0,
  total_food_saved_tonnes: 4.62,
  active_ngo_partners: 54,
  verified_pickups_count: 3210,
  average_match_time_mins: 12.4
};

export default function App() {
  // Navigation State: 'landing' | 'login' | 'partner' | 'recipient'
  const [currentView, setCurrentView] = useState('landing');
  const [partnerTab, setPartnerTab] = useState('dashboard'); // 'dashboard' | 'rating' | 'leaderboard' | 'settings'
  const [recipientTab, setRecipientTab] = useState('dashboard'); // 'dashboard' | 'browse' | 'requests' | 'history' | 'ratings' | 'settings'

  // Authenticated User Session
  const [authUser, setAuthUser] = useState(() => {
    try {
      const saved = localStorage.getItem('union_auth_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Food Listings State
  const [listings, setListings] = useState(() => {
    try {
      const saved = localStorage.getItem('foodbridge_listings');
      return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
    } catch {
      return INITIAL_LISTINGS;
    }
  });

  // Recipient Requests State
  const [recipientRequests, setRecipientRequests] = useState(() => {
    try {
      const saved = localStorage.getItem('union_recipient_requests');
      return saved ? JSON.parse(saved) : INITIAL_REQUESTS;
    } catch {
      return INITIAL_REQUESTS;
    }
  });

  // Recipient Reviews State
  const [recipientReviews, setRecipientReviews] = useState(() => {
    try {
      const saved = localStorage.getItem('union_recipient_reviews');
      return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
    } catch {
      return INITIAL_REVIEWS;
    }
  });

  // Live Metrics
  const [liveMetrics, setLiveMetrics] = useState(() => {
    try {
      const saved = localStorage.getItem('foodbridge_metrics');
      return saved ? JSON.parse(saved) : INITIAL_METRICS;
    } catch {
      return INITIAL_METRICS;
    }
  });

  // Modals for Recipient & Auto-Split
  const [contactModalListing, setContactModalListing] = useState(null);
  const [qrModalListing, setQrModalListing] = useState(null);
  const [ratingModalConfig, setRatingModalConfig] = useState(null);
  const [splitModalListing, setSplitModalListing] = useState(null);
  const [splitResult, setSplitResult] = useState(null);
  const [splitLoading, setSplitLoading] = useState(false);

  // Toast Messaging
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');

  const showToast = (msg, type = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(''), 4500);
  };

  // URL Hash synchronization & Route Protection
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      
      if (!hash || hash === '/' || hash === 'home') {
        setCurrentView('landing');
      } else if (hash === 'login' || hash === '/login') {
        setCurrentView('login');
      } else if (hash.startsWith('partner') || hash.startsWith('/partner')) {
        // Protected route check for Surplus Partner
        if (!authUser) {
          showToast('Please sign in as a Surplus Partner to access the partner portal.', 'info');
          setCurrentView('login');
          window.location.hash = '#login';
          return;
        }
        if (authUser.role !== 'SURPLUS_PARTNER') {
          showToast('Access restricted: You are signed in as a Recipient.', 'info');
          setCurrentView('recipient');
          window.location.hash = '#recipient/dashboard';
          return;
        }
        setCurrentView('partner');
        if (hash.includes('rating')) setPartnerTab('rating');
        else if (hash.includes('leaderboard')) setPartnerTab('leaderboard');
        else if (hash.includes('settings')) setPartnerTab('settings');
        else if (hash.includes('map')) setPartnerTab('map');
        else setPartnerTab('dashboard');
      } else if (hash.startsWith('recipient') || hash.startsWith('/recipient')) {
        // Protected route check for Recipient
        if (!authUser) {
          showToast('Please sign in as a Recipient to access the shelter portal.', 'info');
          setCurrentView('login');
          window.location.hash = '#login';
          return;
        }
        if (authUser.role !== 'RECIPIENT') {
          showToast('Access restricted: You are signed in as a Surplus Partner.', 'info');
          setCurrentView('partner');
          window.location.hash = '#partner/dashboard';
          return;
        }
        setCurrentView('recipient');
        if (hash.includes('browse')) setRecipientTab('browse');
        else if (hash.includes('requests')) setRecipientTab('requests');
        else if (hash.includes('history')) setRecipientTab('history');
        else if (hash.includes('ratings')) setRecipientTab('ratings');
        else if (hash.includes('settings')) setRecipientTab('settings');
        else setRecipientTab('dashboard');
      }
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [authUser]);

  // Sync state to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('foodbridge_listings', JSON.stringify(listings));
    } catch {}
  }, [listings]);

  useEffect(() => {
    try {
      localStorage.setItem('union_recipient_requests', JSON.stringify(recipientRequests));
    } catch {}
  }, [recipientRequests]);

  useEffect(() => {
    try {
      localStorage.setItem('union_recipient_reviews', JSON.stringify(recipientReviews));
    } catch {}
  }, [recipientReviews]);

  useEffect(() => {
    try {
      localStorage.setItem('foodbridge_metrics', JSON.stringify(liveMetrics));
    } catch {}
  }, [liveMetrics]);

  useEffect(() => {
    try {
      if (authUser) {
        localStorage.setItem('union_auth_user', JSON.stringify(authUser));
      } else {
        localStorage.removeItem('union_auth_user');
      }
    } catch {}
  }, [authUser]);

  // Navigate helper
  const navigateTo = (view, options = {}) => {
    if (view === 'partner') {
      if (!authUser || authUser.role !== 'SURPLUS_PARTNER') {
        showToast('Please sign in as a Surplus Partner to access the dashboard.', 'info');
        setCurrentView('login');
        window.location.hash = '#login';
        return;
      }
      setCurrentView('partner');
      const tab = options.tab || 'dashboard';
      setPartnerTab(tab);
      window.location.hash = `#partner/${tab}`;
    } else if (view === 'recipient') {
      if (!authUser || authUser.role !== 'RECIPIENT') {
        showToast('Please sign in as a Recipient to access the shelter portal.', 'info');
        setCurrentView('login');
        window.location.hash = '#login';
        return;
      }
      setCurrentView('recipient');
      const tab = options.tab || 'dashboard';
      setRecipientTab(tab);
      window.location.hash = `#recipient/${tab}`;
    } else if (view === 'login') {
      setCurrentView('login');
      window.location.hash = '#login';
    } else {
      setCurrentView('landing');
      window.location.hash = '#';
    }
  };

  // Auth Handlers
  const handleLoginSuccess = (userObj) => {
    setAuthUser(userObj);
    showToast(`Welcome back, ${userObj.name}! Signed in as ${userObj.role === 'SURPLUS_PARTNER' ? 'Surplus Partner' : 'Recipient'}.`);

    if (userObj.role === 'SURPLUS_PARTNER') {
      setCurrentView('partner');
      setPartnerTab('dashboard');
      window.location.hash = '#partner/dashboard';
    } else {
      setCurrentView('recipient');
      setRecipientTab('dashboard');
      window.location.hash = '#recipient/dashboard';
    }
  };

  const handleLogout = () => {
    setAuthUser(null);
    setCurrentView('landing');
    window.location.hash = '#';
    showToast('You have been logged out safely.', 'info');
  };

  // Surplus Partner: Add listing
  const handleAddListing = (newListing) => {
    setListings(prev => [newListing, ...prev]);
    showToast(`Surplus batch "${newListing.food_title}" listed! Freshness score: ${newListing.freshness_score}%`);
    setLiveMetrics(prev => ({
      ...prev,
      total_meals_rescued: prev.total_meals_rescued + (newListing.quantity_servings || 50),
      total_food_saved_tonnes: Number((prev.total_food_saved_tonnes + (newListing.weight_kg || 15) / 1000).toFixed(2))
    }));
  };

  // Surplus Partner: Update listing status
  const handleUpdateListingStatus = (id, newStatus) => {
    setListings(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
    showToast(`Listing status updated to ${newStatus}.`);
  };

  // Surplus Partner: Update Profile
  const handleUpdateProfile = (updatedProfile) => {
    setAuthUser(prev => ({ ...prev, ...updatedProfile }));
    showToast('Facility profile details updated successfully.');
  };

  // ==========================================
  // RECIPIENT WORKFLOW ACTIONS & INVENTORY LOGIC
  // ==========================================

  // Recipient: Request food pickup with inventory reservation
  const handleRecipientRequestCreated = (newRequest, requestedCount) => {
    // 1. Update listings inventory
    setListings(prev => prev.map(item => {
      if (item.id === newRequest.listing_id) {
        const currentAvail = item.available_servings ?? item.quantity_servings;
        const newAvail = Math.max(0, currentAvail - requestedCount);
        return {
          ...item,
          available_servings: newAvail,
          status: newAvail === 0 ? 'RESERVED' : item.status
        };
      }
      return item;
    }));

    // 2. Add to recipient requests
    setRecipientRequests(prev => [newRequest, ...prev]);

    // 3. Feedback and navigate to My Requests tab
    showToast(`Pickup request submitted for ${requestedCount} servings of "${newRequest.food_title}"!`);
    setRecipientTab('requests');
    window.location.hash = '#recipient/requests';
  };

  // Recipient: Cancel request & restore inventory
  const handleCancelRecipientRequest = (requestId, listingId, restoredCount) => {
    // 1. Mark request as CANCELLED
    setRecipientRequests(prev => prev.map(r => 
      r.id === requestId ? { ...r, status: 'CANCELLED' } : r
    ));

    // 2. Restore inventory to listing
    if (listingId && restoredCount) {
      setListings(prev => prev.map(item => {
        if (item.id === listingId) {
          const currentAvail = item.available_servings ?? 0;
          const restoredAvail = currentAvail + restoredCount;
          return {
            ...item,
            available_servings: restoredAvail,
            status: item.status === 'RESERVED' ? 'AVAILABLE' : item.status
          };
        }
        return item;
      }));
    }

    showToast('Request cancelled. Inventory restored to active surplus.');
  };

  // Recipient: Complete Pickup (Handshake confirmed)
  const handleCompleteRecipientPickup = (request) => {
    setRecipientRequests(prev => prev.map(r => 
      r.id === request.id ? { ...r, status: 'COLLECTED' } : r
    ));

    // Update global metrics
    setLiveMetrics(prev => ({
      ...prev,
      total_meals_rescued: prev.total_meals_rescued + (request.requested_servings || 50),
      total_food_saved_tonnes: Number((prev.total_food_saved_tonnes + (request.est_weight_kg || 15) / 1000).toFixed(2)),
      verified_pickups_count: prev.verified_pickups_count + 1
    }));

    showToast(`Pickup completed for "${request.food_title}"! Don't forget to rate the partner.`);
  };

  // Recipient: Submit Review
  const handleSubmitRecipientReview = (newReview) => {
    setRecipientReviews(prev => [newReview, ...prev]);

    // Recalculate donor's rating in active listings
    setListings(prev => prev.map(item => {
      if (item.donor_name === newReview.donor_name) {
        const currentCount = item.donor_reviews_count || 48;
        const currentRating = item.donor_rating || 4.9;
        const newRating = Number((((currentRating * currentCount) + newReview.rating) / (currentCount + 1)).toFixed(2));
        return {
          ...item,
          donor_rating: newRating,
          donor_reviews_count: currentCount + 1
        };
      }
      return item;
    }));

    showToast('Trust rating recorded to Public Ledger! Donor score updated.');
  };

  // Recipient: Update Profile
  const handleUpdateRecipientProfile = (updatedProfile) => {
    setAuthUser(prev => ({ ...prev, ...updatedProfile }));
    showToast('Recipient organization profile updated successfully.');
  };

  // Auto-Split Engine (Shared)
  const handleTriggerSplit = async (listing) => {
    setSplitModalListing(listing);
    setSplitLoading(true);
    setSplitResult(null);

    // Try backend first
    try {
      const res = await fetch(`${API_URL}/api/matching/allocate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ listing_id: listing.id, max_recipients: 4 }),
        signal: AbortSignal.timeout(3000)
      });
      if (res.ok) {
        const data = await res.json();
        setSplitResult(data);
        showToast(`Auto-split computed across ${data.allocations?.length || 3} verified organizations!`);
        setSplitLoading(false);
        return;
      }
    } catch {}

    const totalServings = listing.quantity_servings || 100;
    const totalWeight = listing.weight_kg || 30;
    const allocations = [
      { ngo_id: 'ngo-101', ngo_name: 'Akshaya Patra Foundation', category_type: 'NGO / Food Shelter', allocated_servings: Math.ceil(totalServings * 0.45), allocated_weight_kg: (totalWeight * 0.45).toFixed(1), distance_km: 2.1, estimated_transit_mins: 12, address: 'Dwarka Sector 10, New Delhi', phone: '+91 98101 23456' },
      { ngo_id: 'ngo-102', ngo_name: 'Sunrise Children Orphanage', category_type: 'Orphanage', allocated_servings: Math.ceil(totalServings * 0.35), allocated_weight_kg: (totalWeight * 0.35).toFixed(1), distance_km: 3.4, estimated_transit_mins: 16, address: 'Janakpuri Block B, New Delhi', phone: '+91 98234 56789' },
      { ngo_id: 'ngo-103', ngo_name: 'Hope Senior Old Age Home', category_type: 'Old Age Home', allocated_servings: Math.floor(totalServings * 0.20), allocated_weight_kg: (totalWeight * 0.20).toFixed(1), distance_km: 4.8, estimated_transit_mins: 20, address: 'Uttam Nagar East, New Delhi', phone: '+91 98345 67890' }
    ];

    setSplitResult({
      listing_id: listing.id,
      total_servings: totalServings,
      matching_timestamp: new Date().toISOString(),
      allocations
    });
    setSplitLoading(false);
  };

  const handleApproveSplitDispatch = () => {
    if (!splitModalListing || !splitResult) return;

    setListings(prev => prev.map(item => {
      if (item.id === splitModalListing.id) {
        return { ...item, status: 'SPLIT_ALLOCATED', split_allocations: splitResult.allocations };
      }
      return item;
    }));

    setLiveMetrics(prev => ({
      ...prev,
      total_meals_rescued: prev.total_meals_rescued + Math.floor((splitModalListing.quantity_servings || 100) * 0.9),
      verified_pickups_count: prev.verified_pickups_count + splitResult.allocations.length
    }));

    showToast(`Dispatch approved! Alerts sent to ${splitResult.allocations.length} shelters.`);
    setSplitModalListing(null);
    setSplitResult(null);
  };

  const handleQRVerified = (verifiedListing) => {
    setListings(prev => prev.map(item => {
      if (item.id === verifiedListing.id) {
        return { ...item, status: 'VERIFIED_PICKUP' };
      }
      return item;
    }));

    setLiveMetrics(prev => ({
      ...prev,
      total_meals_rescued: prev.total_meals_rescued + (verifiedListing.quantity_servings || 50),
      total_food_saved_tonnes: Number((prev.total_food_saved_tonnes + (verifiedListing.weight_kg || 15) / 1000).toFixed(2)),
      verified_pickups_count: prev.verified_pickups_count + 1
    }));

    showToast(`QR Pickup verified for "${verifiedListing.food_title}"! Trust ledger updated.`);
  };

  return (
    <div className="min-h-screen">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className={`fixed top-5 right-5 z-50 p-4 rounded-2xl ${
          toastType === 'info' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
        } font-semibold text-xs shadow-2xl flex items-center space-x-2.5 max-w-sm animate-fadeIn border border-white/20`}>
          <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* VIEW 1: LANDING PAGE */}
      {currentView === 'landing' && (
        <LandingPage
          onNavigate={(view, opts) => navigateTo(view, opts)}
          liveMetrics={liveMetrics}
        />
      )}

      {/* VIEW 2: LOGIN / ROLE SELECTION PAGE */}
      {currentView === 'login' && (
        <LoginPage
          onNavigate={(view) => navigateTo(view)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* VIEW 3: SURPLUS PARTNER DASHBOARD (PROTECTED) */}
      {currentView === 'partner' && (
        <PartnerLayout
          activeTab={partnerTab}
          onTabChange={(tab) => {
            setPartnerTab(tab);
            window.location.hash = `#partner/${tab}`;
          }}
          user={authUser}
          onLogout={handleLogout}
        >
          {partnerTab === 'dashboard' && (
            <PartnerDashboard
              user={authUser}
              listings={listings}
              onAddListing={handleAddListing}
              onUpdateListingStatus={handleUpdateListingStatus}
            />
          )}

          {partnerTab === 'rating' && (
            <PartnerRating user={authUser} />
          )}

          {partnerTab === 'leaderboard' && (
            <PartnerLeaderboard user={authUser} />
          )}

          {partnerTab === 'settings' && (
            <PartnerSettings
              user={authUser}
              onUpdateProfile={handleUpdateProfile}
            />
          )}
        </PartnerLayout>
      )}

      {/* VIEW 4: RECIPIENT PORTAL (PROTECTED) */}
      {currentView === 'recipient' && (
        <RecipientPortal
          user={authUser || { name: 'Akshaya Patra Foundation', role: 'RECIPIENT' }}
          listings={listings}
          requests={recipientRequests}
          reviews={recipientReviews}
          activeTab={recipientTab}
          onTabChange={(tab) => {
            setRecipientTab(tab);
            window.location.hash = `#recipient/${tab}`;
          }}
          onLogout={handleLogout}
          onRequestCreated={handleRecipientRequestCreated}
          onCancelRequest={handleCancelRecipientRequest}
          onCompletePickup={handleCompleteRecipientPickup}
          onSubmitReview={handleSubmitRecipientReview}
          onUpdateProfile={handleUpdateRecipientProfile}
        />
      )}

      {/* Shared Modals */}
      {contactModalListing && (
        <ContactSharingModal
          listing={contactModalListing}
          onClose={() => setContactModalListing(null)}
          API_URL={API_URL}
        />
      )}

      {qrModalListing && (
        <QRModal
          listing={qrModalListing}
          onClose={() => setQrModalListing(null)}
          API_URL={API_URL}
          onVerified={() => handleQRVerified(qrModalListing)}
          onOpenRating={(listing) => {
            setQrModalListing(null);
            setRatingModalConfig({ listing, role: 'NGO' });
          }}
        />
      )}

      {ratingModalConfig && (
        <RatingModal
          listing={ratingModalConfig.listing}
          initialRole={ratingModalConfig.role}
          onClose={() => setRatingModalConfig(null)}
          API_URL={API_URL}
          onRatingSubmitted={() => {
            showToast('Trust rating recorded to Public Ledger!');
            setRatingModalConfig(null);
          }}
        />
      )}

      {/* Auto-Split Modal */}
      {splitModalListing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#121912] w-full max-w-lg rounded-3xl p-6 border border-emerald-500/40 shadow-2xl relative space-y-5 text-white">
            
            <button
              onClick={() => { setSplitModalListing(null); setSplitResult(null); }}
              className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Split className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-white">Smart Auto-Split Allocation</h3>
                <p className="text-xs text-zinc-400">Multi-recipient distribution across NGOs, Orphanages & Shelters</p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#182418] border border-zinc-800 text-xs">
              <div className="text-zinc-400 mb-1">Surplus Batch:</div>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-white">{splitModalListing.food_title}</span>
                <span className="text-emerald-400 font-bold">{splitModalListing.quantity_servings} servings · {splitModalListing.weight_kg} kg</span>
              </div>
              <div className="text-zinc-400 text-[10px] mt-1 flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-[#FF5722]" />
                <span>{splitModalListing.pickup_address}</span>
              </div>
            </div>

            {splitLoading ? (
              <div className="p-8 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
                <div className="text-xs text-zinc-400">Running Haversine proximity engine + shelter capacity matching...</div>
              </div>
            ) : splitResult ? (
              <div className="space-y-4">
                <div className="p-3 rounded-xl bg-[#182418] border border-zinc-800 text-xs flex justify-between items-center">
                  <span>Total Surplus: <strong className="text-white">{splitResult.total_servings} Servings</strong></span>
                  <span className="text-emerald-400 font-semibold">→ {splitResult.allocations?.length} Organizations</span>
                </div>

                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {splitResult.allocations?.map((alloc, idx) => {
                    const pct = Math.round((alloc.allocated_servings / splitResult.total_servings) * 100);
                    return (
                      <div key={idx} className="p-3 rounded-xl bg-[#141d14] border border-emerald-500/20 space-y-1.5">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="font-bold text-white text-xs block">{alloc.ngo_name}</span>
                            <span className="text-[10px] text-emerald-400 font-semibold uppercase">{alloc.category_type}</span>
                          </div>
                          <div className="text-right">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 font-bold text-xs border border-emerald-500/30">
                              {alloc.allocated_servings} Servings
                            </span>
                          </div>
                        </div>

                        <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${pct}%` }} />
                        </div>

                        <div className="flex items-center justify-between text-zinc-400 text-[10px]">
                          <span>{alloc.distance_km} km away</span>
                          <span>ETA: {alloc.estimated_transit_mins} mins</span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  onClick={handleApproveSplitDispatch}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold text-xs sm:text-sm transition-all shadow-lg flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Approve Split & Dispatch Instant Alerts</span>
                </button>
              </div>
            ) : null}

          </div>
        </div>
      )}

    </div>
  );
}

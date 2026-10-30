import React, { useState } from 'react';
import { 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  Bell, 
  ShieldCheck, 
  Save, 
  Truck, 
  HeartHandshake, 
  CheckCircle2, 
  Info 
} from 'lucide-react';

export default function RecipientSettings({ user, onUpdateProfile }) {
  const [profile, setProfile] = useState({
    name: user?.name || 'Akshaya Patra Foundation',
    organization_name: user?.name || 'Akshaya Patra Foundation (Delhi Chapter)',
    contact_person: 'Anil Kumar (Logistics & Shelter Director)',
    account_type: user?.category || 'NGO / Community Kitchen',
    email: user?.email || 'akshaya.delhi@unionfoodbridge.org',
    phone: user?.phone || '+91 98101 23456',
    address: user?.location || 'Sector 10, Dwarka, New Delhi',
    city: 'New Delhi',
    pincode: '110075',
    max_vehicle_capacity_meals: 450,
    has_cold_storage: true,
  });

  const [notifications, setNotifications] = useState({
    instant_match_alerts: true,
    whatsapp_dispatch: true,
    sms_arrival_reminders: true,
    weekly_impact_report: true,
  });

  const [toastMsg, setToastMsg] = useState('');

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleToggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile(profile);
    }
    setToastMsg('Recipient shelter settings saved successfully.');
    setTimeout(() => setToastMsg(''), 4000);
  };

  const handleCancel = () => {
    setProfile({
      name: user?.name || 'Akshaya Patra Foundation',
      organization_name: user?.name || 'Akshaya Patra Foundation (Delhi Chapter)',
      contact_person: 'Anil Kumar (Logistics & Shelter Director)',
      account_type: user?.category || 'NGO / Community Kitchen',
      email: user?.email || 'akshaya.delhi@unionfoodbridge.org',
      phone: user?.phone || '+91 98101 23456',
      address: user?.location || 'Sector 10, Dwarka, New Delhi',
      city: 'New Delhi',
      pincode: '110075',
      max_vehicle_capacity_meals: 450,
      has_cold_storage: true,
    });
    setToastMsg('Changes reverted.');
    setTimeout(() => setToastMsg(''), 3000);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-4xl">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-zinc-200/80">
        <div>
          <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-zinc-900 tracking-tight">
            Recipient Shelter Profile & Settings
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Manage your shelter organization details, intake capacity, and proximity dispatch alerts
          </p>
        </div>

        <div className="flex items-center space-x-1.5 text-xs text-zinc-500 bg-white px-3.5 py-1.5 rounded-xl border border-zinc-200 shadow-sm self-start sm:self-auto">
          <Info className="w-3.5 h-3.5 text-[#FF5722]" />
          <span>Local session storage • REST API ready</span>
        </div>
      </div>

      {toastMsg && (
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center space-x-2 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{toastMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Section 1: Shelter / Organization Profile */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 pb-3 border-b border-zinc-100">
            <HeartHandshake className="w-5 h-5 text-[#FF5722]" />
            <h2 className="font-display font-bold text-lg text-zinc-900">
              Shelter & Recipient Profile
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Recipient / Display Name
              </label>
              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Organization Legal Name
              </label>
              <input
                type="text"
                name="organization_name"
                value={profile.organization_name}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Shelter Contact Person & Role
              </label>
              <input
                type="text"
                name="contact_person"
                value={profile.contact_person}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Account Category Type
              </label>
              <select
                name="account_type"
                value={profile.account_type}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 bg-white"
              >
                <option value="NGO / Food Shelter">NGO / Food Shelter</option>
                <option value="Community Kitchen">Community Kitchen</option>
                <option value="Orphanage / Children Home">Orphanage / Children Home</option>
                <option value="Old Age Home">Old Age Home</option>
                <option value="Animal Rescue / Shelter">Animal Rescue / Shelter</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Contact & Pickup Depot */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 pb-3 border-b border-zinc-100">
            <MapPin className="w-5 h-5 text-[#FF5722]" />
            <h2 className="font-display font-bold text-lg text-zinc-900">
              Contact & Operating Depot
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Official Contact Phone
              </label>
              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Registered Email Address
              </label>
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Shelter Distribution Address
              </label>
              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                City / Region
              </label>
              <input
                type="text"
                name="city"
                value={profile.city}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Max Vehicle Meal Capacity (Servings)
              </label>
              <input
                type="number"
                name="max_vehicle_capacity_meals"
                value={profile.max_vehicle_capacity_meals}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Notification Preferences */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-zinc-100">
            <Bell className="w-5 h-5 text-[#FF5722]" />
            <h2 className="font-display font-bold text-lg text-zinc-900">
              Notification Preferences
            </h2>
          </div>

          <div className="space-y-3">
            {[
              { key: 'instant_match_alerts', title: 'Instant Surplus Alerts', desc: 'Notify immediately when restaurants list surplus within 5 km of your shelter' },
              { key: 'whatsapp_dispatch', title: 'WhatsApp Pickup Handoffs', desc: 'Receive pickup address and donor phone directly on WhatsApp' },
              { key: 'sms_arrival_reminders', title: 'SMS Critical Reminders', desc: 'Get SMS notifications when a food batch shelf-life drops below 2 hours' },
              { key: 'weekly_impact_report', title: 'Weekly Community Meals Digest', desc: 'Weekly summary of total meals rescued and carbon emission reductions' },
            ].map((pref) => (
              <label
                key={pref.key}
                className="flex items-start justify-between p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/70 hover:bg-zinc-100/60 cursor-pointer transition-colors"
              >
                <div>
                  <div className="font-bold text-xs sm:text-sm text-zinc-900">{pref.title}</div>
                  <div className="text-[11px] text-zinc-500 mt-0.5">{pref.desc}</div>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[pref.key]}
                  onChange={() => handleToggleNotification(pref.key)}
                  className="mt-1 w-4 h-4 rounded text-[#FF5722] focus:ring-[#FF5722]"
                />
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end space-x-3 pt-2">
          <button
            type="button"
            onClick={handleCancel}
            className="px-6 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-zinc-700 font-bold text-xs transition-colors"
          >
            Cancel / Reset
          </button>
          
          <button
            type="submit"
            className="px-7 py-2.5 rounded-xl bg-[#FF5722] hover:bg-[#E64A19] active:scale-95 text-white font-bold text-xs transition-all shadow-lg shadow-orange-500/25 flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Changes</span>
          </button>
        </div>

      </form>

    </div>
  );
}

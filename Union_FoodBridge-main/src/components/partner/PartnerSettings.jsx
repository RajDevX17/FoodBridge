import React, { useState } from 'react';
import { Building, Phone, Mail, MapPin, Bell, Shield, CheckCircle2, Save, X, Info } from 'lucide-react';

export default function PartnerSettings({ user, onUpdateProfile }) {
  const [profile, setProfile] = useState({
    name: user?.name || 'Taj Palace Banquet Kitchen',
    category: user?.category || 'Hospitality & Banquet Hall',
    contact_person: 'Chef Vikramaditya Sharma (Head of Operations)',
    phone: user?.phone || '+91 98999 11223',
    email: user?.email || 'taj.kitchen@unionfoodbridge.org',
    address: user?.location || 'Sardar Patel Marg, Diplomatic Enclave',
    city: 'New Delhi',
    pincode: '110021',
    fssai_license: '10014011002198',
    operating_hours: '08:00 AM – 11:30 PM (Daily)',
  });

  const [notifications, setNotifications] = useState({
    sms_alerts: true,
    whatsapp_handoff: true,
    email_weekly_digest: true,
    instant_proximity_match: true,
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
    setToastMsg('Profile settings saved to local session.');
    setTimeout(() => setToastMsg(''), 4000);
  };

  const handleCancel = () => {
    setProfile({
      name: user?.name || 'Taj Palace Banquet Kitchen',
      category: user?.category || 'Hospitality & Banquet Hall',
      contact_person: 'Chef Vikramaditya Sharma (Head of Operations)',
      phone: user?.phone || '+91 98999 11223',
      email: user?.email || 'taj.kitchen@unionfoodbridge.org',
      address: user?.location || 'Sardar Patel Marg, Diplomatic Enclave',
      city: 'New Delhi',
      pincode: '110021',
      fssai_license: '10014011002198',
      operating_hours: '08:00 AM – 11:30 PM (Daily)',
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
            Partner Profile & System Settings
          </h1>
          <p className="text-zinc-500 text-xs sm:text-sm mt-1">
            Manage your kitchen facility profile, emergency contact numbers, and dispatch notifications
          </p>
        </div>

        {/* Backend notice */}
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
        
        {/* Section 1: Business Profile Information */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 pb-3 border-b border-zinc-100">
            <Building className="w-5 h-5 text-[#FF5722]" />
            <h2 className="font-display font-bold text-lg text-zinc-900">
              Organization & Kitchen Facility
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Organization / Business Name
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
                Business Category
              </label>
              <input
                type="text"
                name="category"
                value={profile.category}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Contact Person & Designation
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
                FSSAI License / Registration No.
              </label>
              <input
                type="text"
                name="fssai_license"
                value={profile.fssai_license}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800 font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact Information & Location */}
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-zinc-200/80 shadow-sm space-y-5">
          <div className="flex items-center space-x-2 pb-3 border-b border-zinc-100">
            <MapPin className="w-5 h-5 text-[#FF5722]" />
            <h2 className="font-display font-bold text-lg text-zinc-900">
              Contact & Pickup Coordinates
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Direct Dispatch Phone Number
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
                Official Business Email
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
                Pickup Address / Loading Bay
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
                Kitchen Operating Hours
              </label>
              <input
                type="text"
                name="operating_hours"
                value={profile.operating_hours}
                onChange={handleProfileChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-zinc-800"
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
              { key: 'instant_proximity_match', title: 'Instant Proximity Match Alerts', desc: 'Notify immediately when an NGO claims your surplus listing' },
              { key: 'whatsapp_handoff', title: 'WhatsApp Handoff Details', desc: 'Send pickup OTP and driver contact directly via WhatsApp' },
              { key: 'sms_alerts', title: 'SMS Critical Notifications', desc: 'Receive SMS reminders 30 minutes before scheduled pickup window closes' },
              { key: 'email_weekly_digest', title: 'Weekly Environmental Impact Digest', desc: 'Receive weekly CO2 reduction certificates and CSR reports' },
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

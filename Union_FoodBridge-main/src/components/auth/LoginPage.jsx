import React, { useState } from 'react';
import { Utensils, HeartHandshake, ArrowLeft, ArrowRight, ShieldCheck, Lock, Mail, Building, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';

export default function LoginPage({ onNavigate, onLoginSuccess, initialRole = 'SURPLUS_PARTNER' }) {
  const [selectedRole, setSelectedRole] = useState(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Sample credentials for quick hackathon testing
  const demoAccounts = {
    SURPLUS_PARTNER: {
      name: 'Taj Palace Banquet Kitchen',
      email: 'taj.kitchen@unionfoodbridge.org',
      role: 'SURPLUS_PARTNER',
      category: 'Hospitality & Banquet Hall',
      location: 'Sardar Patel Marg, Diplomatic Enclave, New Delhi',
      phone: '+91 98999 11223',
    },
    RECIPIENT: {
      name: 'Akshaya Patra Foundation',
      email: 'akshaya.delhi@unionfoodbridge.org',
      role: 'RECIPIENT',
      category: 'NGO / Community Kitchen',
      location: 'Sector 10, Dwarka, New Delhi',
      phone: '+91 98101 23456',
    }
  };

  const handleSelectRole = (role) => {
    setSelectedRole(role);
    setError('');
  };

  const handleQuickDemoFill = () => {
    const demo = demoAccounts[selectedRole];
    setEmail(demo.email);
    setPassword('demoPass123!');
    setError('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Please enter your email or organization ID');
      return;
    }
    if (!password) {
      setError('Please enter your password');
      return;
    }

    setLoading(true);

    // Simulated frontend auth processing with validation
    setTimeout(() => {
      setLoading(false);
      const isPartner = selectedRole === 'SURPLUS_PARTNER';
      const demoUser = demoAccounts[selectedRole];

      const authenticatedUser = {
        id: isPartner ? 'usr-partner-001' : 'usr-ngo-101',
        name: isPartner ? (email.includes('taj') ? 'Taj Palace Banquet Kitchen' : 'Partner Kitchen') : (email.includes('akshaya') ? 'Akshaya Patra Foundation' : 'Verified Recipient'),
        email: email,
        role: selectedRole,
        category: demoUser.category,
        location: demoUser.location,
        phone: demoUser.phone,
        authenticated_at: new Date().toISOString(),
      };

      onLoginSuccess(authenticatedUser);
    }, 600);
  };

  const isPartner = selectedRole === 'SURPLUS_PARTNER';

  return (
    <div className="min-h-screen bg-[#FBFBFC] text-zinc-900 flex flex-col font-sans selection:bg-[#FF5722] selection:text-white">
      
      {/* Top Bar with Return to Landing Page */}
      <nav className="bg-white border-b border-zinc-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <button
          onClick={() => onNavigate('landing')}
          className="inline-flex items-center space-x-2 text-xs sm:text-sm font-semibold text-zinc-600 hover:text-zinc-900 transition-colors p-1 rounded-lg hover:bg-zinc-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Union Food Bridge</span>
        </button>

        <div className="flex items-center space-x-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#FF5722] to-amber-500 flex items-center justify-center text-white text-xs font-bold shadow-sm">
            <Utensils className="w-4 h-4" />
          </div>
          <span className="font-display font-extrabold text-sm sm:text-base text-zinc-900">
            Union <span className="text-[#FF5722]">Food Bridge</span>
          </span>
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8 sm:py-12 flex flex-col justify-center">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#FF5722] bg-orange-50 border border-orange-200 px-3 py-1 rounded-full mb-2">
            Secure Authentication Portal
          </span>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-zinc-900 tracking-tight">
            Choose Your Platform Role
          </h1>
          <p className="text-zinc-600 text-xs sm:text-sm mt-2">
            Select your organization category to proceed to the dedicated dashboard and access verified redistribution tools.
          </p>
        </div>

        {/* 2 Prominent Role Options Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto w-full mb-8">
          
          {/* Option A: Surplus Partner */}
          <div
            onClick={() => handleSelectRole('SURPLUS_PARTNER')}
            className={`cursor-pointer rounded-3xl p-6 sm:p-7 border-2 transition-all relative flex flex-col justify-between ${
              isPartner
                ? 'bg-white border-[#FF5722] shadow-xl shadow-orange-500/10 ring-2 ring-orange-500/20'
                : 'bg-white border-zinc-200/90 hover:border-orange-300 shadow-sm hover:shadow-md'
            }`}
          >
            {isPartner && (
              <div className="absolute top-4 right-4 bg-[#FF5722] text-white p-1 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}

            <div>
              <div className="w-13 h-13 w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-[#FF5722] flex items-center justify-center mb-4">
                <Utensils className="w-6 h-6" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5722] bg-orange-50 px-2 py-0.5 rounded-md border border-orange-200 inline-block mb-1.5">
                Option A • Food Provider
              </span>

              <h3 className="font-display font-extrabold text-xl text-zinc-900 mb-2">
                Surplus Partner
              </h3>

              <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-4">
                For restaurants, cafés, hostels, canteens, banquet halls, grocery stores, and food businesses with excess edible meals.
              </p>

              <div className="space-y-2 text-xs text-zinc-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5722] flex-shrink-0" />
                  <span>List surplus food in under 60 seconds</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5722] flex-shrink-0" />
                  <span>AI Freshness & storage temperature checks</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5722] flex-shrink-0" />
                  <span>Verified NGO handoff & trust rating leaderboard</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100">
              <button
                type="button"
                className={`w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
                  isPartner
                    ? 'bg-[#FF5722] text-white shadow-md'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800'
                }`}
              >
                <span>Continue as Surplus Partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Option B: Recipient */}
          <div
            onClick={() => handleSelectRole('RECIPIENT')}
            className={`cursor-pointer rounded-3xl p-6 sm:p-7 border-2 transition-all relative flex flex-col justify-between ${
              !isPartner
                ? 'bg-white border-emerald-600 shadow-xl shadow-emerald-500/10 ring-2 ring-emerald-500/20'
                : 'bg-white border-zinc-200/90 hover:border-emerald-300 shadow-sm hover:shadow-md'
            }`}
          >
            {!isPartner && (
              <div className="absolute top-4 right-4 bg-emerald-600 text-white p-1 rounded-full">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            )}

            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center mb-4">
                <HeartHandshake className="w-6 h-6" />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 inline-block mb-1.5">
                Option B • Food Receiver
              </span>

              <h3 className="font-display font-extrabold text-xl text-zinc-900 mb-2">
                Recipient
              </h3>

              <p className="text-zinc-600 text-xs sm:text-sm leading-relaxed mb-4">
                For NGOs, community kitchens, shelters, orphanages, old age homes, animal rescues, and eligible individuals.
              </p>

              <div className="space-y-2 text-xs text-zinc-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Real-time proximity feed & interactive map</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Auto-split multi-shelter distribution</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Cryptographic QR pickup verification handshakes</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100">
              <button
                type="button"
                className={`w-full py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 ${
                  !isPartner
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-zinc-100 hover:bg-zinc-200 text-zinc-800'
                }`}
              >
                <span>Continue as Recipient</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Authentication Form Card */}
        <div className="max-w-md mx-auto w-full bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200/90 shadow-xl animate-fadeIn">
          
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-100">
            <div className="flex items-center space-x-2">
              <ShieldCheck className={`w-4 h-4 ${isPartner ? 'text-[#FF5722]' : 'text-emerald-600'}`} />
              <span className="text-xs font-bold text-zinc-800">
                {isPartner ? 'Surplus Partner Sign In' : 'Recipient Portal Sign In'}
              </span>
            </div>
            
            {/* Quick Demo Fill Button */}
            <button
              type="button"
              onClick={handleQuickDemoFill}
              className="text-[11px] font-bold text-[#FF5722] hover:text-[#E64A19] flex items-center space-x-1 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200 transition-colors"
            >
              <Sparkles className="w-3 h-3" />
              <span>Fill Demo Credentials</span>
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {/* Email / Org ID */}
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1.5">
                {isPartner ? 'Business Email or Partner ID' : 'Organization Email or Registration ID'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isPartner ? 'taj.kitchen@unionfoodbridge.org' : 'akshaya.delhi@unionfoodbridge.org'}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-xs sm:text-sm text-zinc-800 transition-all placeholder:text-zinc-400"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-bold text-zinc-700">Password</label>
                <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('For hackathon demonstration, click "Fill Demo Credentials" to sign in instantly.'); }} className="text-[11px] text-zinc-400 hover:text-zinc-600">
                  Forgot?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-[#FF5722] text-xs sm:text-sm text-zinc-800 transition-all placeholder:text-zinc-400"
                  required
                />
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center space-x-2 text-zinc-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-zinc-300 text-[#FF5722] focus:ring-[#FF5722]"
                />
                <span>Remember session</span>
              </label>
              <span className="text-[11px] text-zinc-400">
                Ready for API backend
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-bold text-sm text-white transition-all shadow-lg flex items-center justify-center space-x-2 ${
                isPartner
                  ? 'bg-[#FF5722] hover:bg-[#E64A19] shadow-orange-500/25'
                  : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/25'
              } ${loading ? 'opacity-70 cursor-not-allowed' : 'active:scale-95'}`}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <span>Sign In as {isPartner ? 'Surplus Partner' : 'Recipient'}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Integration Notice */}
          <div className="mt-4 pt-3 border-t border-zinc-100 text-center text-[10px] text-zinc-400">
            🔒 Client-side secure authentication flow • Pre-configured for REST backend endpoints
          </div>

        </div>

      </main>

    </div>
  );
}

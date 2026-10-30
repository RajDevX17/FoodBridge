import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Compass, 
  ClipboardList, 
  History, 
  Star, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  HeartHandshake, 
  ShieldCheck, 
  Bell,
  MapPin
} from 'lucide-react';
import LogoutModal from '../partner/LogoutModal';

export default function RecipientLayout({
  activeTab = 'dashboard',
  onTabChange,
  user,
  onLogout,
  requestsCount = 0,
  children
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Strictly ordered as required by the prompt:
  // 1. Dashboard
  // 2. Live Map
  // 3. Browse Food
  // 4. My Requests
  // 5. Pickup History
  // 6. Ratings & Reviews
  // 7. Settings
  // 8. Logout (fixed at bottom)
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'map', label: 'Live Map', icon: MapPin },
    { id: 'browse', label: 'Browse Food', icon: Compass },
    { id: 'requests', label: 'My Requests', icon: ClipboardList, badge: requestsCount > 0 ? requestsCount : null },
    { id: 'history', label: 'Pickup History', icon: History },
    { id: 'ratings', label: 'Ratings & Reviews', icon: Star },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (tabId) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-zinc-900 flex font-sans selection:bg-[#FF5722] selection:text-white">
      
      {/* 1. Desktop Persistent Left Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-zinc-200/80 flex-col justify-between p-5 sticky top-0 h-screen z-30 shadow-sm">
        
        <div className="space-y-6">
          
          {/* Brand Logo Header */}
          <div className="flex items-center space-x-2.5 pb-4 border-b border-zinc-100">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#FF5722] to-amber-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <div className="font-display font-extrabold text-base tracking-tight text-zinc-900 leading-tight">
                Union <span className="text-[#FF5722]">Food Bridge</span>
              </div>
              <div className="text-[10px] uppercase tracking-wider text-zinc-400 font-bold mt-0.5">
                Recipient Shelter Portal
              </div>
            </div>
          </div>

          {/* Recipient Profile Badge */}
          <div className="p-3 rounded-2xl bg-orange-50/70 border border-orange-100 flex items-center space-x-3">
            <div className="w-9 h-9 rounded-xl bg-[#FF5722] text-white flex items-center justify-center font-bold text-xs">
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'AP'}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-bold text-zinc-900 truncate">
                {user?.name || 'Akshaya Patra'}
              </div>
              <div className="text-[10px] text-zinc-500 flex items-center space-x-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                <span className="truncate">Verified Recipient</span>
              </div>
            </div>
          </div>

          {/* Navigation Links in strict required order */}
          <nav className="space-y-1.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 px-3 py-1">
              Recipient Menu
            </div>
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all ${
                    isActive
                      ? 'bg-orange-50 text-[#FF5722] border border-orange-200/80 shadow-sm'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/70'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#FF5722]' : 'text-zinc-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge ? (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#FF5722] text-white">
                      {item.badge}
                    </span>
                  ) : isActive ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5722]" />
                  ) : null}
                </button>
              );
            })}
          </nav>

        </div>

        {/* Bottom Section: Logout fixed at bottom */}
        <div className="pt-4 border-t border-zinc-100 space-y-2">
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 hover:text-rose-700 font-bold text-xs sm:text-sm transition-all"
          >
            <LogOut className="w-4 h-4 text-rose-500" />
            <span>Logout</span>
          </button>
        </div>

      </aside>

      {/* 2. Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Mobile Header Bar */}
        <header className="lg:hidden sticky top-0 z-40 bg-white border-b border-zinc-200 px-4 py-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-[#FF5722] text-white flex items-center justify-center font-bold text-xs shadow-sm">
              <HeartHandshake className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-sm text-zinc-900">
              Union <span className="text-[#FF5722]">Food Bridge</span>
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-[11px] font-bold text-zinc-600 bg-zinc-100 px-2.5 py-1 rounded-lg">
              {navItems.find(n => n.id === activeTab)?.label || 'Dashboard'}
            </span>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-zinc-600 hover:text-zinc-900 rounded-lg hover:bg-zinc-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex">
            <div className="w-72 bg-white h-full p-5 flex flex-col justify-between shadow-2xl animate-fadeIn">
              
              <div className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-xl bg-[#FF5722] text-white flex items-center justify-center">
                      <HeartHandshake className="w-4 h-4" />
                    </div>
                    <span className="font-display font-bold text-sm text-zinc-900">Recipient Menu</span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-1 text-zinc-400 hover:text-zinc-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="space-y-1.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all ${
                          isActive
                            ? 'bg-orange-50 text-[#FF5722] border border-orange-200'
                            : 'text-zinc-600 hover:bg-zinc-100'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <Icon className="w-4 h-4" />
                          <span>{item.label}</span>
                        </div>
                        {item.badge && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FF5722] text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Mobile Logout */}
              <div className="pt-4 border-t border-zinc-100">
                <button
                  onClick={() => { setMobileMenuOpen(false); setShowLogoutModal(true); }}
                  className="w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-xl text-rose-600 hover:bg-rose-50 font-bold text-sm"
                >
                  <LogOut className="w-4 h-4 text-rose-500" />
                  <span>Logout</span>
                </button>
              </div>

            </div>

            <div className="flex-1" onClick={() => setMobileMenuOpen(false)} />
          </div>
        )}

        {/* Page Content View Area */}
        <main className="flex-1 p-4 sm:p-8 lg:p-10 max-w-7xl w-full mx-auto">
          {children}
        </main>

      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleConfirmLogout}
      />

    </div>
  );
}
